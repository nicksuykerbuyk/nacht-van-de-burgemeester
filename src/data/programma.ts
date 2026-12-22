/**
 * Artiesten en timetable. Tekst tussen [haken] = nog in te vullen.
 */
export const live = [1, 2, 3].map((n) => ({ name: `[ARTIEST ${n}]`, text: '[Korte omschrijving]' }));
export const djs = [1, 2, 3].map((n) => ({ name: `[DJ ${n}]`, text: '[Korte omschrijving]' }));

export const timetable: { time: string; act: string; type: 'Live' | 'Dj' | '' }[] = [
  { time: '20:00', act: '[OPTREDEN 1]', type: 'Live' },
  { time: '[UUR]', act: '[OPTREDEN 2]', type: 'Live' },
  { time: '[UUR]', act: '[OPTREDEN 3]', type: 'Live' },
  { time: '[UUR]', act: '[DJ 1]', type: 'Dj' },
  { time: '[UUR]', act: '[DJ 2]', type: 'Dj' },
  { time: '[UUR]', act: '[DJ 3]', type: 'Dj' },
  { time: '[UUR]', act: 'Einde', type: '' },
];
