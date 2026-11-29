import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import type { ProgramState } from '../../src/types';

const storageKey = 'reha42.state.v1';
const baseProgram: ProgramState = {
  schemaVersion: 1,
  programId: 'synthetic-activity-program',
  profile: { surgeryDate: '2026-11-25', surgeryType: 'open', defectWidthCm: 4, mesh: 'yes' },
  completions: [], shownWeeks: [],
};

async function openProgram(page: Page, day = 1, changes: Partial<ProgramState> = {}) {
  const surgery = new Date(2026, 10, 26 - day, 12);
  const surgeryDate = `${surgery.getFullYear()}-${String(surgery.getMonth() + 1).padStart(2, '0')}-${String(surgery.getDate()).padStart(2, '0')}`;
  const state = { ...baseProgram, profile: { ...baseProgram.profile, surgeryDate }, ...changes };
  await page.goto('/');
  await page.evaluate(({ key, state }) => localStorage.setItem(key, JSON.stringify(state)), { key: storageKey, state });
  await page.reload();
}

async function readStored(page: Page): Promise<ProgramState> {
  return page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), storageKey);
}

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date('2026-11-26T12:00:00+01:00') });
});

test('day-one cards include local illustrations and only three trackable exercises', async ({ page }) => {
  await openProgram(page);
  await expect(page.getByRole('checkbox')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Wstawanie przez bok', exact: true })).toBeVisible();
  const images = page.locator('.exercise-card img');
  await expect(images).toHaveCount(4);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(image).toHaveAttribute('alt', /Schemat/);
  }
  await expect(page.getByText('Zapisano dziś: 0 z 3 ćwiczeń')).toBeVisible();
});

test('completion persists after reload, can be unchecked, and changes the daily counter', async ({ page }) => {
  await openProgram(page);
  const breathing = page.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' });
  await breathing.check();
  await expect(page.getByText('Zapisano dziś: 1 z 3 ćwiczeń')).toBeVisible();
  expect((await readStored(page)).completions).toHaveLength(1);
  await page.reload();
  await expect(breathing).toBeChecked();
  await breathing.uncheck();
  await expect(page.getByText('Zapisano dziś: 0 z 3 ćwiczeń')).toBeVisible();
  expect((await readStored(page)).completions).toEqual([]);
});

test('previewing all stages never edits history or offers future completion controls', async ({ page }) => {
  await openProgram(page);
  await page.getByRole('checkbox').first().check();
  const saved = await readStored(page);
  for (const stage of ['4', '15', '29']) {
    await page.getByLabel('Etap poradnika').selectOption(stage);
    await expect(page.locator('#guide-stage option:checked')).toContainText('przyszły — podgląd');
    await expect(page.getByRole('checkbox')).toHaveCount(0);
    expect(await readStored(page)).toEqual(saved);
  }
  await expect(page.getByRole('heading', { name: 'Rower stacjonarny', exact: true })).toBeVisible();
  await page.getByLabel('Etap poradnika').selectOption('1');
  await expect(page.getByRole('checkbox').first()).toBeChecked();
});

for (const day of [0, -1]) {
  test(`pre-program day ${day} has no exercise cards or completion controls`, async ({ page }) => {
    await openProgram(page, day);
    await expect(page.getByRole('checkbox')).toHaveCount(0);
    await expect(page.locator('.exercise-card')).toHaveCount(0);
    await page.getByRole('button', { name: 'Statystyki', exact: true }).click();
    await expect(page.getByText('Brak dni rehabilitacji w wybranym zakresie.', { exact: false })).toBeVisible();
    await expect(page.getByRole('progressbar')).toHaveCount(0);
  });
}

test('unsupported profiles have no cards, invented zero-percent result, or automatic weekly summary', async ({ page }) => {
  await openProgram(page, 43, { profile: { ...baseProgram.profile, surgeryDate: '2026-10-14', surgeryType: 'laparoscopic' } });
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Brak dedykowanego planu' })).toBeVisible();
  await expect(page.locator('.exercise-card')).toHaveCount(0);
  await page.getByRole('button', { name: 'Statystyki', exact: true }).click();
  await expect(page.getByText('Brak dedykowanego planu — nie obliczamy wyniku aktywności.')).toBeVisible();
  await expect(page.getByRole('dialog')).not.toContainText('0%');
});

test('a failed completion write leaves the checkbox and stored history unchanged', async ({ page }) => {
  await openProgram(page);
  const original = await readStored(page);
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('Synthetic quota failure'); }; });
  await page.getByRole('checkbox').first().click();
  await expect(page.getByRole('alert')).toContainText('Nie udało się zapisać');
  await expect(page.getByRole('checkbox').first()).not.toBeChecked();
  expect(await readStored(page)).toEqual(original);
});

test('statistics filter partial weeks, future weeks and the entire elapsed program', async ({ page }) => {
  await openProgram(page, 4);
  await page.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' }).check();
  await page.getByRole('button', { name: 'Statystyki', exact: true }).click();
  const modal = page.getByRole('dialog');
  await expect(modal.getByText('1 / 4', { exact: true })).toBeVisible();
  await expect(modal.getByText('25%', { exact: true })).toBeVisible();
  await page.getByLabel('Zakres statystyk').selectOption('current-week');
  await expect(modal.getByText('1 / 13', { exact: true })).toBeVisible();
  await expect(modal.getByText('Zakres: dni 1–4')).toBeVisible();
  await page.getByLabel('Zakres statystyk').selectOption('week');
  await page.getByLabel('Tydzień rehabilitacji').selectOption('6');
  await expect(modal.getByText('Brak dni rehabilitacji', { exact: false })).toBeVisible();
  await page.getByLabel('Zakres statystyk').selectOption('all');
  await expect(modal.getByText('1 / 13', { exact: true })).toBeVisible();
  await expect(modal).toContainText('nie stan zdrowia');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Statystyki', exact: true })).toBeFocused();
});

for (const scenario of [{ day: 7, week: null }, { day: 8, week: 1 }, { day: 14, week: 1 },
  { day: 15, week: 2 }, { day: 42, week: 5 }, { day: 43, week: 6 }]) {
  test(`automatic summary boundary at day ${scenario.day}`, async ({ page }) => {
    await openProgram(page, scenario.day);
    if (scenario.week === null) {
      await expect(page.getByRole('dialog')).toHaveCount(0);
    } else {
      await expect(page.getByRole('dialog', { name: `Podsumowanie tygodnia ${scenario.week}`, exact: true })).toBeVisible();
      expect((await readStored(page)).shownWeeks).toEqual([scenario.week]);
      await page.getByRole('button', { name: 'Zamknij', exact: true }).click();
      await page.reload();
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
  });
}

test('returning after several weeks shows only the latest summary while older weeks remain selectable', async ({ page }) => {
  await openProgram(page, 36);
  await expect(page.getByRole('dialog', { name: 'Podsumowanie tygodnia 5', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Zamknij', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Statystyki', exact: true }).click();
  await page.getByLabel('Zakres statystyk').selectOption('week');
  await page.getByLabel('Tydzień rehabilitacji').selectOption('1');
  await expect(page.getByText('0 / 25', { exact: true })).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(1);
});

test('an unpersisted summary marker is reported, does not erase history, and is not repeated in-session', async ({ page }) => {
  await page.addInitScript(() => {
    if (localStorage.getItem('reha42.state.v1')) Storage.prototype.setItem = () => { throw new Error('Synthetic quota failure'); };
  });
  await openProgram(page, 8, { completions: [{ programId: baseProgram.programId, day: 1, exerciseId: 'breathing', completed: true }] });
  await expect(page.getByRole('dialog', { name: 'Podsumowanie tygodnia 1', exact: true })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('Może pojawić się ponownie');
  expect((await readStored(page)).shownWeeks).toEqual([]);
  expect((await readStored(page)).completions).toHaveLength(1);
  await page.getByRole('button', { name: 'Zamknij', exact: true }).click();
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('the completed program retains previews and all statistics without new completion controls', async ({ page }) => {
  await openProgram(page, 60, { shownWeeks: [6] });
  await expect(page.getByRole('heading', { name: 'Program 42 dni zakończony' })).toBeVisible();
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  await page.getByLabel('Etap poradnika').selectOption('1');
  await expect(page.locator('.exercise-card')).toHaveCount(4);
  await page.getByRole('button', { name: 'Statystyki', exact: true }).click();
  await page.getByLabel('Zakres statystyk').selectOption('all');
  await expect(page.getByText('0 / 151', { exact: true })).toBeVisible();
  await page.getByLabel('Zakres statystyk').selectOption('current-week');
  await expect(page.getByText('0 / 21', { exact: true })).toBeVisible();
  await page.getByLabel('Zakres statystyk').selectOption('day');
  await expect(page.getByText('Brak dni rehabilitacji', { exact: false })).toBeVisible();
});

test('a week finishes at midnight without a popup on its final day', async ({ page }) => {
  await page.clock.setSystemTime(new Date('2026-11-26T23:59:59+01:00'));
  await openProgram(page, 7);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.clock.runFor(1200);
  await expect(page.getByRole('dialog', { name: 'Podsumowanie tygodnia 1', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Zamknij', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Dzień 8 z 42' })).toBeVisible();
});

for (const width of [320, 1440]) {
  test(`guide, illustrations, statistics and summary fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await openProgram(page, 8);
    await expect(page.getByRole('dialog')).toHaveCount(1);
    const fits = () => page.evaluate(() => {
      const dialog = document.querySelector('dialog');
      return document.documentElement.scrollWidth <= innerWidth && (!dialog || dialog.scrollWidth <= dialog.clientWidth);
    });
    expect(await fits()).toBe(true);
    await page.getByRole('button', { name: 'Zamknij', exact: true }).click();
    expect(await fits()).toBe(true);
    await page.getByRole('button', { name: 'Statystyki', exact: true }).click();
    await page.getByLabel('Zakres statystyk').selectOption('current-week');
    expect(await fits()).toBe(true);
  });
}

test('sequential completion updates from two tabs retain both entries and synchronize checkboxes', async ({ page }) => {
  await openProgram(page);
  const other = await page.context().newPage();
  await other.clock.install({ time: new Date('2026-11-26T12:00:00+01:00') });
  await other.goto('/');
  await expect(other.getByRole('checkbox')).toHaveCount(3);
  await page.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' }).check();
  await expect(other.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' })).toBeChecked();
  await other.getByRole('checkbox', { name: 'Wykonano: Pompowanie stopami' }).check();
  await expect(page.getByRole('checkbox', { name: 'Wykonano: Pompowanie stopami' })).toBeChecked();
  expect((await readStored(page)).completions.map((item) => item.exerciseId).sort()).toEqual(['ankle', 'breathing']);
});

test('another tab resetting the program closes an obsolete editor and shows onboarding', async ({ page }) => {
  await openProgram(page);
  const other = await page.context().newPage();
  await other.clock.install({ time: new Date('2026-11-26T12:00:00+01:00') });
  await other.goto('/');
  await expect(other.getByRole('button', { name: 'Ustawienia', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Popraw dane operacji', exact: true }).click();
  await page.getByLabel('Szerokość wrót (cm)').fill('5');
  await other.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await other.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await other.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByLabel('Data operacji', { exact: true })).toHaveValue('');
  expect(await page.evaluate((key) => localStorage.getItem(key), storageKey)).toBeNull();
});

test('a stale page cannot overwrite a record changed before the storage event is processed', async ({ page }) => {
  await openProgram(page);
  const latest = { ...(await readStored(page)), completions: [
    { programId: baseProgram.programId, day: 1, exerciseId: 'ankle', completed: true as const },
  ] };
  // Same-document writes emit no storage event: exercise the final write guard.
  await page.evaluate(({ key, state }) => localStorage.setItem(key, JSON.stringify(state)), { key: storageKey, state: latest });
  await page.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' }).click();
  await expect(page.getByRole('alert')).toContainText('program zmienił się w innej karcie');
  await expect(page.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' })).not.toBeChecked();
  expect(await readStored(page)).toEqual(latest);
});

test('an obsolete reset confirmation cannot delete a replacement program', async ({ page }) => {
  await openProgram(page);
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  const replacement = { ...(await readStored(page)), programId: 'synthetic-replacement-program' };
  await page.evaluate(({ key, state }) => localStorage.setItem(key, JSON.stringify(state)), { key: storageKey, state: replacement });
  await page.getByRole('button', { name: 'Rozpocznij nową rehabilitację', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('Nie udało się usunąć danych');
  expect(await readStored(page)).toEqual(replacement);
});

test('activity synchronization keeps a same-program settings draft while preserving newer history', async ({ page }) => {
  await openProgram(page);
  const other = await page.context().newPage();
  await other.clock.install({ time: new Date('2026-11-26T12:00:00+01:00') });
  await other.goto('/');
  await expect(other.getByRole('checkbox')).toHaveCount(3);
  await page.getByRole('button', { name: 'Ustawienia', exact: true }).click();
  await page.getByRole('button', { name: 'Popraw dane operacji', exact: true }).click();
  await page.getByLabel('Szerokość wrót (cm)').fill('4,5');
  await other.getByRole('checkbox', { name: 'Wykonano: Oddychanie przeponowe' }).check();
  await expect.poll(async () => (await readStored(page)).completions.length).toBe(1);
  await expect(page.getByLabel('Szerokość wrót (cm)')).toHaveValue('4,5');
  await page.getByRole('button', { name: 'Anuluj', exact: true }).click();
  await expect(page.getByText('Zapisano dziś: 1 z 3 ćwiczeń')).toBeVisible();
});
