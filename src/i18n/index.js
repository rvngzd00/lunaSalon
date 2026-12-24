import lv from '../data/generated/lv.json' with { type: 'json' }
import en from '../data/generated/en.json' with { type: 'json' }
import ru from '../data/generated/ru.json' with { type: 'json' }

export const languages = ['lv', 'en', 'ru']
const copy = {
  'hero.kicker': [
    'Skaistumkopšanas studija · Rīga',
    'Beauty studio · Riga',
    'Студия красоты · Рига',
  ],
  'hero.subtitle': [
    'MEDER sejas kopšana, lāzerepilācija, vaksācija un masāža Rīgā.',
    'MEDER facial care, laser hair removal, waxing and massage in Riga.',
    'Уход за лицом MEDER, лазерная эпиляция, восковая депиляция и массаж в Риге.',
  ],
  'campaign.next': ['Nākamais attēls', 'Next image', 'Следующее изображение'],
  'campaign.prev': ['Iepriekšējais attēls', 'Previous image', 'Предыдущее изображение'],
  'campaign.notice': [
    'Privāta demonstrācija. Attēli veidoti ar MI un ir ilustratīvi.',
    'Private demo. AI-generated images are illustrative.',
    'Закрытая демонстрация. Изображения созданы ИИ для иллюстрации.',
  ],
  'a11y.body': [
    'Ilustratīvs ķermeņa attēls',
    'Illustrative body photograph',
    'Иллюстративное изображение тела',
  ],
  'body.detail': [
    'Pievienots pieprasījumam par lāzerepilācijas cenu un ilgumu.',
    'Added to your request for laser hair removal pricing and duration.',
    'Выбор добавлен в запрос о цене и длительности лазерной эпиляции.',
  ],
  'body.zoom': ['Tuvāk', 'Zoom', 'Приблизить'],
  'body.out': ['Kopskats', 'Overview', 'Общий вид'],
  'booking.choose': ['Izvēlieties…', 'Select a service…', 'Выберите услугу…'],
  'privacy.title': ['Demonstrācijas privātums', 'Demo privacy', 'Данные и приватность'],
  'service.laser.description': [
    'Iepazīstiet procedūru un izvēlieties zonas, ko pārrunāt konsultācijā.',
    'Explore the procedure and choose areas to discuss at your consultation.',
    'Узнайте о процедуре и выберите зоны для обсуждения на консультации.',
  ],
  'service.trigger-massage.description': [
    'Kuras zonas vēlaties pārrunāt pirms trigerpunktu masāžas?',
    'Which areas would you like to discuss before a trigger point massage?',
    'Какие зоны вы хотели бы обсудить перед триггерным массажем?',
  ],
  footMenu: ['Kājenes izvēlne', 'Footer links', 'Ссылки в подвале сайта'],
  'intro.smooth': [
    'Salīdziniet lāzerepilāciju un vaksāciju.',
    'Explore laser hair removal and waxing.',
    'Сравните лазерную эпиляцию и восковую депиляцию.',
  ],
  'intro.hydration': [
    'Iepazīstiet mitrinošu sejas kopšanu ar MEDER.',
    'Explore hydration as part of MEDER facial care.',
    'Узнайте об увлажняющем уходе MEDER.',
  ],
  'intro.sensitive': [
    'Pārrunājiet jutīgas ādas kopšanu ar speciālistu.',
    'Talk to a specialist about gentle care for sensitive skin.',
    'Обсудите со специалистом бережный уход за чувствительной кожей.',
  ],
  'intro.relax': [
    'Iepazīstiet divus masāžas veidus.',
    'Explore two approaches to massage.',
    'Познакомьтесь с двумя видами массажа.',
  ],
  serum: [
    'Ilustratīvs attēls. Iepakojums ir izdomāts.',
    'Illustration with fictional packaging.',
    'Иллюстрация с вымышленной упаковкой.',
  ],
  demo: ['Privāta demonstrācija', 'Private demo', 'Закрытая демонстрация'],
  portrait: ['Ilustratīvs portrets', 'Illustrative portrait', 'Иллюстративный портрет'],
  concept: ['Ilustrācija', 'Concept image', 'Иллюстрация'],
  ask: ['Konsultācija', 'Consultation', 'Консультация'],
  price: ['Cenas un ilgums', 'Prices and duration', 'Цены и длительность'],
  map: ['Atvērt karti', 'Open map', 'Открыть карту'],
  scroll: ['Ritiniet lejup', 'Scroll down', 'Прокрутите вниз'],
  learn: ['Procedūras', 'Treatments', 'Процедуры'],
  menu: ['Visi pakalpojumi', 'All services', 'Все услуги'],
  explore: ['Iepazīt', 'Explore', 'Подробнее'],
  layers: [
    'Izvēlieties daļu shēmā vai sarakstā.',
    'Select a structure in the diagram or list.',
    'Выберите элемент на схеме или в списке.',
  ],
  shaving: [
    'Skūšanās laikā matiņu nogriež pie ādas virsmas.',
    'Shaving cuts the hair at the skin’s surface.',
    'При бритье волос срезается у поверхности кожи.',
  ],
  priceRequest: [
    'Kāda ir pašreizējā cena un ilgums?',
    'What is the current price and duration?',
    'Подскажите, пожалуйста, актуальную цену и длительность.',
  ],
  preference: [
    'Zonas norāda jūsu vēlmes.',
    'Areas indicate your preferences only.',
    'Зоны отражают только ваши пожелания.',
  ],
  topics: ['Kopšanas virzieni', 'Care topics', 'Направления ухода'],
  fallback: [
    'Shēma nav pieejama. Izmantojiet sarakstu.',
    'Diagram unavailable. Use the list below.',
    'Схема недоступна. Используйте список.',
  ],
  guide: ['Procedūru ceļvedis', 'Treatment guide', 'Гид по процедурам'],
  step: ['Solis', 'Step', 'Шаг'],
  selection: ['Izvēle', 'Selection', 'Выбор'],
  'booking.demo': [
    'Privāta demonstrācija. Studijai nekas netiek nosūtīts.',
    'Private demo. Nothing is sent to the studio.',
    'Закрытая демонстрация. Запрос не отправляется в студию.',
  ],
  'face.eye': [
    'Par piemērotu acu zonas kopšanu jautājiet speciālistam.',
    'Ask your specialist about care for the delicate eye area.',
    'Обсудите со специалистом уход за кожей вокруг глаз.',
  ],
  'lab.note': [
    'Vienkāršota izglītojoša shēma.',
    'Simplified educational diagram.',
    'Упрощённая учебная схема.',
  ],
  'compare.note': [
    'Izglītojoša shēma. Tā neattēlo un neparedz procedūras rezultātus.',
    'Educational diagram. It does not show or predict a treatment result.',
    'Учебная схема. Она не показывает и не прогнозирует результат процедуры.',
  ],
}
export const dictionaries = { lv, en, ru }
for (const [key, values] of Object.entries(copy))
  languages.forEach((lang, i) => (dictionaries[lang][key] = values[i]))
export const translate = (locale) => (key) => dictionaries[locale]?.[key] ?? lv[key] ?? key
