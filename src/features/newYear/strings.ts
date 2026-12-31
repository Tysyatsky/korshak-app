import type { Localized } from '../../i18n/types';

export const nyStrings = {
  title: { uk: 'З Новим 2027 роком!', en: 'Happy New Year 2027!' },
  greeting: {
    uk: 'Дорогі пацієнти, дякуємо вам за довіру в цьому році.',
    en: 'Dear patients, thank you for the trust you have placed in us this year.',
  },
  wish: {
    uk: "Нехай новий рік принесе вам міцне здоров'я, спокій у серці та тепло рідних поруч. Бережіть себе, знаходьте час для відпочинку й не відкладайте турботу про своє здоров'я на потім.",
    en: "May the new year bring you good health, peace of mind and the warmth of loved ones close by. Take care of yourselves, make time to rest, and don't put off looking after your health.",
  },
  closing: {
    uk: 'Бажаємо миру, добра та гарних новин вам і вашим родинам!',
    en: 'We wish you and your families peace, kindness and good news!',
  },
  regards: { uk: 'З найкращими побажаннями,', en: 'With best wishes,' },
  button: { uk: 'Дякую!', en: 'Thank you!' },
  close: { uk: 'Закрити', en: 'Close' },
  gallery: { uk: 'Фотографії', en: 'Photos' },
  previous: { uk: 'Попереднє фото', en: 'Previous photo' },
  next: { uk: 'Наступне фото', en: 'Next photo' },
} satisfies Record<string, Localized>;

export const signatures: Localized[] = [
  { uk: 'Наталія Коршак', en: 'Nataliia Korshak' },
  { uk: 'Ірина Ткачук', en: 'Iryna Tkachuk' },
];
