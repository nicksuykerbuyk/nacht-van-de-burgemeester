/**
 * Artiesten en timetable.
 * Foto toevoegen: bestand in src/assets/artiesten/, hier importeren en invullen bij `foto`.
 * Zonder foto toont de kaart enkel de naam.
 */
import type { ImageMetadata } from 'astro';

type Act = { name: string; text: string; foto?: ImageMetadata; bekend: boolean };

export const acts: Act[] = [
  { name: 'Omdat Het Kan', text: 'Dj die je kent van Studio Brussel. Stond eerder op Rock Werchter, Pukkelpop en Tomorrowland.', bekend: true },
  { name: 'Café Flambé', text: 'Stond in de zomer van 2026 op de affiche van Kobie on Tour in Hoek.', bekend: true },
  { name: 'Usual', text: 'Akoestisch duo met gitaar, cajon en zang. Andy Fontyn en Sam Smedts spelen bekende covers op hun eigen manier, met af en toe een eigen nummer.', bekend: true },
  { name: 'DJ Sep', text: 'Allround dj uit Kalmthout, die ook in Essen geregeld achter de draaitafels staat.', bekend: true },
  { name: 'To be announced', text: 'Deze naam maken we later bekend.', bekend: false },
  { name: 'To be announced', text: 'Deze naam maken we later bekend.', bekend: false },
];

/** Zonder uur toont de timetable 'Uur volgt'. */
export const timetable: { time?: string; act: string; soft?: boolean }[] = [
  { act: 'To be announced', soft: true },
  { act: 'To be announced', soft: true },
  { act: 'Café Flambé' },
  { act: 'Usual' },
  { time: '01:00', act: 'Omdat Het Kan' },
  { time: '02:00', act: 'DJ Sep' },
  { time: '03:00', act: 'Einde', soft: true },
];
