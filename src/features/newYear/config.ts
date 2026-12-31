import type { Localized } from '../../i18n/types';

export interface NewYearPhoto {
  /** Path inside public/, passed through asset() */
  src: string;
  alt: Localized;
  /** Height of the faces in the photo, 0 (top) to 100 (bottom): kept in view when a phone crops it */
  focusY: number;
}

// Everything needed to switch the greeting on or off
export const newYearConfig = {
  /** Master switch: false hides the modal whatever the date is */
  enabled: true,
  /** Shown from this moment (Kyiv time) */
  startsAt: '2026-12-31T00:00:00+02:00',
  /** Off from this moment (Kyiv time): the last day it appears is January 30 */
  endsAt: '2027-01-31T00:00:00+02:00',
  /** true: once per browser tab session; false: on every page load */
  oncePerSession: true,
  /** Pause before opening, so the page itself is seen first */
  delayMs: 600,
};

// The first photo is the main one
export const newYearPhotos: NewYearPhoto[] = [
  {
    src: 'images/new-year/team.jpg',
    alt: { uk: 'Ірина Ткачук та Наталія Коршак у новорічних прикрасах', en: 'Iryna Tkachuk and Nataliia Korshak in New Year headbands' },
    focusY: 54,
  },
  {
    src: 'images/new-year/nataliia-at-work.jpg',
    alt: { uk: 'Наталія Коршак біля апарата УЗД', en: 'Nataliia Korshak at the ultrasound machine' },
    focusY: 42,
  },
  {
    src: 'images/new-year/iryna.jpg',
    alt: { uk: 'Ірина Ткачук біля прикрашеного апарата УЗД', en: 'Iryna Tkachuk beside the decorated ultrasound machine' },
    focusY: 12,
  },
  {
    src: 'images/new-year/equipment.jpg',
    alt: { uk: 'Апарат УЗД у новорічній мішурі', en: 'The ultrasound machine wrapped in tinsel' },
    focusY: 15,
  },
];

export function isNewYearActive(now: number = Date.now()): boolean {
  const { enabled, startsAt, endsAt } = newYearConfig;
  return enabled && now >= Date.parse(startsAt) && now < Date.parse(endsAt);
}
