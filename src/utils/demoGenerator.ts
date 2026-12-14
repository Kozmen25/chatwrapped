import type { ChatMessage, LanguageCode } from '../types/chat';

interface DemoLocaleConfig {
  names: [string, string];
  samplesA: string[];
  samplesB: string[];
}

const DEMO_DATA: Record<LanguageCode, DemoLocaleConfig> = {
  en: {
    names: ['Maya', 'Alex'],
    samplesA: [
      'Good morning!! Ready for coffee? ☕️✨',
      'Wait I literally just dreamed about sushi 🍣😂',
      'Sorry I missed your call!! My phone was on silent 😭🙏',
      'Love you so much, drive safe ❤️🫶',
      'Are you still awake?? 2am thoughts hitting hard 🌙',
      'HAHAHA no way you actually sent that 💀😂',
      'Let’s book the flights for summer before prices jump ✈️🔥',
      'Okay hear me out... what if we order pizza tonight 🍕',
      'Miss you already babe ❤️',
      'Sorry my bad! On my way right now 🏃‍♀️💨',
    ],
    samplesB: [
      'Morning! Already brewing espresso ☕️',
      'Hahaha always thinking about food 😂🔥',
      'No worries at all! Call me when you’re free ❤️',
      'Love you more! Just got home safely 🫶',
      'Always awake for midnight talks 🌙✨',
      'I swear it wasn’t my fault lmao 💀',
      'Yes!! Sending you the hotel links right now ✈️',
      'You had me at pizza 🍕❤️',
      'Counting down until the weekend ✨',
      'Haha take your time, I’m grabbing snacks 🍿',
    ],
  },
  tr: {
    names: ['Zeynep', 'Kerem'],
    samplesA: [
      'Günaydınn!! Kahve içmeden ayılamadım ☕️✨',
      'Aşkım özür dilerim telefonum sessizde kalmış 😭🙏',
      'HAHAHA cidden bunu mu söyledin inanamıyorum 💀😂',
      'Seni çok seviyorum, eve geçince haber ver ❤️🫶',
      'Gece 2 olmuş hâlâ uyumadık 🌙✨',
      'Akşam sahilde yürüyüş + kahve yapalım mı? ☕️🌊',
      'Pardon ya yanlış anlamışım ahaha 😂',
      'Yaz tatili planını bu hafta kesinleştirelim ✈️🔥',
      'Çok özledim canım ❤️',
      'Yoldayım 5 dakikaya oradayım!! 🏃‍♀️💨',
    ],
    samplesB: [
      'Günaydın canım! Kahveler benden bugün ☕️❤️',
      'Sorun değil birtanem, müsait olunca ara 🫶',
      'Sjsjsj yemin ederim istemsiz oldu 😂💀',
      'Ben de seni çok seviyorum, yeni girdim eve ❤️',
      'Gece sohbetleri en iyisi zaten 🌙',
      'Harika fikir, 8 gibi buluşalım mı? 🌊✨',
      'Haha önemli değil, güldürdün beni 😂',
      'Uçak biletlerine baktım hemen atıyorum ✈️',
      'Hafta sonu gelsin artık ya ✨❤️',
      'Tamamdır acele etme bekliyorum 🍿',
    ],
  },
  es: {
    names: ['Sofía', 'Mateo'],
    samplesA: [
      '¡Buenos días!! ¿Listo para el café? ☕️✨',
      'Perdón no vi tu llamada, estaba en silencio 😭🙏',
      'JAJAJA no puede ser que hayas dicho eso 💀😂',
      'Te amo muchísimo, avísame cuando llegues ❤️🫶',
      '¿Sigues despierto a las 2am? 🌙✨',
      'Vamos por tacos esta noche por favor 🌮🔥',
      'Lo siento, ya salgo corriendo 🏃‍♀️💨',
      'Te extraño demasiado mi amor ❤️',
      'Planeemos el viaje de verano ya ✈️🌊',
      'Jajaja literalmente morí de risa 😂',
    ],
    samplesB: [
      '¡Buen día! Ya preparé café ☕️❤️',
      'No pasa nada mi amor, llámame luego 🫶',
      'Jajaja te juro que fue sin querer 😂💀',
      'Te amo más, acabo de llegar a casa ❤️',
      'Siempre despierto para hablar contigo 🌙',
      'Tacos siempre es la respuesta correcta 🌮🔥',
      'Tranqui, tómate tu tiempo ✨',
      'Contando las horas para verte ❤️',
      'Ya estoy mirando vuelos y hoteles ✈️',
      'Jajaja eres increíble 😂✨',
    ],
  },
  pt: {
    names: ['Camila', 'Lucas'],
    samplesA: [
      'Bom diaa!! Precisando de um café urgente ☕️✨',
      'Desculpa não ter atendido, tava no silencioso 😭🙏',
      'KKKKKK não acredito que você mandou isso 💀😂',
      'Eu te amo demais, avisa quando chegar ❤️🫶',
      'Ainda acordado às 2 da manhã? 🌙✨',
      'Bora pedir pizza hoje à noite? 🍕🔥',
      'Foi mal!! Tô saindo de casa agora 🏃‍♀️💨',
      'Que saudade de você mozão ❤️',
      'Vamos fechar nossa viagem de férias logo ✈️🌊',
      'Kkkkkk tô rindo muito disso 😂',
    ],
    samplesB: [
      'Bom dia amor! Café já tá pronto ☕️❤️',
      'Relaxa, sem problema! Me liga depois 🫶',
      'Kkkkk juro que não foi culpa minha 😂💀',
      'Te amo mais! Acabei de chegar em casa ❤️',
      'Madrugada é o melhor horário pra conversar 🌙',
      'Pizza é sempre a melhor ideia 🍕🔥',
      'Tranquilo, pode vir sem pressa ✨',
      'Contando os dias pro fim de semana ❤️',
      'Tô vendo as passagens agora mesmo ✈️',
      'Kkkkk você é demais 😂✨',
    ],
  },
  de: {
    names: ['Lena', 'Jonas'],
    samplesA: [
      'Guten Morgen!! Erstmal Kaffee ☕️✨',
      'Sorry, ich habe deinen Anruf verpasst 😭🙏',
      'HAHAHA das hast du nicht wirklich geschrieben 💀😂',
      'Ich liebe dich so sehr, fahr vorsichtig ❤️🫶',
      'Bist du um 2 Uhr noch wach? 🌙✨',
      'Wollen wir heute Abend Pizza bestellen? 🍕🔥',
      'Entschuldigung, bin gleich da! 🏃‍♀️💨',
      'Vermisse dich schon Schatz ❤️',
      'Lass uns den Sommerurlaub buchen ✈️🌊',
      'Hahaha ich kann nicht mehr 😂',
    ],
    samplesB: [
      'Morgen! Kaffee läuft schon ☕️❤️',
      'Alles gut Liebling, ruf einfach später an 🫶',
      'Haha ich schwöre es war aus Versehen 😂💀',
      'Ich liebe dich auch! Gerade angekommen ❤️',
      'Für Nachtgespräche immer wach 🌙',
      'Pizza klingt absolut perfekt 🍕🔥',
      'Kein Stress, lass dir Zeit ✨',
      'Freue mich riesig aufs Wochenende ❤️',
      'Schicke dir gleich die Flugoptionen ✈️',
      'Haha du bist die Beste 😂✨',
    ],
  },
  fr: {
    names: ['Chloé', 'Léo'],
    samplesA: [
      'Bonjour !! Besoin d’un café d’urgence ☕️✨',
      'Désolé j’ai raté ton appel, j’étais en silencieux 😭🙏',
      'MDRRR t’as vraiment osé dire ça 💀😂',
      'Je t’aime tellement, préviens-moi quand tu arrives ❤️🫶',
      'Tu dors toujours pas à 2h du mat ? 🌙✨',
      'On commande une pizza ce soir ? 🍕🔥',
      'Pardon je suis en route !! 🏃‍♀️💨',
      'Tu me manques déjà mon amour ❤️',
      'On réserve nos vacances d’été cette semaine ✈️🌊',
      'Haha je suis mort de rire 😂',
    ],
    samplesB: [
      'Coucou ! Le café est déjà prêt ☕️❤️',
      'Pas de souci mon cœur, rappelle-moi plus tard 🫶',
      'Mdr je te jure que c’était pas voulu 😂💀',
      'Je t’aime plus fort ! Bien rentré ❤️',
      'Toujours réveillé pour nos discussions nocturnes 🌙',
      'Pizza c’est toujours un grand oui 🍕🔥',
      'T’inquiète, prends ton temps ✨',
      'Trop hâte d’être au week-end ❤️',
      'Je regarde les billets d’avion là ✈️',
      'Haha t’es incroyable 😂✨',
    ],
  },
  ar: {
    names: ['سارة', 'عمر'],
    samplesA: [
      'صباح الخير!! جاهز للقهوة؟ ☕️✨',
      'آسفة ما شفت اتصالك كان صامت 😭🙏',
      'هههههه مستحيل تكون قلت كذا 💀😂',
      'أحبك كثير، طمني لما توصل ❤️🫶',
      'لسا صاحي الساعة ٢ الفجر؟ 🌙✨',
      'نطلب بيتزا اليوم بالليل؟ 🍕🔥',
      'معذرة أنا بالطريق الآن 🏃‍♀️💨',
      'وحشتني كثير حبيبي ❤️',
      'خلينا نحجز رحلة الصيف هالأسبوع ✈️🌊',
      'ههههه والله مت من الضحك 😂',
    ],
    samplesB: [
      'صباح النور! القهوة جاهزة ☕️❤️',
      'ولا يهمك حبيبتي، كلميني لما تفضي 🫶',
      'ههههه والله مو قصدي 😂💀',
      'وأنا أحبك أكثر! توني وصلت البيت ❤️',
      'دائماً صاحي لسوالف آخر الليل 🌙',
      'البيتزا دايماً أحلى فكرة 🍕🔥',
      'خذي راحتك لا تستعجلي ✨',
      'متحمس كثير للويكند ❤️',
      'جالس أشوف التذاكر والفنادق الحين ✈️',
      'ههههه رهيبة كالعادة 😂✨',
    ],
  },
};

// Seeded PRNG so demo stats look crisp, consistent, and realistic
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateDemoMessages(lang: LanguageCode): ChatMessage[] {
  const cfg = DEMO_DATA[lang] ?? DEMO_DATA.en;
  const rand = mulberry32(20261215);
  const messages: ChatMessage[] = [];

  // Simulate realistic full-year 2026 conversation (Jan 1 - Dec 14, 2026)
  const startMs = new Date(2026, 0, 1, 9, 0, 0).getTime();
  const totalDays = 348;

  for (let dayOffset = 0; dayOffset < totalDays; dayOffset++) {
    // 88% chance of chatting on any given day, with seasonal spikes in summer & Dec
    const dayDate = new Date(startMs + dayOffset * 86400000);
    const month = dayDate.getMonth();
    const skipThreshold = month === 6 || month === 11 ? 0.04 : 0.12;
    if (rand() < skipThreshold) continue;

    // Special peak day on July 18
    const isPeakDay = month === 6 && dayDate.getDate() === 18;
    const msgCount = isPeakDay ? 94 : Math.floor(4 + rand() * 16);

    let currentHour = rand() < 0.25 ? Math.floor(rand() * 3) : 9 + Math.floor(rand() * 14);
    let currentMinute = Math.floor(rand() * 60);

    for (let j = 0; j < msgCount; j++) {
      // Slightly more messages from person A (54% vs 46%) for fun imbalance
      const isA = rand() < 0.54;
      const sender = isA ? cfg.names[0] : cfg.names[1];
      const pool = isA ? cfg.samplesA : cfg.samplesB;
      const text = pool[Math.floor(rand() * pool.length)];

      // Advance time realistically (1-18 mins, occasionally 45 mins)
      const deltaMin = rand() < 0.72 ? 1 + Math.floor(rand() * 5) : 10 + Math.floor(rand() * 35);
      currentMinute += deltaMin;
      while (currentMinute >= 60) {
        currentMinute -= 60;
        currentHour = (currentHour + 1) % 24;
      }

      const d = new Date(
        dayDate.getFullYear(),
        dayDate.getMonth(),
        dayDate.getDate(),
        currentHour,
        currentMinute,
        Math.floor(rand() * 59)
      );

      messages.push({
        date: d,
        sender,
        text,
        isMedia: rand() < 0.06,
      });
    }
  }

  messages.sort((a, b) => a.date.getTime() - b.date.getTime());
  return messages;
}
