import type { Exercise } from '../types';

// Copy and stable identifiers from REHABILITATION.md. Medical review is pending.
export const exercises: Record<string, Exercise> = {
  breathing: {
    id: 'breathing', name: 'Oddychanie przeponowe',
    instructions: 'W wygodnej pozycji, spokojny wdech nosem i wydech ustami.',
    precautions: 'Bez wymuszonego wypychania brzucha.',
    imageAlt: 'Schemat spokojnego oddychania w leżeniu z dłońmi na tułowiu.',
  },
  ankle: {
    id: 'ankle', name: 'Pompowanie stopami',
    instructions: 'Poruszaj stopami w kierunku głowy i przeciwnym.',
    precautions: 'Nie zastępuje profilaktyki zakrzepowej.',
    imageAlt: 'Schemat dwóch ustawień stopy podczas ruchu w stawie skokowym.',
  },
  'log-roll': {
    id: 'log-roll', name: 'Wstawanie przez bok',
    instructions: 'Obróć się na bok, opuść nogi, podeprzyj się rękami do siadu.',
    precautions: 'Technika codzienna.',
    imageAlt: 'Schemat pozycji na boku i siadu na brzegu łóżka.',
  },
  walk: {
    id: 'walk', name: 'Spacer',
    instructions: 'Idź w komfortowym tempie, z przerwami.',
    precautions: 'Bez wymuszania dystansu.',
    imageAlt: 'Schemat osoby podczas spokojnego spaceru.',
  },
  heel: {
    id: 'heel', name: 'Przesuwanie pięty',
    instructions: 'Na plecach przesuwaj piętę po podłożu, zginając i prostując nogę.',
    precautions: 'Bez unoszenia nogi.',
    imageAlt: 'Schemat leżenia na plecach z jedną nogą zgiętą i piętą na podłożu.',
  },
  calf: {
    id: 'calf', name: 'Wspięcia na palce',
    instructions: 'Przy stabilnym oparciu powoli unoś i opuszczaj pięty.',
    precautions: 'Zachowaj równowagę.',
    imageAlt: 'Schemat wspięcia na palce przy stabilnym oparciu krzesła.',
  },
  core: {
    id: 'core', name: 'Aktywacja mięśnia poprzecznego',
    instructions: 'Na plecach z ugiętymi kolanami podczas wydechu bardzo lekko napnij dolną część brzucha.',
    precautions: 'Oddychaj swobodnie.',
    imageAlt: 'Schemat leżenia na plecach z ugiętymi kolanami; zaznaczono dolną część brzucha.',
  },
  pelvis: {
    id: 'pelvis', name: 'Ruchy miednicy',
    instructions: 'Na plecach z ugiętymi kolanami wykonuj niewielkie ruchy miednicą.',
    precautions: 'Bez forsowania.',
    imageAlt: 'Schemat leżenia na plecach z ugiętymi kolanami; zaznaczono okolicę miednicy.',
  },
  chair: {
    id: 'chair', name: 'Wstawanie z krzesła',
    instructions: 'Wstań i usiądź powoli, wydech przy wstawaniu.',
    precautions: 'Stabilne krzesło.',
    imageAlt: 'Schemat siadu na stabilnym krześle i pozycji stojącej.',
  },
  bridge: {
    id: 'bridge', name: 'Most biodrowy',
    instructions: 'Na plecach z ugiętymi kolanami unieś biodra niewysoko, z wydechem.',
    precautions: 'Bez dużego napięcia.',
    imageAlt: 'Schemat niewielkiego uniesienia bioder w leżeniu na plecach.',
  },
  bird: {
    id: 'bird', name: 'Uproszczony Bird Dog',
    instructions: 'W klęku podpartym unieś pojedynczą rękę, stabilny tułów.',
    precautions: 'Bez automatycznej progresji.',
    imageAlt: 'Schemat klęku podpartego z jedną uniesioną ręką; obie nogi pozostają podparte.',
  },
  wall: {
    id: 'wall', name: 'Pompki przy ścianie',
    instructions: 'Oprzyj dłonie o ścianę, powoli zginaj i prostuj ręce.',
    precautions: 'Bez wstrzymywania oddechu.',
    imageAlt: 'Schemat osoby opierającej dłonie o ścianę.',
  },
  bike: {
    id: 'bike', name: 'Rower stacjonarny',
    instructions: 'Wyprostowana sylwetka, minimalny opór, jazda siedząc.',
    precautions: 'Opcjonalny sprzęt, nie jazda na zewnątrz.',
    imageAlt: 'Schemat osoby siedzącej na rowerze stacjonarnym.',
  },
};
