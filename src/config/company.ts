// Единый источник данных компании. Меняйте значения только здесь.
export interface ContactValue { value: string; isPlaceholder: boolean }

export const company = {
  name: 'KAYHON CARGO',
  links: {
    telegramGroup: 'https://t.me/kayhon_group',
    telegramBot: 'https://t.me/kayhon_cargo_bot',
    instagram: 'https://www.instagram.com/kayhon_cargo?dmpr=MWp1Z3VuN2IweXdjZA==',
    facebook: 'https://m.facebook.com/635372142992832/',
  },
  // TODO: заменить временные номера на реальные. Пока не выводятся как tel:/WhatsApp-ссылки.
  phone: { value: '+992 00 000 00 00', isPlaceholder: true } as ContactValue,
  whatsapp: { value: '+992 00 000 00 01', isPlaceholder: true } as ContactValue,
  schedule: {
    workHours: '10:00–18:00',
    breakHours: '12:45–14:00',
  },
  tariffs: { perKg: 27, perM3: 2600, daysMin: 15, daysMax: 25 },
} as const;
