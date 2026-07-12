/* global React, ReactDOM */
const { useEffect, useRef, useState } = React;
const h = React.createElement;

const A = {
  moods: "assets/moods/",
  flowers: "assets/flower-cards/",
  sprites: "assets/sprites/",
  cart: "assets/cart/",
  bouquets: "assets/bouquets/",
  decor: "assets/decor/",
};

const i18n = {
  en: {
    dir: "ltr",
    navAria: "Primary navigation",
    mobileNavAria: "Shop sections",
    nav: {
      ready: "Ready bouquets",
      custom: "Create your own",
      florists: "Florists",
      delivery: "Delivery",
      cart: "Basket",
      mobileReady: "Ready bouquets",
      mobileCustom: "Custom",
      mobileFlorists: "Florists",
      mobileDelivery: "Delivery",
    },
    hero: {
      index: "Floral memory / 2026",
      tagline: "Flowers made from mood and memory",
      cta: "Begin with a feeling",
      aria: "Discover Bloom Memory",
      alt: "A hazy wild garden at golden hour",
    },
    about: {
      eyebrow: "B/M / floral memory / 01",
      title: "Flowers made from mood and memory.",
      lines: [
        "We choose flowers not only by color, but by the feeling they leave in a room.",
        "A bouquet can be a small proof that the day can still become tender.",
      ],
      alt: "A hand holding a quiet white flower",
    },
    choice: {
      eyebrow: "Choose a direction / 02",
      title: "What should the flowers become today?",
      note: "There is no wrong way to begin.\nChoose a ready bouquet by mood, or create your own from separate flowers.",
      helper: "Start with a mood, or build one flower by flower.",
      chooseMood: "Choose a mood",
      chooseMoodNote: "For a feeling already blooming.",
      createOwn: "Create your own",
      createOwnNote: "For a feeling only yours.",
    },
    interlude: {
      lines: [
        "We do not arrange flowers",
        "to make a room look finished.",
        "We arrange them",
        "so a feeling has somewhere to stay.",
      ],
      aside: "Some flowers are chosen. Others simply find you.",
      mark: "B/M / interlude",
    },
    catalog: {
      eyebrow: "Ready bouquets / 03",
      title: "Choose a mood",
      intro: "Four small worlds, arranged by feeling rather than occasion. Hover, or tap once, to let each bouquet introduce itself.",
      tabsAria: "Bouquet moods",
      fromPrice: (price) => `From ₪${price}`,
      addToBasket: "Add to basket",
      addLabel: (name) => `Add ${name} to basket`,
      cardLabel: (name, price) => `${name}, from ${price} shekels. Add to basket.`,
    },
    builder: {
      eyebrow: "Custom bouquet / 04",
      title: "Create your own mood",
      intro: "Choose colors, collect small memories, and tap the bouquet when it feels complete.",
      browseStudies: "Browse the flower studies",
      color: "Color",
      type: "Type",
      filtersAria: "Flower filters",
      addFlower: (name, price) => `Add ${name}, ${price} shekels`,
      stemAction: (price) => `₪${price} · add a stem`,
      yourGrowingMood: "Your growing mood",
      gardenHelper: "A small garden before it becomes a bouquet.",
      stems: (count) => `${count} ${count === 1 ? "stem" : "stems"}`,
      emptyPreview: "A quiet space, waiting for its first stem.",
      ariaReady: "Finalize custom bouquet and add to basket",
      ariaMinimum: "Custom bouquet preview. Minimum 100 shekels.",
      hintSend: "Send this mood to the basket",
      keepCollecting: "Keep collecting",
      tapWhenComplete: "Tap the bouquet when it feels complete",
      addMore: "Add a few more flowers to complete it.",
      currentBouquet: "Current bouquet",
      startFrom: "Start from",
      stemSubtotal: "Stem subtotal",
      minimumCustom: "Minimum custom bouquet",
      finalBouquet: "Final bouquet",
      clear: "Clear",
      howItWorks: "How it works",
      steps: ["Choose flowers", "Watch your mood grow", "Tap the bouquet when it feels complete"],
      startsAt: "Your bouquet starts from ₪100",
      confirmed: "Your mood bouquet is waiting in the basket.",
      customName: "Custom mood bouquet",
      customDetails: (count) => `${count} ${count === 1 ? "flower" : "flowers"}`,
    },
    delivery: {
      eyebrow: "Delivery & contact / 06",
      title: "Let the flowers find their way to you.",
      text: "Local delivery around Tel Aviv / Ramat Gan. Pickup can be arranged after order confirmation. Delivery details are confirmed with your order.",
      mapTitle: "Tel Aviv / Ramat Gan delivery area",
      mapLine1: "Local delivery, pickup by arrangement.",
      mapLine2: "A human reply, not an automatic promise.",
      mobileMapLine1: "Local delivery, pickup by arrangement, Sunday-Friday",
      mobileMapLine2: "A human reply, not an automatic promise",
      days: ["Sunday - Friday", "by arrangement"],
      reply: ["A human reply,", "not an automatic promise"],
    },
    form: {
      eyebrow: "Delivery note / order request",
      name: "Name",
      namePlaceholder: "Your name",
      phone: "Phone",
      phonePlaceholder: "+972",
      method: "Delivery or pickup",
      delivery: "Delivery",
      pickup: "Pickup",
      address: "Address / area",
      addressPlaceholder: "Tel Aviv / Ramat Gan",
      time: "Preferred delivery time",
      timePlaceholder: "A soft afternoon, if possible",
      note: "Note",
      notePlaceholder: "A few words for us, or for the flowers...",
      submit: "Request order",
      compactSubmit: "Prepare order note",
      message: "Your order note is prepared. We will confirm every detail with you.",
    },
    cart: {
      ariaOpen: (count) => `Open basket, ${count} items`,
      label: "Basket",
      ariaPanel: "Shopping basket",
      close: "Close basket",
      title: "Your basket",
      emptyAlt: "Hand-drawn empty flower basket",
      empty: "Still quiet. A bouquet can wait until the feeling is right.",
      readyBouquet: "Ready bouquet",
      remove: (name) => `Remove ${name}`,
      total: "Bouquet total",
      note: "Local delivery around Tel Aviv / Ramat Gan. We will confirm timing and delivery details personally.",
      moodNoteLabel: "What should this bouquet say?",
      moodNoteAria: (name) => `Mood note for ${name}`,
      moodNotePlaceholders: [
        "for a quiet morning",
        "for someone I miss",
        "for no reason",
        "for a soft beginning",
      ],
    },
    hands: {
      eyebrow: "Hands / 05",
      title: "The hands behind the flowers",
      subtitle: "Prepared by people, not by a system.",
      explanation: "A small atelier of quiet hands, soft stems and human decisions.",
      alt: "Florists hands arranging soft flowers",
      previous: "Previous florist",
      next: "Next florist",
    },
    footer: {
      tagline: "Flowers made from mood and memory",
      area: "Tel Aviv / Ramat Gan · 2026",
      restart: "Begin again, softly.",
    },
    toast: {
      readyAdded: (name) => `${name} is waiting in the basket.`,
      customAdded: "Your mood bouquet is waiting in the basket.",
      orderPrepared: "A small order note is prepared.",
    },
  },
  he: {
    dir: "rtl",
    navAria: "ניווט ראשי",
    mobileNavAria: "אזורי החנות",
    nav: {
      ready: "זרים מוכנים",
      custom: "זר אישי",
      florists: "הצוות",
      delivery: "משלוח",
      cart: "סל",
      mobileReady: "זרים מוכנים",
      mobileCustom: "זר אישי",
      mobileFlorists: "צוות",
      mobileDelivery: "משלוח",
    },
    hero: {
      index: "זיכרון פרחוני / 2026",
      tagline: "פרחים שנולדים ממצב רוח ומזיכרון",
      cta: "להתחיל מרגש",
      aria: "לגלות את Bloom Memory",
      alt: "גן פרוע ורך בשעת זהב",
    },
    about: {
      eyebrow: "B/M / זיכרון פרחוני / 01",
      title: "פרחים שנוצרים ממצב רוח ומזיכרון.",
      lines: [
        "אנחנו בוחרים פרחים לא רק לפי צבע, אלא לפי התחושה שהם משאירים בחדר.",
        "זר יכול להיות הוכחה קטנה לכך שהיום עדיין יכול להפוך לרך יותר.",
      ],
      alt: "יד מחזיקה פרח לבן ושקט",
    },
    choice: {
      eyebrow: "בחירת כיוון / 02",
      title: "מה הפרחים צריכים להיות היום?",
      note: "אין דרך לא נכונה להתחיל.\nבחרו זר מוכן לפי מצב רוח, או הרכיבו זר אישי מפרחים נפרדים.",
      helper: "אפשר להתחיל ממצב רוח, או לבנות אותו פרח אחר פרח.",
      chooseMood: "לבחור מצב רוח",
      chooseMoodNote: "כשהרגש כבר מתחיל לפרוח.",
      createOwn: "להרכיב זר אישי",
      createOwnNote: "לרגש שהוא רק שלך.",
    },
    interlude: {
      lines: [
        "אנחנו לא מסדרים פרחים",
        "כדי שהחדר ייראה גמור.",
        "אנחנו מסדרים אותם",
        "כדי שלרגש יהיה איפה להישאר.",
      ],
      aside: "יש פרחים שבוחרים. ויש כאלה שפשוט מוצאים אותך.",
      mark: "B/M / מעבר",
    },
    catalog: {
      eyebrow: "זרים מוכנים / 03",
      title: "לבחור מצב רוח",
      intro: "ארבעה עולמות קטנים, מסודרים לפי תחושה ולא לפי אירוע. רחפו או לחצו פעם אחת כדי לתת לכל זר להציג את עצמו.",
      tabsAria: "מצבי רוח לזרים",
      fromPrice: (price) => `החל מ-₪${price}`,
      addToBasket: "הוספה לסל",
      addLabel: (name) => `להוסיף את ${name} לסל`,
      cardLabel: (name, price) => `${name}, החל מ-${price} שקלים. להוסיף לסל.`,
    },
    builder: {
      eyebrow: "זר אישי / 04",
      title: "להרכיב מצב רוח משלך",
      intro: "בחרו צבעים, אספו זיכרונות קטנים, ולחצו על הזר כשהוא מרגיש שלם.",
      browseStudies: "לעיין בפרחים",
      color: "צבע",
      type: "סוג",
      filtersAria: "מסנני פרחים",
      addFlower: (name, price) => `להוסיף ${name}, ${price} שקלים`,
      stemAction: (price) => `להוסיף גבעול · ₪${price}`,
      yourGrowingMood: "מצב הרוח שלך גדל",
      gardenHelper: "גינה קטנה לפני שהיא הופכת לזר.",
      stems: (count) => count === 1 ? "גבעול אחד" : `${count} גבעולים`,
      emptyPreview: "מקום שקט שמחכה לגבעול הראשון שלו.",
      ariaReady: "לסיים את הזר האישי ולהוסיף לסל",
      ariaMinimum: "תצוגת זר אישי. מינימום 100 שקלים.",
      hintSend: "לשלוח את הזר לסל",
      keepCollecting: "להמשיך לאסוף",
      tapWhenComplete: "לחצו על הגינה כשהיא מרגישה שלמה",
      addMore: "הוסיפו עוד כמה פרחים כדי להשלים את הזר.",
      currentBouquet: "הזר הנוכחי",
      startFrom: "מתחילים מ-",
      stemSubtotal: "סכום הפרחים",
      minimumCustom: "מינימום לזר אישי",
      finalBouquet: "סה״כ לזר",
      clear: "לנקות",
      howItWorks: "איך זה עובד",
      steps: ["בוחרים פרחים", "הזר מתחיל להיבנות", "לוחצים על הזר כשהוא מרגיש שלם"],
      startsAt: "הזר האישי מתחיל מ-₪100",
      confirmed: "הזר האישי שלך מחכה בסל.",
      customName: "זר מצב רוח אישי",
      customDetails: (count) => `${count} גבעולים`,
    },
    delivery: {
      eyebrow: "משלוח וקשר / 06",
      title: "תנו לפרחים למצוא את הדרך אליכם.",
      text: "משלוחים באזור תל אביב / רמת גן. ניתן לתאם איסוף אחרי אישור ההזמנה. את פרטי המשלוח נאשר איתכם אישית.",
      mapTitle: "אזור משלוח תל אביב / רמת גן",
      mapLine1: "משלוח מקומי, איסוף בתיאום.",
      mapLine2: "מענה אנושי, לא הבטחה אוטומטית.",
      mobileMapLine1: "משלוח מקומי, איסוף בתיאום, ראשון-שישי",
      mobileMapLine2: "מענה אנושי, לא הבטחה אוטומטית",
      days: ["ראשון - שישי", "בתיאום"],
      reply: ["מענה אנושי,", "לא הבטחה אוטומטית"],
    },
    form: {
      eyebrow: "פרטי משלוח / בקשת הזמנה",
      name: "שם",
      namePlaceholder: "השם שלך",
      phone: "טלפון",
      phonePlaceholder: "+972",
      method: "משלוח או איסוף",
      delivery: "משלוח",
      pickup: "איסוף",
      address: "כתובת / אזור",
      addressPlaceholder: "תל אביב / רמת גן",
      time: "זמן מועדף",
      timePlaceholder: "אחר צהריים רך, אם אפשר",
      note: "הערה",
      notePlaceholder: "כמה מילים בשבילנו, או בשביל הפרחים...",
      submit: "שליחת בקשה",
      compactSubmit: "סיום הזמנה",
      message: "בקשת ההזמנה מוכנה. נאשר איתכם כל פרט.",
    },
    cart: {
      ariaOpen: (count) => `לפתוח סל, ${count} פריטים`,
      label: "סל",
      ariaPanel: "סל קניות",
      close: "לסגור סל",
      title: "הסל שלך",
      emptyAlt: "סל פרחים ריק באיור ידני",
      empty: "עדיין שקט כאן. זר יכול לחכות עד שהרגש יהיה נכון.",
      readyBouquet: "זר מוכן",
      remove: (name) => `להסיר את ${name}`,
      total: 'סה"כ זרים',
      note: "משלוחים באזור תל אביב / רמת גן. נאשר איתכם אישית את התזמון ואת פרטי המשלוח.",
      moodNoteLabel: "מה הזר צריך לומר?",
      moodNoteAria: (name) => `פתק מצב רוח עבור ${name}`,
      moodNotePlaceholders: [
        "לבוקר שקט",
        "למישהו שאני מתגעגע אליו",
        "בלי סיבה מיוחדת",
        "להתחלה רכה",
      ],
    },
    hands: {
      eyebrow: "ידיים / 05",
      title: "הידיים שמאחורי הפרחים",
      subtitle: "נאסף ומסודר בידיים אנושיות, לא במערכת אוטומטית.",
      explanation: "אטלייה קטן של ידיים שקטות, גבעולים רכים ובחירות אנושיות.",
      alt: "ידיים של שוזרות מסדרות פרחים רכים",
      previous: "השוזרת הקודמת",
      next: "השוזרת הבאה",
    },
    footer: {
      tagline: "פרחים שנוצרים ממצב רוח ומזיכרון",
      area: "תל אביב / רמת גן · 2026",
      restart: "\u05dc\u05d4\u05ea\u05d7\u05d9\u05dc \u05e9\u05d5\u05d1, \u05d1\u05e2\u05d3\u05d9\u05e0\u05d5\u05ea.",
    },
    toast: {
      readyAdded: (name) => `${name} מחכה בסל.`,
      customAdded: "הזר האישי שלך מחכה בסל.",
      orderPrepared: "בקשת ההזמנה הקטנה מוכנה.",
    },
  },
};

const moods = [
  {
    id: "soft-romance",
    label: { en: "Soft Romance", he: "רומנטיקה רכה" },
    description: {
      en: "For tenderness, closeness, and feelings that stay softly in the room.",
      he: "לרוך, קרבה ורגשות שנשארים בחדר בעדינות.",
    },
    coverDesktop: "mood-cover-soft-romance-desktop-16x9.jpg",
    coverMobile: "mood-cover-soft-romance-mobile-4x5.jpg",
  },
  {
    id: "everyday-tenderness",
    label: { en: "Everyday Tenderness", he: "רוך יומיומי" },
    description: {
      en: "For small rituals, quiet rooms, and flowers that become part of the day.",
      he: "לטקסים קטנים, חדרים שקטים ופרחים שנכנסים אל תוך היום.",
    },
    coverDesktop: "mood-cover-everyday-tenderness-desktop-16x9.jpg",
    coverMobile: "mood-cover-everyday-tenderness-mobile-4x5.jpg",
  },
  {
    id: "bright-mood",
    label: { en: "Bright Mood", he: "מצב רוח בהיר" },
    description: {
      en: "For days that suddenly become warmer, lighter, and easier to love.",
      he: "לימים שהופכים פתאום לחמים יותר, קלים יותר ואופטימיים יותר.",
    },
    coverDesktop: "mood-cover-bright-mood-desktop-16x9.jpg",
    coverMobile: "mood-cover-bright-mood-mobile-4x5.jpg",
  },
  {
    id: "wild-garden",
    label: { en: "Wild Garden", he: "גן פראי" },
    description: {
      en: "For something free, untamed, and softly impossible to keep still.",
      he: "למשהו חופשי, טבעי וקצת בלתי אפשרי להחזיק במקום.",
    },
    coverDesktop: "mood-cover-wild-garden-desktop-16x9.jpg",
    coverMobile: "mood-cover-wild-garden-mobile-4x5.jpg",
  },
];

// Ready bouquets use the real 4:5 bouquet photographs from assets/bouquets/.
// Flower-card images remain reserved for the custom bouquet builder.
const readyBouquets = [
  {
    id: "sr-01",
    mood: "soft-romance",
    title: { en: "Blush Memory", he: "זיכרון ורוד" },
    description: {
      en: "Pale roses, cream flowers and soft sage greenery for a quiet romantic feeling.",
      he: "ורדים בהירים, פרחים קרמיים וירק מרווה רך לרגע רומנטי ושקט.",
    },
    price: 240,
    image: "bouquet-soft-romance-01.jpg",
  },
  {
    id: "sr-02",
    mood: "soft-romance",
    title: { en: "Cream Memory", he: "זיכרון קרמי" },
    description: {
      en: "A softer cream-white romance with small blush accents and airy wrapping.",
      he: "רומנטיקה לבנה-קרמית עם נגיעות ורוד עדינות ועטיפה אוורירית.",
    },
    price: 220,
    image: "bouquet-soft-romance-02.jpg",
  },
  {
    id: "sr-03",
    mood: "soft-romance",
    title: { en: "Pale Promise", he: "הבטחה בהירה" },
    description: {
      en: "Elegant pale pink, orchids, cream petals and a soft premium mood.",
      he: "ורוד בהיר, סחלבים ועלי כותרת קרמיים בתחושה אלגנטית ורכה.",
    },
    price: 280,
    image: "bouquet-soft-romance-03.jpg",
  },
  {
    id: "sr-04",
    mood: "soft-romance",
    title: { en: "Cream Letter", he: "מכתב קרמי" },
    description: {
      en: "A minimal white-cream bouquet with a quiet romantic presence.",
      he: "זר לבן-קרמי מינימלי עם נוכחות רומנטית ושקטה.",
    },
    price: 220,
    image: "bouquet-soft-romance-04.jpg",
  },
  {
    id: "et-01",
    mood: "everyday-tenderness",
    title: { en: "Morning Note", he: "פתק בוקר" },
    description: {
      en: "Tulips, daisies and soft greenery for an easy everyday gesture.",
      he: "טוליפים, חינניות וירק רך למחווה יומיומית ועדינה.",
    },
    price: 160,
    image: "bouquet-everyday-tenderness-01.jpg",
  },
  {
    id: "et-02",
    mood: "everyday-tenderness",
    title: { en: "Small Ritual", he: "טקס קטן" },
    description: {
      en: "White tulips and blush flowers for a calm personal moment.",
      he: "טוליפים לבנים ופרחים ורודים עדינים לרגע אישי ושקט.",
    },
    price: 150,
    image: "bouquet-everyday-tenderness-02.jpg",
  },
  {
    id: "et-03",
    mood: "everyday-tenderness",
    title: { en: "Quiet Gift", he: "מתנה שקטה" },
    description: {
      en: "A small simple bouquet, light and warm without feeling formal.",
      he: "זר קטן ופשוט, קל וחמים בלי להרגיש רשמי.",
    },
    price: 145,
    image: "bouquet-everyday-tenderness-03.jpg",
  },
  {
    id: "et-04",
    mood: "everyday-tenderness",
    title: { en: "Gentle Room", he: "חדר עדין" },
    description: {
      en: "Cream ranunculus, cosmos and soft greenery for home or a friend.",
      he: "נוריות קרמיות, קוסמוס וירק רך לבית או לחבר.",
    },
    price: 145,
    image: "bouquet-everyday-tenderness-04.jpg",
  },
  {
    id: "bm-01",
    mood: "bright-mood",
    title: { en: "Warm Hour", he: "שעה חמה" },
    description: {
      en: "Yellow tulips, peach flowers and cream light for soft optimism.",
      he: "טוליפים צהובים, פרחי אפרסק ואור קרמי לאופטימיות רכה.",
    },
    price: 190,
    image: "bouquet-bright-mood-01.jpg",
  },
  {
    id: "bm-02",
    mood: "bright-mood",
    title: { en: "Peach Light", he: "אור אפרסק" },
    description: {
      en: "A peachy bright bouquet, warm and alive but never loud.",
      he: "זר אפרסקי ובהיר, חמים וחי אבל אף פעם לא צעקני.",
    },
    price: 210,
    image: "bouquet-bright-mood-02.jpg",
  },
  {
    id: "bm-03",
    mood: "bright-mood",
    title: { en: "Sunlit Thought", he: "מחשבה מוארת" },
    description: {
      en: "Yellow and white meadow flowers for calm happiness.",
      he: "פרחי שדה צהובים ולבנים לשמחה רגועה.",
    },
    price: 180,
    image: "bouquet-bright-mood-03.jpg",
  },
  {
    id: "bm-04",
    mood: "bright-mood",
    title: { en: "Soft Celebration", he: "חגיגה רכה" },
    description: {
      en: "The most colorful bright mood, still muted, premium and dreamy.",
      he: "הזר הבהיר והצבעוני ביותר, עדיין מעומעם, אלגנטי וחלומי.",
    },
    price: 230,
    image: "bouquet-bright-mood-04.jpg",
  },
  {
    id: "wg-01",
    mood: "wild-garden",
    title: { en: "Lavender Field", he: "שדה לבנדר" },
    description: {
      en: "Wildflowers, lavender and soft greenery with an airy garden feeling.",
      he: "פרחי בר, לבנדר וירק רך בתחושה אוורירית של גן.",
    },
    price: 200,
    image: "bouquet-wild-garden-01.jpg",
  },
  {
    id: "wg-02",
    mood: "wild-garden",
    title: { en: "Untamed Note", he: "פתק פראי" },
    description: {
      en: "Pale lavender, white and sage for a quiet field bouquet.",
      he: "לבנדר בהיר, לבן ומרווה לזר שדה שקט.",
    },
    price: 220,
    image: "bouquet-wild-garden-02.jpg",
  },
  {
    id: "wg-03",
    mood: "wild-garden",
    title: { en: "Garden Memory", he: "זיכרון גן" },
    description: {
      en: "Warm peach, cream, sage and tiny lavender details, loose and natural.",
      he: "אפרסק חם, קרם, מרווה ונגיעות לבנדר קטנות - חופשי וטבעי.",
    },
    price: 210,
    image: "bouquet-wild-garden-03.jpg",
  },
  {
    id: "wg-04",
    mood: "wild-garden",
    title: { en: "Wild Letter", he: "מכתב פראי" },
    description: {
      en: "The most untamed and artistic garden bouquet, full of movement.",
      he: "זר הגן הכי חופשי ואמנותי, מלא תנועה וגבעולים עדינים.",
    },
    price: 240,
    image: "bouquet-wild-garden-04.jpg",
  },
].map((bouquet) => ({ ...bouquet, kind: "ready-bouquet" }));

const colorOptions = [
  { id: "pink", label: { en: "Pink / Blush", he: "ורוד / סומק" } },
  { id: "cream", label: { en: "White / Cream", he: "לבן / קרם" } },
  { id: "yellow", label: { en: "Yellow", he: "צהוב" } },
  { id: "purple", label: { en: "Purple / Lavender", he: "סגול / לבנדר" } },
  { id: "red", label: { en: "Red / Burgundy", he: "אדום / בורדו" } },
];

const typeOptions = [
  { id: "roses", label: { en: "Roses", he: "ורדים" } },
  { id: "tulips", label: { en: "Tulips", he: "טוליפים" } },
  { id: "peonies", label: { en: "Peonies", he: "אדמוניות" } },
  { id: "ranunculus", label: { en: "Ranunculus", he: "נוריות" } },
  { id: "cosmos", label: { en: "Cosmos", he: "קוסמוס" } },
  { id: "daisies", label: { en: "Daisies", he: "חינניות" } },
  { id: "freesia", label: { en: "Freesia", he: "פרזיות" } },
  { id: "lavender", label: { en: "Lavender", he: "לבנדר" } },
  { id: "lisianthus", label: { en: "Lisianthus", he: "ליזיאנטוס" } },
  { id: "wild", label: { en: "Wildflowers / fillers", he: "פרחי בר / מילויים" } },
];

const flowerCards = [
  ["pink-rose", "pink", "roses", { en: "Pink Rose", he: "ורד ורוד" }, "flower-card-pink-rose.jpg", "pink", 15],
  ["pink-peony", "pink", "peonies", { en: "Pink Peony", he: "אדמונית ורודה" }, "flower-card-pink-peony.jpg", "pink", 15],
  ["pink-cosmos", "pink", "cosmos", { en: "Pink Cosmos", he: "קוסמוס ורוד" }, "flower-card-pink-cosmos.jpg", "pink", 12],
  ["pink-ranunculus", "pink", "ranunculus", { en: "Pink Ranunculus", he: "נורית ורודה" }, "flower-card-pink-ranunculus.jpg", "pink", 15],
  ["white-rose", "cream", "roses", { en: "White Rose", he: "ורד לבן" }, "flower-card-white-rose.jpg", "cream", 15],
  ["white-tulip", "cream", "tulips", { en: "White Tulip", he: "טוליפ לבן" }, "flower-card-white-tulip.jpg", "cream", 12],
  ["white-daisy", "cream", "daisies", { en: "White Daisy", he: "חיננית לבנה" }, "flower-card-white-daisy.jpg", "cream", 12],
  ["babys-breath", "cream", "wild", { en: "Baby's Breath", he: "גיבסנית" }, "flower-card-babys-breath.jpg", "cream", 12],
  ["yellow-ranunculus", "yellow", "ranunculus", { en: "Yellow Ranunculus", he: "נורית צהובה" }, "flower-card-yellow-ranunculus.jpg", "yellow", 15],
  ["yellow-freesia", "yellow", "freesia", { en: "Yellow Freesia", he: "פרזיה צהובה" }, "flower-card-yellow-freesia.jpg", "yellow", 12],
  ["cream-yellow-cosmos", "yellow", "cosmos", { en: "Cream Yellow Cosmos", he: "קוסמוס צהוב-קרמי" }, "flower-card-cream-yellow-cosmos.jpg", "yellow", 12],
  ["yellow-wildflower", "yellow", "wild", { en: "Yellow Wildflower", he: "פרח בר צהוב" }, "flower-card-yellow-wildflower.jpg", "yellow", 12],
  ["lavender", "purple", "lavender", { en: "Lavender", he: "לבנדר" }, "flower-card-lavender.jpg", "purple", 12],
  ["purple-lisianthus", "purple", "lisianthus", { en: "Purple Lisianthus", he: "ליזיאנטוס סגול" }, "flower-card-purple-lisianthus.jpg", "purple", 15],
  ["purple-wildflower", "purple", "wild", { en: "Purple Wildflower", he: "פרח בר סגול" }, "flower-card-purple-wildflower.jpg", "purple", 12],
  ["pale-purple-cosmos", "purple", "cosmos", { en: "Pale Purple Cosmos", he: "קוסמוס סגול בהיר" }, "flower-card-pale-purple-cosmos.jpg", "purple", 12],
  ["red-tulip", "red", "tulips", { en: "Red Tulip", he: "טוליפ אדום" }, "flower-card-red-tulip.jpg", "red", 12],
  ["burgundy-rose", "red", "roses", { en: "Burgundy Rose", he: "ורד בורדו" }, "flower-card-burgundy-rose.jpg", "red", 15],
  ["red-ranunculus", "red", "ranunculus", { en: "Red Ranunculus", he: "נורית אדומה" }, "flower-card-red-ranunculus.jpg", "red", 15],
  ["red-cosmos", "red", "cosmos", { en: "Red Cosmos", he: "קוסמוס אדום" }, "flower-card-red-cosmos.jpg", "red", 12],
].map(([id, color, type, name, image, sprite, price]) => ({ id, color, type, name, image, sprite, price }));

function localize(value, language) {
  if (value && typeof value === "object" && !Array.isArray(value)) return value[language] || value.en || "";
  return value || "";
}

function priceLabel(price) {
  return `₪${price}`;
}

const introPetals = [
  [17, 58, -18, -42, -14, .72, 0],
  [26, 46, -22, -54, 11, .62, 90],
  [35, 61, -12, -48, 28, .78, 150],
  [43, 42, -8, -58, -20, .56, 40],
  [50, 55, 0, -62, 8, .84, 110],
  [58, 43, 11, -56, -12, .58, 70],
  [66, 61, 18, -45, 24, .74, 170],
  [74, 49, 24, -52, -28, .64, 125],
  [82, 58, 18, -40, 16, .7, 20],
  [31, 37, -16, -48, -32, .52, 210],
  [69, 35, 19, -50, 30, .52, 235],
  [46, 68, -5, -38, -6, .68, 260],
  [55, 70, 7, -40, 18, .68, 300],
  [38, 51, -10, -56, 4, .6, 330],
  [62, 52, 12, -54, -8, .6, 360],
];

const defaultFloristImage = "florists-hands-01.png";
const availableFloristImages = new Set([
  defaultFloristImage,
  "florist-maya-01.jpg",
  "florist-noa-01.jpg",
  "florist-lior-01.jpg",
]);
const floristProfiles = {
  en: [
    { name: "Maya", role: "soft romance arrangements", note: "flowers for quiet feelings", image: "florist-maya-01.jpg", tone: "rose" },
    { name: "Noa", role: "wild garden stems", note: "untamed stems, softly arranged", image: "florist-noa-01.jpg", tone: "sage" },
    { name: "Lior", role: "delivery notes & quiet details", note: "small notes, careful endings", image: "florist-lior-01.jpg", tone: "cream" },
  ],
  he: [
    { name: "מאיה", role: "סידורי Soft Romance", note: "פרחים לרגשות שקטים", image: "florist-maya-01.jpg", tone: "rose" },
    { name: "נועה", role: "גבעולי Wild Garden", note: "גבעולים חופשיים, מסודרים בעדינות", image: "florist-noa-01.jpg", tone: "sage" },
    { name: "ליאור", role: "פתקים, משלוחים ופרטים שקטים", note: "פתקים קטנים וסיומות מדויקות", image: "florist-lior-01.jpg", tone: "cream" },
  ],
};

function floristImage(file) {
  return A.decor + (availableFloristImages.has(file) ? file : defaultFloristImage);
}

function getBouquetLayer(index, flower) {
  const meadow = [
    [50, 18.8, -2, 1.08],
    [42, 18.2, -9, .98],
    [59, 18.4, 8, .98],
    [34, 17.7, -15, .86],
    [68, 17.9, 14, .88],
    [47, 19.2, 4, .82],
    [55, 19, -5, .84],
    [27, 18.1, -18, .74],
    [75, 18.3, 18, .75],
    [38, 19.4, 8, .72],
    [64, 19.2, -8, .73],
    [52, 19.6, 2, .7],
    [31, 18.9, 12, .68],
    [71, 18.7, -12, .68],
  ];
  const [x, bottom, rotation, scale] = meadow[index % meadow.length];
  const tier = Math.floor(index / meadow.length);
  const colorNudge = { pink: -1.5, cream: 1, yellow: 2, purple: -2, red: 0 }[flower.sprite] || 0;
  const centerWeight = 1 - Math.min(Math.abs(x - 50) / 40, .75);
  return {
    x: Math.max(18, Math.min(82, x + colorNudge + (tier % 2 ? 1.2 : 0))),
    bottom: Math.max(17.5, Math.min(20.4, bottom + tier * .25)),
    rotation: rotation + (tier % 3) * 4,
    scale: Math.max(.62, scale + centerWeight * .08 - tier * .03),
    zIndex: 10 + Math.min(index, 7),
  };
}

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Header({ language, setLanguage, cartCount, openCart }) {
  const copy = i18n[language];
  return h("header", { className: "header", dir: copy.dir },
    h("a", { className: "brand-lockup", href: "#top", "aria-label": "Bloom Memory home" },
      h("span", { className: "bm" }, "B/M"),
      h("span", { className: "brand-name" }, "Bloom Memory")),
    h("nav", { className: "nav", "aria-label": copy.navAria },
      h("a", { href: "#ready" }, copy.nav.ready),
      h("a", { href: "#custom" }, copy.nav.custom),
      h("a", { href: "#hands" }, copy.nav.florists),
      h("a", { href: "#delivery" }, copy.nav.delivery)),
    h("div", { className: "header-tools" },
      h("div", { className: "lang", "aria-label": "Language" },
        h("button", { className: language === "en" ? "active" : "", onClick: () => setLanguage("en") }, "EN"),
        h("span", null, "/"),
        h("button", { className: language === "he" ? "active" : "", onClick: () => setLanguage("he") }, "HE")),
      h("button", { className: "header-cart", onClick: openCart, "aria-label": `${copy.nav.cart}, ${cartCount}` }, `${copy.nav.cart} · ${cartCount}`)));
}

function MobileQuickNav({ copy }) {
  return h("nav", { className: "mobile-quick-nav", "aria-label": copy.mobileNavAria },
    h("a", { href: "#ready" }, copy.nav.mobileReady),
    h("a", { href: "#custom" }, copy.nav.mobileCustom),
    h("a", { href: "#hands" }, copy.nav.mobileFlorists),
    h("a", { href: "#delivery" }, copy.nav.mobileDelivery));
}

function IntroDust() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(false);
      return undefined;
    }
    const skip = () => setVisible(false);
    const onKey = (event) => { if (event.key === "Escape") skip(); };
    const timer = setTimeout(skip, 2300);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  if (!visible) return null;
  return h("button", { className: "intro-dust", type: "button", onClick: () => setVisible(false), "aria-label": "Skip Bloom Memory intro" },
    h("span", { className: "intro-petals", "aria-hidden": "true" },
      introPetals.map(([x, y, dx, dy, rotate, scale, delay], index) => h("img", {
        key: index,
        className: "intro-petal",
        src: A.decor + "tiny-flower-cursor-01.png",
        alt: "",
        style: {
          "--x": `${x}%`,
          "--y": `${y}%`,
          "--dx": `${dx}px`,
          "--dy": `${dy}px`,
          "--r": `${rotate}deg`,
          "--s": scale,
          "--delay": `${delay}ms`,
        },
      }))),
    h("img", { className: "intro-dust-cloud", src: A.decor + "floral-dust-overlay-01.png", alt: "" }));
}

function FlowerCursor() {
  const cursorRef = useRef(null);
  useEffect(() => {
    const finePointer = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return undefined;
    let raf = 0;
    let x = -100;
    let y = -100;
    let tx = x;
    let ty = y;
    const cursor = cursorRef.current;
    const move = (event) => {
      tx = event.clientX;
      ty = event.clientY;
      cursor?.classList.add("visible");
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      x += (tx - x) * .18;
      y += (ty - y) * .18;
      if (cursor) cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    const over = (event) => {
      cursor?.classList.toggle("interactive", !!event.target.closest("a, button, input, select, textarea, label"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return h("img", { ref: cursorRef, className: "flower-cursor", src: A.decor + "tiny-flower-cursor-01.png", alt: "" });
}

function Hero(props) {
  const copy = i18n[props.language];
  return h("section", { className: "hero", id: "top" },
    h("picture", null,
      h("source", { media: "(max-width: 700px)", srcSet: A.moods + "mood-cover-wild-garden-mobile-9x16.jpg" }),
      h("img", { className: "hero-media", src: A.moods + "mood-cover-wild-garden-desktop-16x9.jpg", alt: copy.hero.alt })),
    h(Header, props),
    h(MobileQuickNav, { copy }),
    h("div", { className: "hero-content" },
      h("h1", null, "Bloom", h("br"), "Memory"),
      h("div", { className: "hero-bottom" },
        h("p", { className: "hero-tagline" }, copy.hero.tagline),
        h("button", { className: "flower-cue", onClick: () => scrollToId("choice"), "aria-label": copy.hero.aria },
          h("span", null, copy.hero.cta),
          h("img", { src: A.sprites + "naive-flower-cream.png", alt: "" })))));
}

function About({ language }) {
  const copy = i18n[language].about;
  return h("section", { className: "section about", id: "about" },
    h("div", { className: "about-fragment" }, h("img", { src: A.moods + "mood-cover-everyday-tenderness-mobile-9x16.jpg", alt: copy.alt })),
    h("div", { className: "about-copy" },
      h("div", { className: "eyebrow" }, copy.eyebrow),
      h("h2", null, copy.title),
      h("p", null, copy.lines[0], h("br"), h("br"), copy.lines[1])));
}

function MiniChoice({ language }) {
  const copy = i18n[language].choice;
  const [indexes, setIndexes] = useState([0, 0]);
  const paused = useRef(false);
  useEffect(() => {
    const timer = setInterval(() => {
      if (!paused.current) setIndexes(([a, b]) => [(a + 1) % moods.length, (b + 3) % flowerCards.length]);
    }, 12000);
    return () => clearInterval(timer);
  }, []);
  const ready = readyBouquets[indexes[0] * 4];
  const flower = flowerCards[indexes[1]];
  const card = (image, title, note, target, alt) => h("button", {
    className: "choice-card",
    onMouseEnter: () => paused.current = true,
    onMouseLeave: () => paused.current = false,
    onFocus: () => paused.current = true,
    onBlur: () => paused.current = false,
    onClick: () => scrollToId(target),
  },
    h("div", { className: "choice-image" }, h("img", { key: image, src: image, alt })),
    h("div", { className: "choice-label" }, h("strong", null, title), h("span", null, note)));
  return h("section", { className: "section choice", id: "choice" },
    h("div", { className: "choice-intro" },
      h("div", null, h("div", { className: "eyebrow" }, copy.eyebrow), h("h2", null, copy.title)),
      h("div", { className: "choice-note" },
        copy.note.split("\n").map((line) => h("p", { key: line }, line)),
        h("span", null, copy.helper))),
    h("div", { className: "choice-grid" },
      card(A.moods + moods[indexes[0]].coverMobile, copy.chooseMood, copy.chooseMoodNote, "ready", localize(ready.title, language)),
      card(A.flowers + flower.image, copy.createOwn, copy.createOwnNote, "custom", localize(flower.name, language))));
}

function Interlude({ language }) {
  const copy = i18n[language].interlude;
  return h("section", { className: "section interlude" },
    h("div", { className: "poem" }, copy.lines.map((line, index) => {
      if (language === "en" && index === 3) {
        return h("span", { className: "poem-rest", key: line },
          h("span", { className: "poem-rest-part" }, "so a feeling has"),
          h("span", { className: "poem-rest-part" }, "somewhere to stay."));
      }
      return h("span", { key: line }, line);
    })),
    h("aside", { className: "interlude-aside" },
      h("img", { src: A.sprites + "naive-flower-purple.png", alt: "" }),
      h("p", null, copy.aside),
      h("span", { className: "mono" }, copy.mark)));
}

function animateSprite(sourceRect, targetRect, sprite, options = {}) {
  if (!sourceRect || !targetRect) return;
  const el = document.createElement("img");
  const mobileDrop = options.mobileDrop && window.matchMedia("(max-width: 900px)").matches;
  el.className = mobileDrop ? "fly-sprite drop-sprite" : "fly-sprite";
  el.src = A.sprites + `naive-flower-${sprite}.png`;
  el.style.left = `${sourceRect.left + sourceRect.width / 2 - 28}px`;
  el.style.top = `${sourceRect.top + sourceRect.height / 2 - 40}px`;
  const sourceCenterY = sourceRect.top + sourceRect.height / 2;
  const targetY = Math.min(window.innerHeight - 120, targetRect.top + targetRect.height * .28);
  el.style.setProperty("--tx", mobileDrop ? "0px" : `${targetRect.left + targetRect.width / 2 - sourceRect.left}px`);
  el.style.setProperty("--ty", mobileDrop ? `${Math.max(90, targetY - sourceCenterY)}px` : `${targetRect.top + targetRect.height / 2 - sourceRect.top}px`);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1250);
}

function MoodCatalog({ language, addReady, cartRef }) {
  const copy = i18n[language].catalog;
  const [selected, setSelected] = useState(moods[0].id);
  const [revealed, setRevealed] = useState(null);
  const mood = moods.find((m) => m.id === selected);
  const items = readyBouquets.filter((b) => b.mood === selected);
  function clickCard(item, event) {
    if (revealed !== item.id && matchMedia("(hover: none)").matches) {
      setRevealed(item.id);
      return;
    }
    addReady(item, event.currentTarget.getBoundingClientRect(), cartRef.current?.getBoundingClientRect());
  }
  return h("section", { className: "section catalog", id: "ready" },
    h("div", { className: "catalog-title" },
      h("div", null, h("div", { className: "eyebrow" }, copy.eyebrow), h("h2", null, copy.title)),
      h("p", null, copy.intro)),
    h("div", { className: "mood-tabs", role: "tablist", "aria-label": copy.tabsAria },
      moods.map((m) => h("button", {
        key: m.id,
        role: "tab",
        "aria-selected": selected === m.id,
        className: `mood-tab ${selected === m.id ? "active" : ""}`,
        onClick: () => { setSelected(m.id); setRevealed(null); },
      }, localize(m.label, language)))),
    h("div", { className: "mood-cover", key: mood.id },
      h("picture", null,
        h("source", { media: "(max-width: 700px)", srcSet: A.moods + mood.coverMobile }),
        h("img", { src: A.moods + mood.coverDesktop, alt: `${localize(mood.label, language)} floral mood` })),
      h("div", { className: "mood-caption" },
        h("h3", null, localize(mood.label, language)),
        h("p", null, localize(mood.description, language)))),
    h("div", { className: "bouquet-grid" },
      items.map((item) => {
        const title = localize(item.title, language);
        const description = localize(item.description, language);
        return h("article", {
          key: item.id,
          className: `bouquet-card ${revealed === item.id ? "revealed" : ""}`,
          tabIndex: 0,
          onClick: (e) => clickCard(item, e),
          onKeyDown: (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              clickCard(item, e);
            }
          },
          "aria-label": copy.cardLabel(title, item.price),
        },
          h("img", { src: A.bouquets + item.image, alt: title }),
          h("div", { className: "bouquet-overlay" },
            h("div", { className: "bouquet-copy" },
              h("h4", null, title),
              h("p", { className: "bouquet-description" }, description)),
            h("div", { className: "bouquet-meta" },
              h("span", null, copy.fromPrice(item.price)),
              h("button", {
                className: "bouquet-add",
                onClick: (e) => {
                  e.stopPropagation();
                  addReady(item, e.currentTarget.getBoundingClientRect(), cartRef.current?.getBoundingClientRect());
                },
                "aria-label": copy.addLabel(title),
              }, copy.addToBasket))));
      })));
}

function CustomBuilder({ language, addCustom, cartRef }) {
  const copy = i18n[language].builder;
  const [mode, setMode] = useState("color");
  const [filter, setFilter] = useState(colorOptions[0].id);
  const [selected, setSelected] = useState([]);
  const [layers, setLayers] = useState([]);
  const [shake, setShake] = useState(false);
  const [finalizing, setFinalizing] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const previewRef = useRef(null);
  const filters = mode === "color" ? colorOptions : typeOptions;
  const visible = flowerCards.filter((f) => mode === "color" ? f.color === filter : f.type === filter);
  const subtotal = selected.reduce((total, f) => total + f.price, 0);
  const valid = subtotal >= 100;
  const finalPrice = Math.max(100, subtotal);
  const previewStatus = confirmation ? copy.confirmed : valid ? copy.tapWhenComplete : selected.length ? `${copy.minimumCustom}: ${priceLabel(100)}` : copy.startsAt;
  function addFlower(flower, rect) {
    const i = selected.length;
    setSelected((x) => [...x, flower]);
    setLayers((x) => [...x, { ...flower, uid: `${flower.id}-${Date.now()}-${i}`, pos: getBouquetLayer(i, flower) }]);
    setConfirmation(false);
    animateSprite(rect, previewRef.current?.getBoundingClientRect(), flower.sprite, { mobileDrop: true });
  }
  function finalize() {
    if (!selected.length || !valid) {
      setShake(true);
      setTimeout(() => setShake(false), 550);
      return;
    }
    setFinalizing(true);
    const src = previewRef.current?.getBoundingClientRect();
    const target = cartRef.current?.getBoundingClientRect();
    layers.slice(-4).forEach((layer, i) => setTimeout(() => animateSprite(src, target, layer.sprite), i * 90));
    setTimeout(() => {
      addCustom({
        id: `custom-${Date.now()}`,
        name: { en: i18n.en.builder.customName, he: i18n.he.builder.customName },
        price: finalPrice,
        details: { en: i18n.en.builder.customDetails(selected.length), he: i18n.he.builder.customDetails(selected.length) },
        image: null,
      });
      setSelected([]);
      setLayers([]);
      setFinalizing(false);
      setConfirmation(true);
    }, 850);
  }
  function changeMode(next) {
    setMode(next);
    setFilter(next === "color" ? colorOptions[0].id : typeOptions[0].id);
  }
  return h("section", { className: "section builder", id: "custom" },
    h("div", { className: "builder-heading" },
      h("div", null, h("div", { className: "eyebrow" }, copy.eyebrow), h("h2", null, copy.title)),
      h("p", null, copy.intro)),
    h("div", { className: "builder-layout" },
      h("div", { className: "flower-browser" },
        h("div", { className: "builder-guide" },
          h("span", { className: "mono" }, copy.howItWorks),
          h("ol", null, copy.steps.map((step) => h("li", { key: step }, step)))),
        h("div", { className: "filter-head" },
          h("span", { className: "mono" }, copy.browseStudies),
          h("div", { className: "mode-toggle" },
            h("button", { className: mode === "color" ? "active" : "", onClick: () => changeMode("color"), "aria-pressed": mode === "color" }, copy.color),
            h("button", { className: mode === "type" ? "active" : "", onClick: () => changeMode("type"), "aria-pressed": mode === "type" }, copy.type))),
        h("div", { className: "filter-tabs", role: "tablist", "aria-label": copy.filtersAria },
          filters.map((option) => h("button", {
            key: option.id,
            role: "tab",
            "aria-selected": filter === option.id,
            className: filter === option.id ? "active" : "",
            onClick: () => setFilter(option.id),
          }, localize(option.label, language)))),
        h("div", { className: "flower-grid" },
          visible.map((flower) => {
            const name = localize(flower.name, language);
            return h("button", {
              key: flower.id,
              className: "flower-card",
              onClick: (e) => addFlower(flower, e.currentTarget.getBoundingClientRect()),
              "aria-label": copy.addFlower(name, flower.price),
            },
              h("img", { src: A.flowers + flower.image, alt: name }),
              h("span", { className: "flower-info" },
                h("strong", null, "+"),
                h("span", null, name, h("small", null, copy.stemAction(flower.price)))));
          }))),
      h("aside", { className: "preview-wrap" },
        h("div", { className: "preview-top" },
          h("div", { className: "preview-title-block" },
            h("span", { className: "mono" }, copy.yourGrowingMood),
            h("small", null, copy.gardenHelper)),
          h("span", { className: "mono" }, copy.stems(selected.length))),
        h("button", {
          ref: previewRef,
          className: `bouquet-preview ${valid ? "valid" : ""} ${shake ? "shake" : ""} ${finalizing ? "finalizing" : ""}`,
          onClick: finalize,
          "aria-label": valid ? copy.ariaReady : copy.ariaMinimum,
        },
          h("img", { className: "garden-dust", src: A.decor + "floral-dust-overlay-01.png", alt: "" }),
          !layers.length && h("span", { className: "preview-empty" }, copy.emptyPreview),
          layers.map((layer, index) => {
            return h("span", {
              key: layer.uid,
              className: "flower-layer",
              style: {
                "--x": `${layer.pos.x}%`,
                "--bottom": `${layer.pos.bottom}%`,
                "--rotate": `${layer.pos.rotation}deg`,
                "--scale": layer.pos.scale,
                "--z": layer.pos.zIndex,
                opacity: .82 + (index % 3) * .06,
              },
            }, h("img", { src: A.sprites + `naive-flower-${layer.sprite}.png`, alt: "" }));
          }),
          h("img", { className: "meadow-base", src: A.decor + "custom-meadow-base-01.png", alt: "" }),
          layers.map((layer) => h("span", {
            key: `${layer.uid}-plant`,
            className: "plant-point",
            style: {
              "--x": `${layer.pos.x}%`,
              "--bottom": `${layer.pos.bottom}%`,
            },
          }))),
        h("button", {
          className: `preview-hint ${valid ? "ready" : ""}`,
          type: "button",
          onClick: finalize,
          "aria-label": valid ? copy.ariaReady : copy.ariaMinimum,
        },
          h("span", { className: "hint-default" }, valid ? copy.tapWhenComplete : selected.length ? copy.addMore : copy.startsAt),
          valid && h("span", { className: "hint-action" }, copy.hintSend)),
        h("div", { className: "preview-summary" },
          h("div", { className: "preview-summary-head" },
            h("span", { className: "mono" }, selected.length ? copy.currentBouquet : copy.startFrom),
            selected.length > 0 && h("button", { className: "reset-link", onClick: () => { setSelected([]); setLayers([]); setConfirmation(false); } }, copy.clear)),
          h("dl", { className: "price-lines" },
            h("div", null, h("dt", null, copy.stemSubtotal), h("dd", null, priceLabel(subtotal))),
            h("div", { className: "minimum" }, h("dt", null, copy.minimumCustom), h("dd", null, priceLabel(100))),
            h("div", { className: "final" }, h("dt", null, copy.finalBouquet), h("dd", null, priceLabel(finalPrice)))),
          h("div", { className: "preview-status" }, previewStatus, selected.length > 0 && !valid && h("span", null, copy.addMore))))));
}

function CheckoutForm({ language, onPrepared, compact = false }) {
  const copy = i18n[language].form;
  const [done, setDone] = useState(false);
  function submit(e) {
    e.preventDefault();
    setDone(true);
    onPrepared?.();
  }
  return h("form", { className: compact ? "compact-checkout" : "order-form", onSubmit: submit },
    h("div", { className: "form-row" },
      h("div", { className: "field" }, h("label", null, copy.name), h("input", { required: true, name: "name", placeholder: copy.namePlaceholder })),
      h("div", { className: "field" }, h("label", null, copy.phone), h("input", { required: true, name: "phone", type: "tel", placeholder: copy.phonePlaceholder }))),
    h("div", { className: "form-row" },
      h("div", { className: "field" },
        h("label", null, copy.method),
        h("select", { name: "method", defaultValue: "delivery" },
          h("option", { value: "delivery" }, copy.delivery),
          h("option", { value: "pickup" }, copy.pickup))),
      h("div", { className: "field" }, h("label", null, copy.address), h("input", { name: "address", placeholder: copy.addressPlaceholder }))),
    h("div", { className: "field" }, h("label", null, copy.time), h("input", { name: "time", placeholder: copy.timePlaceholder })),
    h("div", { className: "field" }, h("label", null, copy.note), h("textarea", { name: "note", placeholder: copy.notePlaceholder })),
    h("button", { className: "pill form-submit", type: "submit" }, compact ? copy.compactSubmit : copy.submit),
    done && h("p", { className: "form-message", role: "status" }, copy.message));
}

function HandsBehind({ language }) {
  const copy = i18n[language].hands;
  const profiles = floristProfiles[language] || floristProfiles.en;
  const [active, setActive] = useState(0);
  const sliderRef = useRef(null);
  function scrollToProfile(index) {
    const next = (index + profiles.length) % profiles.length;
    setActive(next);
    sliderRef.current?.children[next]?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return undefined;
    const update = () => {
      const sliderBox = slider.getBoundingClientRect();
      const center = sliderBox.left + sliderBox.width / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(slider.children).forEach((child, index) => {
        const box = child.getBoundingClientRect();
        const childCenter = box.left + box.width / 2;
        const nextDistance = Math.abs(center - childCenter);
        if (nextDistance < distance) {
          distance = nextDistance;
          nearest = index;
        }
      });
      setActive(nearest);
    };
    update();
    slider.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      slider.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [profiles.length]);
  return h("section", { className: "section hands", id: "hands" },
    h("div", { className: "hands-copy" },
      h("div", { className: "eyebrow" }, copy.eyebrow),
      h("h2", null, copy.title),
      h("p", null, copy.subtitle),
      h("p", { className: "hands-explanation" }, copy.explanation)),
    h("div", { className: "florist-slider-shell" },
      h("div", { className: "florist-controls", "aria-hidden": "false" },
        h("button", { type: "button", className: "florist-arrow", onClick: () => scrollToProfile(active - 1), "aria-label": copy.previous }, "‹"),
        h("div", { className: "florist-dots", "aria-hidden": "true" },
          profiles.map((profile, index) => h("span", { key: profile.name, className: index === active ? "active" : "" }))),
        h("button", { type: "button", className: "florist-arrow", onClick: () => scrollToProfile(active + 1), "aria-label": copy.next }, "›")),
      h("div", { className: "florist-grid", ref: sliderRef },
        profiles.map((profile, index) => h("article", {
          key: profile.name,
          className: `florist-card tone-${profile.tone} card-${index + 1}`,
          tabIndex: 0,
        },
          h("div", { className: "florist-photo" },
            h("img", { src: floristImage(profile.image), alt: `${profile.name}, ${profile.role}` })),
          h("div", { className: "florist-card-copy" },
            h("h3", null, profile.name),
            h("p", { className: "florist-role" }, profile.role),
            h("p", { className: "florist-note" }, profile.note)))))));
}

function Delivery({ language }) {
  const copy = i18n[language];
  const [message, setMessage] = useState(false);
  return h("section", { className: "section delivery", id: "delivery" },
    h("div", { className: "delivery-copy" },
      h("div", { className: "eyebrow" }, copy.delivery.eyebrow),
      h("h2", null, copy.delivery.title),
      h("p", null, copy.delivery.text),
      h("div", { className: "delivery-map-card" },
        h("div", { className: "map-frame" },
          h("iframe", {
            title: copy.delivery.mapTitle,
            src: "https://www.google.com/maps?q=Tel%20Aviv%2C%20Ramat%20Gan%2C%20Israel&output=embed",
            loading: "lazy",
            referrerPolicy: "no-referrer-when-downgrade",
          })),
        h("div", { className: "map-copy" },
          h("strong", null, copy.delivery.mapTitle),
          h("span", { className: "desktop-map-line" }, copy.delivery.mapLine1),
          h("span", { className: "desktop-map-line" }, copy.delivery.mapLine2),
          h("span", { className: "mobile-map-line" }, copy.delivery.mobileMapLine1),
          h("span", { className: "mobile-map-line" }, copy.delivery.mobileMapLine2))),
      h("div", { className: "delivery-details" },
        h("span", null, copy.delivery.days[0], h("br"), copy.delivery.days[1]),
        h("span", null, copy.delivery.reply[0], h("br"), copy.delivery.reply[1]))),
    h(CheckoutForm, { language, onPrepared: () => { setMessage(true); setTimeout(() => setMessage(false), 3000); } }),
    message && h("div", { className: "toast", role: "status" }, copy.toast.orderPrepared));
}

function CartPanel({ language, items, removeItem, updateMoodNote, close, onPrepared }) {
  const copy = i18n[language];
  const total = items.reduce((t, i) => t + i.price, 0);
  return h(React.Fragment, null,
    h("div", { className: "cart-backdrop", onClick: close }),
    h("aside", { className: "cart-panel", role: "dialog", "aria-modal": "true", "aria-label": copy.cart.ariaPanel },
      h("div", { className: "cart-head" },
        h("div", { className: "brand-lockup" }, h("span", { className: "bm" }, "B/M"), h("h2", null, copy.cart.title)),
        h("button", { className: "icon-button", onClick: close, "aria-label": copy.cart.close }, "×")),
      !items.length ? h("div", { className: "cart-empty" },
        h("div", null,
          h("img", { src: A.cart + "cart-basket-decorative.png", alt: copy.cart.emptyAlt }),
          h("p", null, copy.cart.empty))) : h(React.Fragment, null,
        h("div", { className: "cart-items" },
          items.map((item, index) => {
            const name = localize(item.title || item.name, language);
            const details = localize(item.details || item.description, language) || copy.cart.readyBouquet;
            const placeholder = copy.cart.moodNotePlaceholders[index % copy.cart.moodNotePlaceholders.length];
            return h("div", { className: "cart-item", key: item.cartId },
              item.image ? h("img", { className: "cart-thumb", src: item.kind === "ready-bouquet" ? A.bouquets + item.image : A.flowers + item.image, alt: "" }) : h("img", { className: "cart-thumb", src: A.cart + "cart-basket-filled.png", alt: "" }),
              h("div", { className: "cart-item-main" },
                h("h3", null, name),
                h("p", null, details),
                h("p", null, priceLabel(item.price)),
                h("label", { className: "mood-note-field" },
                  h("span", null, copy.cart.moodNoteLabel),
                  h("input", {
                    value: item.moodNote || "",
                    onChange: (e) => updateMoodNote(item.cartId, e.target.value),
                    placeholder,
                    "aria-label": copy.cart.moodNoteAria(name),
                  }))),
              h("button", { className: "remove", onClick: () => removeItem(item.cartId), "aria-label": copy.cart.remove(name) }, "×"));
          })),
        h("div", { className: "cart-total" }, h("span", { className: "mono" }, copy.cart.total), h("strong", null, priceLabel(total))),
        h("p", { className: "cart-note" }, copy.cart.note),
        h(CheckoutForm, { language, compact: true, onPrepared }))));
}

function FloatingCart({ language, items, open, setOpen, bump, cartRef, removeItem, updateMoodNote, onPrepared, nearDelivery }) {
  const copy = i18n[language].cart;
  return h(React.Fragment, null,
    h("button", {
      ref: cartRef,
      className: `floating-cart ${items.length ? "has-items" : ""} ${bump ? "bump" : ""} ${nearDelivery ? "near-delivery" : ""}`,
      onClick: () => setOpen(true),
      "aria-label": copy.ariaOpen(items.length),
    },
      h("img", { src: A.cart + (items.length ? "cart-basket-filled.png" : "cart-basket-empty.png"), alt: "" }),
      h("span", { className: "basket-label" }, copy.label),
      items.length > 0 && h("span", { className: "cart-count" }, items.length)),
    open && h(CartPanel, { language, items, removeItem, updateMoodNote, close: () => setOpen(false), onPrepared }));
}

function Footer({ language }) {
  const copy = i18n[language].footer;
  const nav = i18n[language].nav;
  const actions = [
    ["#ready", nav.ready],
    ["#custom", nav.custom],
    ["#hands", nav.florists],
    ["#delivery", nav.delivery],
  ];
  return h("footer", { className: "footer" },
    h("div", { className: "footer-main" },
      h("div", { className: "footer-word" }, "Bloom", h("br"), "Memory"),
      h("nav", { className: "footer-actions", "aria-label": language === "he" ? "\u05e0\u05d9\u05d5\u05d5\u05d8 \u05e1\u05d9\u05d5\u05dd" : "Final navigation" },
        h("p", null, copy.restart),
        h("div", { className: "footer-action-grid" },
          actions.map(([href, label]) => h("a", { key: href, href }, label)))),
      h("span", { className: "bm" }, "B/M")),
    h("div", { className: "footer-bottom mono" },
      h("span", null, copy.tagline),
      h("span", null, copy.area)));
}

function App() {
  const [language, setLanguage] = useState("en");
  const [items, setItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [bump, setBump] = useState(false);
  const [toast, setToast] = useState("");
  const [deliveryInView, setDeliveryInView] = useState(false);
  const cartRef = useRef(null);

  useEffect(() => {
    document.documentElement.dir = i18n[language].dir;
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const delivery = document.getElementById("delivery");
    if (!delivery || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setDeliveryInView(entry.isIntersecting), { threshold: .12 });
    observer.observe(delivery);
    return () => observer.disconnect();
  }, []);

  function pulseCart(message) {
    setBump(true);
    setToast(message);
    setTimeout(() => setBump(false), 650);
    setTimeout(() => setToast(""), 2600);
  }

  function addReady(item, sourceRect, targetRect) {
    animateSprite(sourceRect, targetRect, item.mood === "bright-mood" ? "yellow" : item.mood === "wild-garden" ? "purple" : item.mood === "soft-romance" ? "pink" : "cream");
    setItems((x) => [...x, { ...item, moodNote: "", cartId: `${item.id}-${Date.now()}` }]);
    pulseCart(i18n[language].toast.readyAdded(localize(item.title, language)));
  }

  function addCustom(item) {
    setItems((x) => [...x, { ...item, moodNote: "", cartId: item.id }]);
    pulseCart(i18n[language].toast.customAdded);
  }

  function updateMoodNote(cartId, moodNote) {
    setItems((x) => x.map((item) => item.cartId === cartId ? { ...item, moodNote } : item));
  }

  function prepared() {
    pulseCart(i18n[language].toast.orderPrepared);
  }

  return h(React.Fragment, null,
    h(IntroDust),
    h(Hero, { language, setLanguage, cartCount: items.length, openCart: () => setCartOpen(true) }),
    h("main", null,
      h(About, { language }),
      h(MiniChoice, { language }),
      h(Interlude, { language }),
      h(MoodCatalog, { language, addReady, cartRef }),
      h(CustomBuilder, { language, addCustom, cartRef }),
      h(HandsBehind, { language }),
      h(Delivery, { language })),
    h(Footer, { language }),
    h(FloatingCart, {
      language,
      items,
      open: cartOpen,
      setOpen: setCartOpen,
      bump,
      cartRef,
      removeItem: (id) => setItems((x) => x.filter((i) => i.cartId !== id)),
      updateMoodNote,
      onPrepared: prepared,
      nearDelivery: deliveryInView,
    }),
    toast && h("div", { className: "toast", role: "status" }, toast));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
