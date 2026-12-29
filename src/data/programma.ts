/**
 * Artiesten en timetable.
 * Foto toevoegen: bestand in src/assets/artiesten/, hier importeren en invullen bij `foto`.
 * Zonder foto toont de kaart enkel de naam.
 */
import type { ImageMetadata } from 'astro';
import omdatHetKan from '../assets/artiesten/omdat-het-kan.jpg';
import cafeFlambe from '../assets/artiesten/cafe-flambe.jpg';
import usual from '../assets/artiesten/usual.jpg';
import djSep from '../assets/artiesten/dj-sep.jpg';

type Act = { name: string; text: string; foto?: ImageMetadata; alt?: string; bekend: boolean };

export const acts: Act[] = [
  // Foto (Damon De Backer) en info uit de persmap: https://tap.fm/omdathetkan/epk
  { name: 'Omdat Het Kan', foto: omdatHetKan, alt: 'Omdat Het Kan met zonnebril en gele jas', text: 'Humo zag “zwangere dolfijntjes” uit de zee springen bij zijn set op Rock Werchter. Je hoort hem elke week in de Filefuif op Studio Brussel en hij presenteert Boitlyf met Average Rob. Speelde ook op The Hive, Kamping Kitsch Club en Suikerrock.', bekend: true },
  { name: 'Café Flambé', foto: cafeFlambe, alt: 'De zes leden van Café Flambé', text: 'Zes muzikanten sterk. In de zomer van 2026 stonden ze op de affiche van Kobie on Tour in Hoek, als voorprogramma van Olivia Trappeniers. Nu brengen ze hun liveset naar de Heuvelhal.', bekend: true },
  { name: 'Usual', foto: usual, alt: 'Het duo Usual op het podium, met cajon en gitaar', text: 'Andy Fontyn en Sam Smedts hebben genoeg aan gitaar, cajon en zang. Ze begonnen in 2015 op de Meir in Antwerpen en haalden een jaar later de halve finale van Belgium’s Got Talent. Verwacht bekende covers op hun eigen manier, met af en toe een eigen nummer.', bekend: true },
  { name: 'DJ Sep', foto: djSep, alt: 'DJ Sep achter de draaitafels', text: 'Allround dj uit Kalmthout, die ook in Essen geregeld achter de draaitafels staat. Hij leerde het vak op feestjes van familie en vrienden en draaide later onder meer op de Oogstfeesten in Wildert. Hij sluit de nacht af, vanaf 02:00.', bekend: true },
  { name: 'To be announced', text: 'Deze naam maken we later bekend.', bekend: false },
  { name: 'To be announced', text: 'Deze naam maken we later bekend.', bekend: false },
];

/** Zonder uur toont de timetable 'Uur volgt'. */
export const timetable: { time?: string; act: string; soft?: boolean }[] = [
  { act: 'To be announced', soft: true },
  { act: 'To be announced', soft: true },
  { time: '21:30', act: 'Usual' },
  { time: '23:15', act: 'Café Flambé' },
  { time: '01:00', act: 'Omdat Het Kan' },
  { time: '02:00', act: 'DJ Sep' },
  { time: '03:00', act: 'Einde', soft: true },
];
