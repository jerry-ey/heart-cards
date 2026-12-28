export const contactEmail = 'mm4success2@gmail.com'

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/be-your-best-friend', label: 'Be your best friend' },
  { to: '/articles', label: 'Articles to inspire' },
  { to: '/stories', label: 'Stories to inspire' },
  { to: '/products', label: 'Products' },
] as const

export const languages = [
  { code: 'en', label: 'Heart Cards', native: 'English' },
  { code: 'fr', label: 'Les Cartes du Cœur', native: 'Français' },
  { code: 'de', label: 'Die Herzkarten', native: 'Deutsch' },
  { code: 'it', label: 'Messaggi d’Amore', native: 'Italiano' },
  { code: 'es', label: 'Mensajes del Alma', native: 'Español' },
] as const

export const messages = [
  'Give yourself more time to enjoy the beauty in your life.',
  'You are exactly where you need to be.',
  'Small kindnesses change the whole day.',
  'Listen to your heart; it already knows.',
  'Today is a good day to begin again.',
  'Your presence is a gift to others.',
]

export const useCases = [
  { icon: '✨', title: 'Enhance your life', text: 'Display the card you pick on your bathroom mirror, computer monitor or car dashboard. Every time you see the message, even unconsciously, your mind becomes more positive.' },
  { icon: '💌', title: 'A message for a friend', text: 'Pick a Heart Card for another person, share the message and listen to the feedback. Add one to your personal mail — always appreciated.' },
  { icon: '🌟', title: 'Be a source of inspiration', text: 'Display the cards in an open container and invite those you care for to pick one at random. A great asset for any home or office.' },
  { icon: '🎉', title: 'A real mood-setter', text: 'Let everyone pick a card and share what it means to them — wonderful for weddings, parties, workshops and seminars.' },
]

export const giftIdeas = [
  'A “thank you” gift',
  'A gift for people in crisis or in recovery',
  'A gift of love and friendship',
  'Appreciating your customers',
  'Appreciating your employees',
]

export const products = [
  { id: 'en', name: 'The Heart Cards', language: 'English', tagline: 'Inspiring – Encouraging – Reassuring', detail: '101 messages · ISBN 0-9680513-0-8' },
  { id: 'fr', name: 'Les Cartes du Cœur', language: 'Français', tagline: 'Inspirantes – Encourageantes – Rassurantes', detail: '101 messages' },
  { id: 'de', name: 'Die Herzkarten', language: 'Deutsch', tagline: 'Inspirierend – Ermutigend – Beruhigend', detail: '101 Botschaften' },
  { id: 'it', name: 'Messaggi d’Amore', language: 'Italiano', tagline: 'Ispiranti – Incoraggianti – Rassicuranti', detail: '101 messaggi' },
  { id: 'es', name: 'Mensajes del Alma', language: 'Español', tagline: 'Inspiradores – Alentadores – Tranquilizadores', detail: '101 mensajes' },
]
