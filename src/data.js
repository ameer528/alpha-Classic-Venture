// Swap any photo for your own: put it in public/images/ and use '/images/name.jpg'
const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=75`
export const img = {
  hero: u('1519225421980-715cb0215aed'), venue: u('1464366400600-7168b8af9bc3'),
  table: u('1511795409834-ef04bbd61622'), catering: u('1555244162-803834f70033'),
  cake: u('1578985545062-69928b1d9587'), finger: u('1541014741259-de529411b96a'),
  drinks: u('1513558161293-cdaf765ed2fd'), cocktail: u('1514362545857-3bc16c4c7d1b'),
  birthday: u('1530103862676-de8c9debad1d'), corporate: u('1540575467063-178a50c2df87'),
  wedding: u('1519741497674-611481863552'),
}
export const wa = (text = 'Hello Alpha Classic Venture, I would like to book an event.') =>
  `https://wa.me/2348033319387?text=${encodeURIComponent(text)}`
export const links = ['Home', 'About', 'Services', 'Gallery', 'Contact']
export const services = [
  ['Event Planning & Management', 'Concept, vendors, décor and the running order, handled from first call to last guest.', img.table],
  ['Indoor & Outdoor Catering', 'Generous, well-presented menus for halls, homes, gardens and open grounds.', img.catering],
  ['Cakes & Desserts', 'Celebration cakes and sweet tables made to suit your theme.', img.cake],
  ['Finger Foods', 'Fresh, savoury bites that keep your guests happy between moments.', img.finger],
  ['Party Drinks', 'Chilled refreshments, planned around your guest count.', img.drinks],
  ['Cocktails', 'Colourful mixes, with or without alcohol, served with flair.', img.cocktail],
]
export const gallery = [
  ['Wedding receptions', img.wedding], ['Birthday celebrations', img.birthday],
  ['Corporate events', img.corporate], ['Catering presentations', img.catering],
  ['Finger foods', img.finger], ['Cakes', img.cake], ['Drinks and cocktails', img.cocktail],
]
export const faqs = [
  ['What types of events do you handle?', 'Weddings, birthdays, naming ceremonies, anniversaries, corporate functions and other private celebrations.'],
  ['Do you offer outdoor catering?', 'Yes. We cater both indoor and outdoor events. Tell us the venue so we can plan the setup.'],
  ['Can I request a customised menu?', 'Yes. Share your preferences, dietary needs and guest count, and we will discuss a menu with you.'],
  ['How do I book your services?', 'Send the enquiry form on this page, message us on WhatsApp or call. We confirm availability and details with you.'],
  ['Do you provide drinks and cocktails?', 'Yes, we provide party drinks and cocktails, alone or alongside catering.'],
]
