import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import type { ProgramState } from '../../src/types';

const key = 'reha42.state.v1';
const fixture: ProgramState = {
  schemaVersion: 1,
  programId: 'synthetic-program',
  profile: { surgeryDate: '2026-11-01', surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' },
  completions: [{ programId: 'synthetic-program', day: 1, exerciseId: 'breathing', completed: true }],
  shownWeeks: [1, 2, 3],
};

async function seed(page: Page, state: ProgramState = fixture) {
  await page.goto('/');
  await page.evaluate(({ key, state }) => localStorage.setItem(key, JSON.stringify(state)), { key, state });
  await page.reload();
}

async function stored(page: Page): Promise<ProgramState | null> {
  return page.evaluate((key) => JSON.parse(localStorage.getItem(key) || 'null'), key);
}

async function fillProfile(page: Page, type = 'open') {
  await page.getByLabel('Data operacji', { exact: true }).fill('2026-11-25');
  await page.getByLabel('Typ operacji', { exact: true }).selectOption(type);
  await page.getByLabel('Szerokość wrót (cm)', { exact: true }).fill('4,0');
  await page.getByLabel('Czy zastosowano siatkę?', { exact: true }).selectOption('yes');
}

async function openEditor(page: Page) {
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Popraw dane operacji', exact: true }).click();
}

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date('2026-11-26T12:00:00+01:00') });
});

test('empty onboarding validates, offers two types and persists configuration across reload', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByLabel('Data operacji', { exact: true })).toHaveValue('');
  await expect(page.getByLabel('Czy zastosowano siatkę?')).toHaveValue('unknown');
  await expect(page.getByLabel('Typ operacji').locator('option')).toHaveText(['Wybierz typ operacji', 'Otwarta', 'Laparoskopowa']);
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await expect(page.getByText('Podaj poprawną datę operacji.')).toBeVisible();
  await expect(page.getByLabel('Data operacji', { exact: true })).toBeFocused();
  await fillProfile(page);
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await expect(page.getByRole('heading', { name: 'Dzień 1 z 42' })).toBeVisible();
  const saved = await stored(page);
  expect(saved?.profile.defectWidthCm).toBe(4);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Dzień 1 z 42' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pokaż ćwiczenia' })).toHaveCount(0);
  expect(await stored(page)).toEqual(saved);
});

test('laparoscopic surgery still asks for width and mesh without assigning the reference plan', async ({ page }) => {
  await page.goto('/');
  await fillProfile(page, 'laparoscopic');
  await page.getByLabel('Szerokość wrót (cm)').fill('');
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await expect(page.getByText('Podaj dodatnią szerokość wrót', { exact: false })).toBeVisible();
  await page.getByLabel('Szerokość wrót (cm)').fill('4');
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await expect(page.getByRole('heading', { name: 'Brak dedykowanego planu' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Ustawienia', exact: true })).toBeVisible();
});

for (const scenario of [
  { date: '2026-11-27', title: 'Przed operacją' },
  { date: '2026-11-26', title: 'Dzień operacji' },
  { date: '2026-10-14', title: 'Program 42 dni zakończony' },
]) {
  test(`saved configuration opens guide for ${scenario.title}`, async ({ page }) => {
    await seed(page, { ...fixture, shownWeeks: scenario.date === '2026-10-14' ? [1, 2, 3, 4, 5, 6] : fixture.shownWeeks,
      profile: { ...fixture.profile, surgeryDate: scenario.date } });
    await expect(page.getByRole('heading', { name: scenario.title, exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Pokaż ćwiczenia' })).toHaveCount(0);
  });
}

test('canceling edit and saving equivalent fields preserve history and program identity', async ({ page }) => {
  await seed(page);
  await openEditor(page);
  await expect(page.getByLabel('Data operacji', { exact: true })).toHaveValue(fixture.profile.surgeryDate);
  await page.getByLabel('Szerokość wrót (cm)').fill('5');
  await page.getByRole('button', { name: 'Anuluj', exact: true }).click();
  expect(await stored(page)).toEqual(fixture);
  await openEditor(page);
  await page.getByLabel('Szerokość wrót (cm)').fill('4,0');
  // Equivalent saves do not need to rewrite storage, even if writes are blocked.
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('Synthetic quota failure'); }; });
  await page.getByRole('button', { name: 'Zapisz', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(await stored(page)).toEqual(fixture);
});

for (const change of [
  { field: 'Data operacji', value: '2026-11-02', select: false },
  { field: 'Typ operacji', value: 'laparoscopic', select: true },
  { field: 'Szerokość wrót (cm)', value: '4,5', select: false },
  { field: 'Czy zastosowano siatkę?', value: 'no', select: true },
]) {
  test(`correction of ${change.field} requires confirmation and creates a clean history`, async ({ page }) => {
    await seed(page);
    await openEditor(page);
    const input = page.getByLabel(change.field, { exact: true });
    if (change.select) await input.selectOption(change.value);
    else await input.fill(change.value);
    await page.getByRole('button', { name: 'Zapisz', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Potwierdź zmianę danych' })).toBeVisible();
    expect(await stored(page)).toEqual(fixture);
    await page.getByRole('button', { name: 'Anuluj', exact: true }).click();
    await expect(input).toHaveValue(change.value);
    expect(await stored(page)).toEqual(fixture);
    await page.getByRole('button', { name: 'Zapisz', exact: true }).click();
    await page.getByRole('button', { name: 'Zmień dane i usuń historię' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    const next = await stored(page);
    expect(next?.programId).not.toBe(fixture.programId);
    expect(next?.completions).toEqual([]);
    expect(next?.shownWeeks).toEqual([]);
  });
}

test('confirmed reset removes only Reha42 and the following program has a fresh identity', async ({ page }) => {
  await seed(page);
  await page.evaluate(() => localStorage.setItem('unrelated-app', 'keep'));
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await page.getByRole('button', { name: 'Anuluj' }).click();
  expect(await stored(page)).toEqual(fixture);
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await expect(page.getByLabel('Data operacji', { exact: true })).toHaveValue('');
  expect(await stored(page)).toBeNull();
  expect(await page.evaluate(() => localStorage.getItem('unrelated-app'))).toBe('keep');
  await fillProfile(page);
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  const next = await stored(page);
  expect(next?.programId).not.toBe(fixture.programId);
  expect(next?.completions).toEqual([]);
  expect(next?.shownWeeks).toEqual([]);
});

test('failed correction and deletion retain the old program and keep the dialog open', async ({ page }) => {
  await seed(page);
  await openEditor(page);
  await page.getByLabel('Szerokość wrót (cm)').fill('5');
  await page.getByRole('button', { name: 'Zapisz', exact: true }).click();
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('Synthetic quota failure'); }; });
  await page.getByRole('button', { name: 'Zmień dane i usuń historię' }).click();
  await expect(page.getByRole('alert')).toContainText('Nie udało się zapisać');
  expect(await stored(page)).toEqual(fixture);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Anuluj', exact: true }).click();
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await page.evaluate(() => { Storage.prototype.removeItem = () => { throw new Error('Synthetic delete failure'); }; });
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Nie udało się usunąć');
  expect(await stored(page)).toEqual(fixture);
});

test('a first-save failure does not show a saved guide', async ({ page }) => {
  await page.goto('/');
  await fillProfile(page);
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('Synthetic quota failure'); }; });
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await expect(page.getByRole('alert')).toContainText('Nie udało się zapisać');
  await expect(page.getByRole('button', { name: 'Ustawienia', exact: true })).toHaveCount(0);
  expect(await stored(page)).toBeNull();
});

test('unavailable storage is reported without claiming persistence', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new Error('Synthetic unavailable storage'); },
  }));
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Pamięć przeglądarki jest niedostępna');
  await fillProfile(page);
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await expect(page.getByText('Konfiguracja nie została zapisana.', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Ustawienia', exact: true })).toHaveCount(0);
});

test('corrupt data remain untouched until replacement is explicitly confirmed', async ({ page }) => {
  await page.goto('/');
  await page.evaluate((key) => localStorage.setItem(key, '{broken'), key);
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('Dane nie zostały usunięte');
  await fillProfile(page);
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await page.getByRole('button', { name: 'Anuluj' }).click();
  expect(await page.evaluate((key) => localStorage.getItem(key), key)).toBe('{broken');
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await page.getByRole('button', { name: 'Zastąp dane i rozpocznij program' }).click();
  await expect(page.getByRole('heading', { name: 'Dzień 1 z 42' })).toBeVisible();
  expect((await stored(page))?.schemaVersion).toBe(1);
});

test('dialog traps keyboard focus, supports Escape and restores settings trigger focus', async ({ page }) => {
  await seed(page);
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(1);
  for (let i = 0; i < 7; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('dialog'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Ustawienia', exact: true })).toBeFocused();
});

test('day updates at midnight and on returning to the active tab', async ({ page }) => {
  await page.clock.setSystemTime(new Date('2026-11-26T23:59:59+01:00'));
  await seed(page);
  await expect(page.getByRole('heading', { name: 'Dzień 25 z 42' })).toBeVisible();
  await page.clock.runFor(1200);
  await expect(page.getByRole('heading', { name: 'Dzień 26 z 42' })).toBeVisible();
  await page.clock.setSystemTime(new Date('2026-11-29T12:00:00+01:00'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByRole('heading', { name: 'Dzień 28 z 42' })).toBeVisible();
});

for (const width of [320, 768, 1440]) {
  test(`onboarding and settings fit viewport ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await fillProfile(page);
    await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
    await openEditor(page);
    expect(await page.evaluate(() => {
      const dialog = document.querySelector('dialog')!;
      const rect = dialog.getBoundingClientRect();
      return rect.left >= 0 && rect.right <= innerWidth && dialog.scrollWidth <= dialog.clientWidth;
    })).toBe(true);
    await page.getByRole('button', { name: 'Anuluj' }).click();
  });
}

test('onboarding and correction keep profile data out of network requests and URLs', async ({ page }) => {
  const violations: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.hostname !== '127.0.0.1' || !['GET', 'HEAD'].includes(request.method())
      || request.postData() || /surgeryDate|defectWidthCm|2026-11-25/.test(request.url())) violations.push(request.url());
  });
  await page.goto('/');
  await fillProfile(page);
  await page.getByRole('button', { name: 'Pokaż ćwiczenia' }).click();
  await openEditor(page);
  await page.getByLabel('Szerokość wrót (cm)').fill('4,5');
  await page.getByRole('button', { name: 'Zapisz', exact: true }).click();
  await page.getByRole('button', { name: 'Zmień dane i usuń historię' }).click();
  expect(new URL(page.url()).search).toBe('');
  expect(violations).toEqual([]);
});
