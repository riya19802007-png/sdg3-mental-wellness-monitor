// "AI" layer: a small on-device natural-language + scoring model.
// It runs entirely in the browser; nothing is sent to a server.

export const QUESTIONS = [
  'Little interest or pleasure in doing things',
  'Feeling down, low or hopeless',
  'Feeling nervous, anxious or on edge',
  'Not being able to stop or control worrying',
  'Trouble sleeping or feeling very tired',
]

export const ANSWERS = ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']

export const MOODS = ['Very low', 'Low', 'Okay', 'Good', 'Great']

const POSITIVE = [
  'happy', 'good', 'great', 'calm', 'relaxed', 'hopeful', 'grateful', 'thankful', 'excited',
  'peaceful', 'proud', 'confident', 'energetic', 'better', 'fine', 'joy', 'love', 'cheerful',
  'motivated', 'rested', 'content', 'safe', 'supported', 'enjoy', 'enjoyed', 'smile',
]

const NEGATIVE = [
  'sad', 'bad', 'anxious', 'anxiety', 'worried', 'worry', 'stressed', 'stress', 'tired', 'exhausted',
  'lonely', 'alone', 'hopeless', 'angry', 'upset', 'afraid', 'scared', 'panic', 'depressed', 'empty',
  'overwhelmed', 'worthless', 'guilty', 'nervous', 'crying', 'cry', 'hate', 'burnout', 'numb',
  'frustrated', 'insomnia', 'sleepless', 'pressure', 'trapped', 'down',
]

const NEGATIONS = ['not', 'no', 'never', "don't", "isn't", "can't", 'cannot', "didn't", "wasn't", "aren't"]

export const NOTE_LANGUAGES = [
  { code: 'auto', label: 'Auto-detect' },
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'ar', label: 'Arabic' },
  { code: 'bn', label: 'Bengali' },
  { code: 'ta', label: 'Tamil' },
]

const LANGUAGE_LEXICONS = {
  en: {
    positive: POSITIVE,
    negative: NEGATIVE,
    negations: NEGATIONS,
    risk: ['kill myself', 'end my life', 'suicid', 'want to die', 'wanna die', 'self harm', 'self-harm', 'hurt myself', 'no reason to live', 'better off dead'],
  },
  hi: {
    positive: ['खुश', 'अच्छा', 'अच्छी', 'शांत', 'बेहतर', 'आशावान', 'आभारी', 'प्रसन्न', 'सुरक्षित', 'समर्थित'],
    negative: ['दुखी', 'उदास', 'चिंतित', 'परेशान', 'तनाव', 'थका', 'थकी', 'अकेला', 'अकेली', 'निराश', 'घबराया', 'डरा', 'खाली', 'बेकार'],
    negations: ['नहीं', 'मत', 'कभी'],
    risk: ['मरना चाहता', 'मरना चाहती', 'आत्महत्या', 'खुद को नुकसान', 'जीने का मन नहीं'],
  },
  es: {
    positive: ['feliz', 'bueno', 'buena', 'tranquilo', 'tranquila', 'relajado', 'relajada', 'esperanzado', 'agradecido', 'seguro', 'apoyado', 'alegre', 'motivado'],
    negative: ['triste', 'ansioso', 'ansiosa', 'preocupado', 'preocupada', 'estresado', 'estresada', 'cansado', 'cansada', 'solo', 'sola', 'desesperado', 'enojado', 'vacío', 'agobiado', 'culpable', 'nervioso'],
    negations: ['no', 'nunca', 'jamás'],
    risk: ['quiero morir', 'hacerme daño', 'suicid', 'no quiero vivir', 'acabar con mi vida'],
  },
  fr: {
    positive: ['heureux', 'heureuse', 'bien', 'calme', 'détendu', 'détendue', 'optimiste', 'reconnaissant', 'reconnaissante', 'serein', 'sereine', 'soutenu', 'soutenue', 'motivé', 'motivée'],
    negative: ['triste', 'anxieux', 'anxieuse', 'inquiet', 'inquiète', 'stressé', 'stressée', 'fatigué', 'fatiguée', 'seul', 'seule', 'désespéré', 'désespérée', 'vide', 'nerveux', 'nerveuse'],
    negations: ['pas', 'non', 'jamais', 'plus'],
    risk: ['veux mourir', 'me faire du mal', 'suicid', 'mettre fin à ma vie', 'envie de mourir'],
  },
  de: {
    positive: ['glücklich', 'gut', 'ruhig', 'entspannt', 'hoffnungsvoll', 'dankbar', 'friedlich', 'sicher', 'unterstützt', 'fröhlich', 'motiviert'],
    negative: ['traurig', 'ängstlich', 'besorgt', 'gestresst', 'müde', 'einsam', 'hoffnungslos', 'wütend', 'leer', 'überfordert', 'nervös', 'erschöpft'],
    negations: ['nicht', 'kein', 'keine', 'nie'],
    risk: ['ich will sterben', 'mich selbst verletzen', 'suizid', 'mein leben beenden', 'nicht mehr leben'],
  },
  pt: {
    positive: ['feliz', 'bom', 'boa', 'calmo', 'calma', 'relaxado', 'relaxada', 'esperançoso', 'grato', 'grata', 'seguro', 'apoiado', 'alegre', 'motivado'],
    negative: ['triste', 'ansioso', 'ansiosa', 'preocupado', 'preocupada', 'estressado', 'estressada', 'cansado', 'cansada', 'sozinho', 'sozinha', 'desesperado', 'vazio', 'sobrecarregado', 'nervoso'],
    negations: ['não', 'nunca'],
    risk: ['quero morrer', 'me machucar', 'suicíd', 'acabar com a minha vida', 'não quero viver'],
  },
  ar: {
    positive: ['سعيد', 'سعيدة', 'جيد', 'جيدة', 'هادئ', 'هادئة', 'ممتن', 'ممتنة', 'متفائل', 'آمن', 'مدعوم'],
    negative: ['حزين', 'حزينة', 'قلق', 'قلقة', 'متوتر', 'متوترة', 'متعب', 'متعبة', 'وحيد', 'وحيدة', 'يائس', 'غاضب', 'فارغ', 'مرهق'],
    negations: ['لا', 'ليس', 'لم', 'لن'],
    risk: ['أريد أن أموت', 'أريد الموت', 'إيذاء نفسي', 'انتحار', 'لا أريد أن أعيش'],
  },
  bn: {
    positive: ['খুশি', 'ভালো', 'শান্ত', 'আশাবাদী', 'কৃতজ্ঞ', 'নিরাপদ', 'আনন্দিত'],
    negative: ['দুঃখিত', 'মনখারাপ', 'উদ্বিগ্ন', 'চিন্তিত', 'চাপ', 'ক্লান্ত', 'একা', 'হতাশ', 'রাগ', 'শূন্য', 'ভীত'],
    negations: ['না', 'নেই', 'কখনো'],
    risk: ['মরে যেতে চাই', 'আত্মহত্যা', 'নিজেকে আঘাত', 'বাঁচতে চাই না'],
  },
  ta: {
    positive: ['மகிழ்ச்சி', 'சந்தோஷம்', 'நல்ல', 'அமைதி', 'நம்பிக்கை', 'நன்றியுடன்', 'பாதுகாப்பு'],
    negative: ['சோகம்', 'கவலை', 'பதட்டம்', 'மன அழுத்தம்', 'சோர்வு', 'தனிமை', 'நம்பிக்கையற்ற', 'கோபம்', 'வெறுமை', 'பயம்'],
    negations: ['இல்லை', 'மாட்டேன்', 'எப்போதும் இல்லை'],
    risk: ['இறக்க விரும்புகிறேன்', 'தற்கொலை', 'என்னை காயப்படுத்த', 'வாழ விருப்பமில்லை'],
  },
}

function tokenize(text) {
  return text.toLocaleLowerCase().match(/[\p{L}\p{M}'’]+/gu) || []
}

function findLanguage(tokens) {
  let bestCode = 'en'
  let bestHits = 0
  for (const [code, lexicon] of Object.entries(LANGUAGE_LEXICONS)) {
    const words = new Set([...lexicon.positive, ...lexicon.negative])
    const hits = tokens.reduce((count, token) => count + (words.has(token) ? 1 : 0), 0)
    if (hits > bestHits) {
      bestCode = code
      bestHits = hits
    }
  }
  return bestHits ? bestCode : null
}

export function analyzeText(text, language = 'auto') {
  const clean = (text || '').trim()
  if (!clean) return { hasSignal: false, score: 0, risk: false, positive: [], negative: [], language: null }

  const tokens = tokenize(clean)
  const detectedLanguage = language === 'auto' ? findLanguage(tokens) : language
  const lexicon = LANGUAGE_LEXICONS[detectedLanguage]
  if (!lexicon) {
    return { hasSignal: false, score: 0, risk: false, positive: [], negative: [], language: detectedLanguage }
  }
  const positive = []
  const negative = []

  tokens.forEach((word, i) => {
    const negated = lexicon.negations.includes(tokens[i - 1])
    if (lexicon.positive.includes(word)) (negated ? negative : positive).push(word)
    else if (lexicon.negative.includes(word)) (negated ? positive : negative).push(word)
  })

  const total = positive.length + negative.length
  const risk = lexicon.risk.some((phrase) => clean.toLocaleLowerCase().includes(phrase))
  return {
    hasSignal: total > 0,
    score: total ? (positive.length - negative.length) / total : 0, // -1 .. +1
    risk,
    positive,
    negative,
    language: detectedLanguage,
  }
}

export function assess({ mood, answers, text, language = 'auto' }) {
  const nlp = analyzeText(text, language)

  const moodPart = ((mood - 1) / 4) * 100
  const sum = answers.reduce((a, b) => a + b, 0)
  const questionPart = 100 - (sum / (QUESTIONS.length * 3)) * 100
  const textPart = ((nlp.score + 1) / 2) * 100

  const score = nlp.hasSignal
    ? moodPart * 0.3 + questionPart * 0.45 + textPart * 0.25
    : moodPart * 0.4 + questionPart * 0.6

  const rounded = Math.round(score)
  let level = rounded >= 70 ? 'well' : rounded >= 45 ? 'watch' : 'support'
  if (nlp.risk) level = 'support'

  return { score: rounded, level, risk: nlp.risk, nlp }
}

export const LEVELS = {
  well: {
    title: 'You seem to be doing well',
    text: 'Your answers point to a steady day. Keep up the habits that help you feel this way.',
    tips: ['Take a short walk outside', 'Keep a regular sleep time', 'Message someone you enjoy talking to'],
  },
  watch: {
    title: 'Worth keeping an eye on',
    text: 'Some signs of stress showed up today. Small, kind steps can help before it builds.',
    tips: [
      'Try 4-7-8 breathing for two minutes',
      'Take a screen break and drink some water',
      'Write down one thing that is worrying you, then one small step for it',
    ],
  },
  support: {
    title: 'Please consider reaching out',
    text: 'Today looks heavy. You do not have to handle this alone. Talking to someone you trust or a counsellor can help.',
    tips: [
      'Tell a friend or family member how you feel',
      'Contact a helpline from the Get support tab',
      'Book a visit with a doctor or counsellor',
    ],
  },
}
