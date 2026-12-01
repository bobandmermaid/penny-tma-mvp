window.PENNY_MOCK_DATA = {
  pricing: {
    basePrice: 3000,          // фиксированная цена адресника
    cordPrice: 300,           // добавить шнурок (+300 ₽)
    siliconeDecorPrice: 290,  // силиконовые украшения (+290 ₽)
    raffleThreshold: 4000     // порог участия в розыгрыше по всему магазину
  },

  // Размеры для одного медальона
  sizesSingle: [
    { id: 'm', label: 'M', fullName: 'M (32.6 мм)' },
    { id: 's', label: 'S', fullName: 'S (25 мм)' },
    { id: 'xs', label: 'XS', fullName: 'XS (20мм)' }
  ],

  // Размеры для двух медальонов
  sizesDouble: [
    { id: 'm', frontId: 's', label: 'M', fullName: 'M (32.6 мм) - S (25 мм)' },
    { id: 's', frontId: 'xs', label: 'S', fullName: 'S (25 мм) - XS (20мм)' }
  ],

  // Цвета металла жетона и металлических подвесок (с сайта)
  medalColors: [
    { id: 'gold', label: 'золотой', color: '#D9C6AA' },
    { id: 'silver', label: 'серебро', color: '#C4C4C4' }
  ],

  // Точные 17 RGB-цветов шнурка с DevTools сайта
  cordColors: [
    { id: 'powder', label: 'пудровый', color: 'rgb(231, 215, 204)' },
    { id: 'taupe', label: 'тауп', color: 'rgb(169, 153, 141)' },
    { id: 'brown', label: 'коричневый', color: 'rgb(96, 73, 66)' },
    { id: 'black', label: 'черный', color: 'rgb(41, 46, 50)' },
    { id: 'graphite', label: 'графит', color: 'rgb(88, 94, 88)' },
    { id: 'grey', label: 'серый', color: 'rgb(196, 196, 196)' },
    { id: 'blue', label: 'синий', color: 'rgb(51, 71, 223)' },
    { id: 'sky', label: 'голубой', color: 'rgb(57, 194, 227)' },
    { id: 'violet', label: 'фиолетовый', color: 'rgb(118, 86, 214)' },
    { id: 'turquoise', label: 'бирюзовый', color: 'rgb(61, 197, 197)' },
    { id: 'lime', label: 'салатовый', color: 'rgb(150, 201, 57)' },
    { id: 'yellow', label: 'желтый', color: 'rgb(235, 214, 70)' },
    { id: 'orange', label: 'оранжевый', color: 'rgb(251, 77, 0)' },
    { id: 'red', label: 'красный', color: 'rgb(237, 15, 12)' },
    { id: 'pink', label: 'розовый', color: 'rgb(255, 0, 118)' },
    { id: 'burgundy', label: 'бордовый', color: 'rgb(173, 49, 70)' },
    { id: 'emerald', label: 'изумрудный', color: 'rgb(17, 107, 85)' }
  ],

  // Формы кольца (когда шнурок выключен)
  rings: [
    { id: 'round', label: 'колечко' },
    { id: 'star', label: 'звездочка' },
    { id: 'heart', label: 'сердечко' }
  ],

  // Украшения (верхний ряд +290 ₽ силикон, нижний ряд +0 ₽ металл)
  decors: [
    { id: 'e_heart', label: 'emoji heart +290 ₽', type: 'silicone', price: 290 },
    { id: 'e_clover', label: 'emoji clover +290 ₽', type: 'silicone', price: 290 },
    { id: 'e_hotdog', label: 'emoji hot dog +290 ₽', type: 'silicone', price: 290 },
    { id: 'e_rocket', label: 'emoji rocket +290 ₽', type: 'silicone', price: 290 },
    { id: 'e_devil', label: 'emoji devil +290 ₽', type: 'silicone', price: 290 },
    { id: 'heart_1', label: 'сердечко my dog', type: 'metal', price: 0, silverOnly: false },
    { id: 'heart_2', label: 'сердечко best friend', type: 'metal', price: 0, silverOnly: true },
    { id: 'heart_3', label: 'сердечко my cat', type: 'metal', price: 0, silverOnly: true },
    { id: 'star', label: 'звездочка', type: 'metal', price: 0, silverOnly: false },
    { id: 'bone', label: 'кость', type: 'metal', price: 0, silverOnly: false },
    { id: 'paw', label: 'лапка', type: 'metal', price: 0, silverOnly: false }
  ],

  // 10 точных RGB-цветов кисточек с DevTools сайта
  brushColors: [
    { id: 'dark_green', label: 'тёмно-зелёный', color: 'rgb(24, 66, 42)' },
    { id: 'wine', label: 'винный', color: 'rgb(158, 28, 54)' },
    { id: 'black', label: 'чёрный', color: 'rgb(41, 46, 50)' },
    { id: 'mustard', label: 'горчичный', color: 'rgb(233, 157, 12)' },
    { id: 'powder', label: 'пудровый', color: 'rgb(225, 197, 196)' },
    { id: 'beige', label: 'бежевый', color: 'rgb(187, 165, 118)' },
    { id: 'grey_blue', label: 'серо-синий', color: 'rgb(78, 107, 147)' },
    { id: 'orange', label: 'оранжевый', color: 'rgb(255, 117, 25)' },
    { id: 'pink', label: 'розовый', color: 'rgb(251, 100, 143)' },
    { id: 'lilac', label: 'сиреневый', color: 'rgb(199, 193, 217)' }
  ],

  // 11 точных RGB-цветов помпонов с DevTools сайта
  ballColors: [
    { id: 'emerald', label: 'изумрудный', color: 'rgb(22, 160, 133)' },
    { id: 'yellow', label: 'жёлтый', color: 'rgb(241, 196, 15)' },
    { id: 'red', label: 'красный', color: 'rgb(231, 76, 60)' },
    { id: 'brown', label: 'коричневый', color: 'rgb(158, 103, 66)' },
    { id: 'soft_pink', label: 'нежно-розовый', color: 'rgb(235, 203, 233)' },
    { id: 'burgundy', label: 'бордовый', color: 'rgb(128, 0, 32)' },
    { id: 'lime', label: 'салатовый', color: 'rgb(139, 195, 74)' },
    { id: 'black', label: 'чёрный', color: 'rgb(33, 33, 33)' },
    { id: 'blue', label: 'синий', color: 'rgb(59, 83, 171)' },
    { id: 'beige', label: 'бежевый', color: 'rgb(244, 214, 180)' },
    { id: 'white', label: 'белый', color: 'rgb(255, 255, 255)' }
  ],

  // Товары из каталога для быстрого добора до 4 000 ₽ в чекауте
  upsellProducts: [
    { id: 2092, external_id: 'PS19404312881', name: 'бальзам для носа GreenDog 15 мл', price: 900 },
    { id: 836,  external_id: 'PS19404310617', name: 'бандана American pool! M', price: 1400 },
    { id: 1234, external_id: 'PS19404311530', name: 'ошейник WildOne Moonstone S', price: 1900 }
  ],

  // Витрина розыгрыша (любые покупки от 4 000 ₽)
  raffle: {
    botUsername: 'penny_sheldon_test_bot',
    endsAt: '15 декабря',
    prizes: [
      { place: '1 место', title: 'автокресло Hunting Pony + сертификат на 5 000 ₽' },
      { place: '2–3 место', title: 'набор амуниции COMPANION (ошейник + поводок)' },
      { place: '4–10 место', title: 'набор ухода GreenDog + именной адресник с подвеской' }
    ],
    initialTickets: [
      { code: 'PS-4812', orderId: '15104', date: '18 нояб', source: 'заказ от 4 000 ₽' }
    ]
  }
};
