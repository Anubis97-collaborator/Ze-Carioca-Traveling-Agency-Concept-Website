export type PackageCategory = 'all' | 'samba' | 'aerial' | 'rainforest' | 'bahia' | 'amazon';

export interface RioPackage {
  id: string;
  code: string;
  category: Exclude<PackageCategory, 'all'>;
  title: string;
  route: string;
  durationDays: number;
  priceUsd: number;
  priceBrl: number;
  summary: string;
  inclusions: string[];
  featured?: boolean;
  catchphrase?: string;
  transportMode?: string;
  image?: string;
  imageAlt?: string;
  imageFallback?: string;
  transportImage?: string;
  transportImageAlt?: string;
  transportImageFallback?: string;
}

export interface BirdSpecies {
  id: string;
  name: string;
  shortLabel: string;
  localName: string;
  sanctuary: string;
  bestHours: string;
  description: string;
  spottingTip: string;
  image: string;
  imageAlt: string;
}

export interface PackingItem {
  id: string;
  title: string;
  note: string;
  packed: boolean;
  isDefault?: boolean;
}

export interface TravelerTestimonial {
  id: string;
  name: string;
  role: string;
  origin: string;
  quote: string;
  tripTaken: string;
}

export const AGENCY_IMAGES = {
  heroCopacabana: 'https://i.ebayimg.com/images/g/xKcAAOSw3QlgA7vg/s-l400.jpg',
  aerialApproach: 'https://velvetescape.com/wp-content/uploads/2013/06/IMG_2683-1280x920.jpeg',
  tropicalBirds: 'https://thumbs.dreamstime.com/b/green-parrots-park-rio-de-janeiro-brazil-200647447.jpg',
  zeConcierge: 'https://i.redd.it/y8z4rw7xtwxg1.jpg',
  zeConciergeFallback: '/src/assets/images/ze_carioca_concierge_1796819444218.jpg',
} as const;

export const RIO_PACKAGES: RioPackage[] = [
  {
    id: 'samba-copacabana',
    code: 'RIO-01',
    category: 'samba',
    title: 'Copacabana & Lapa Samba Escape',
    route: 'Duckburg -> Rio (GIG)',
    durationDays: 5,
    priceUsd: 780,
    priceBrl: 4390,
    summary:
      'Golden-hour promenades along Copacabana, live choro acoustic sessions, and late-night Samba lessons hosted personally by Ze Carioca.',
    inclusions: [
      'Oceanfront boardwalk hotel near Posto 4',
      'Private Samba percussion & footwork evening in Lapa',
      'Sunrise coffee overlooking Sugarloaf Mountain',
    ],
    featured: true,
  },
  {
    id: 'guanabara-aerial',
    code: 'RIO-02',
    category: 'aerial',
    title: 'Guanabara Aerial & Sugarloaf Crest',
    route: 'LATAM Brasil Window Class -> GIG',
    durationDays: 4,
    priceUsd: 690,
    priceBrl: 3880,
    summary:
      'Step off the LATAM Brasil approach straight onto the cable car to Morro da Urca and Corcovado above Guanabara Bay.',
    inclusions: [
      'Guaranteed window seating on Rio coastal approach',
      'Priority Sugarloaf cable car ascent at dawn',
      'Guided Christ the Redeemer ridge walk',
    ],
  },
  {
    id: 'tijuca-squawkers',
    code: 'RIO-03',
    category: 'rainforest',
    title: 'Tijuca Canopy & Botanical Birdwatch',
    route: 'Duckburg -> Jardim Botanico -> Tijuca',
    durationDays: 6,
    priceUsd: 840,
    priceBrl: 4720,
    summary:
      'Explore Rio’s lush Atlantic rainforest trails with resident macaws, toucans, parakeets, and Ze’s favorite hidden waterfall terraces.',
    inclusions: [
      'Early-access Jardim Botanico palm avenue walk',
      'Tijuca National Park naturalist guide & binoculars',
      'Traditional Brazilian feijoada lunch in Santa Teresa',
    ],
  },
  {
    id: 'vila-xurupita-crew',
    code: 'XUR-06',
    category: 'samba',
    title: 'Vila Xurupita Block Party & Samba School',
    route: 'Copacabana -> Vila Xurupita -> Samba Court',
    durationDays: 4,
    priceUsd: 640,
    priceBrl: 3590,
    summary:
      'Spend four authentic neighborhood days in Ze Carioca’s own Vila Xurupita alongside lifelong friends Nestor (ledger chief & football keeper) and Pedrao (portage & surdo master).',
    inclusions: [
      'Private Unidos de Vila Xurupita samba percussion night led by Pedrao',
      'Pink-and-white Vila Xurupita F.C. matchday & cafezinho ledger walk with Nestor',
      'Hillside churrasquinho terrace supper with the full Vila Xurupita crew',
    ],
  },
  {
    id: 'bahia-rail-caballeros',
    code: 'BAH-04',
    category: 'bahia',
    title: 'Have You Ever Been to Bahia? 1944 Rail Expedition',
    route: 'Rio -> Coastal Railway -> Salvador da Bahia',
    durationDays: 5,
    priceUsd: 890,
    priceBrl: 5010,
    catchphrase: '"Have you ever been to Bahia?" — Jose Carioca (1944, The Three Caballeros)',
    transportMode: 'Vintage Passenger Rail Journey to Bahia',
    image: 'https://i.ytimg.com/vi/M4dOLdEHi1A/maxresdefault.jpg',
    imageAlt: 'Salvador da Bahia coastal skyline and colonial hills as remembered by Jose Carioca from 1944',
    imageFallback: '/src/assets/images/tour_bahia_train_1796885881929.jpg',
    transportImage: 'https://www.weatherfish.com/_Media/ttc_train-3.jpeg',
    transportImageAlt: 'Classic passenger train carriage used on the scenic route to Bahia',
    transportImageFallback: '/src/assets/images/tour_bahia_train_1796885881929.jpg',
    summary:
      'Step into Bahia just as Jose remembers it from 1944 in The Three Caballeros. Board a classic passenger train north from Rio to Salvador da Bahia—arriving amid pastel Pelourinho squares, All Saints Bay breezes, and lively samba-de-roda.',
    inclusions: [
      'Reserved panoramic railway carriage from Rio to Bahia with dining car',
      'Pelourinho 1944 heritage walk, Lacerda Elevator & All Saints Bay sunset',
      'Traditional Bahian acaraje street tasting & live percussion circle',
    ],
  },
  {
    id: 'primary-amazon-expedition',
    code: 'AMZ-05',
    category: 'amazon',
    title: 'Primary Amazon Rainforest & Rio Negro',
    route: 'Rio -> Manaus -> Untouched Amazon Basin',
    durationDays: 7,
    priceUsd: 1240,
    priceBrl: 6980,
    catchphrase: 'Into Brazil’s untouched primary canopy — ancient trees & mirrored rivers',
    transportMode: 'Regional Charter to Manaus + Amazon River Cruise Boat',
    image: 'https://www.adventuresofdiscovery.com/explorations/peru-tours/amazon-river-cruises/amazon-cruise/Rio-Amazonas-cruise_files/braga-sobrinho.jpg',
    imageAlt: 'Expedition riverboat navigating Brazil’s pristine primary Amazon rainforest waterways',
    imageFallback: '/src/assets/images/tour_amazon_rainforest_1796885880394.jpg',
    summary:
      'Leave the city rhythm behind for Brazil’s pristine primary Amazon rainforest. Cruise aboard a classic wooden expedition vessel past giant Victoria amazonica lilies, towering kapok canopies, and untouched Rio Negro tributaries.',
    inclusions: [
      '6 nights aboard river expedition & primary rainforest eco-lodge',
      'Sunrise canoe tour through flooded igapo forest & giant water lilies',
      'Meeting of the Waters cruise & guided nocturnal wildlife listening',
    ],
  },
];

export const BIRD_SPECIES: BirdSpecies[] = [
  {
    id: 'macaws',
    name: 'Scarlet & Blue-and-Gold Macaws',
    shortLabel: 'Macaws',
    localName: 'Arara-caninde & Arara-vermelha',
    sanctuary: 'Parque Lage & Tijuca Edge',
    bestHours: '06:30 - 09:00',
    description:
      'Unmistakable bursts of crimson, cobalt, and gold gliding between royal palms just minutes from Copacabana’s mosaic sidewalks.',
    spottingTip: 'Listen for resonant morning calls near fruiting almond trees along the lower forest edge.',
    image: '/src/assets/images/bird_macaws_rio_1796885880386.jpg',
    imageAlt: 'Scarlet macaws and blue-and-gold macaw perched on a mossy branch in Tijuca National Park, Rio',
  },
  {
    id: 'toucans',
    name: 'Toco Toucans',
    shortLabel: 'Toco Toucans',
    localName: 'Tucano-toco',
    sanctuary: 'Jardim Botanico & Vista Chinesa',
    bestHours: '07:00 - 10:30',
    description:
      'Bold orange bills and calm curiosity along high bromeliad branches overlooking the sparkling curve of Rodrigo de Freitas Lagoon.',
    spottingTip: 'Bring lightweight binoculars for clear views across the canopy terraces by Vista Chinesa.',
    image: '/src/assets/images/bird_toco_toucan_rio_1796885879630.jpg',
    imageAlt: 'Toco toucan with vivid orange bill perched among tropical bromeliads in Rio Jardim Botanico',
  },
  {
    id: 'ze-parakeets',
    name: 'Rio Green Parakeets & Ze',
    shortLabel: 'Rio Parakeets',
    localName: 'Periquitos & Jose Carioca',
    sanctuary: 'Urca Promenade & Santa Teresa',
    bestHours: 'All Day',
    description:
      'Friendly neighborhood squawkers all year round—social, rhythmic, and always dressed in bright emerald plumage above Guanabara Bay.',
    spottingTip: 'Follow the sound of acoustic cavaquinho music and look for a sharp cream straw boater hat.',
    image: '/src/assets/images/bird_rio_parakeets_1796885880808.jpg',
    imageAlt: 'Flock of bright green Rio parakeets perched along sunlit palm branches overlooking Guanabara Bay',
  },
  {
    id: 'atlantic-parrots',
    name: 'Atlantic Rainforest Parrots',
    shortLabel: 'Park Parrots',
    localName: 'Papagaio-verdadeiro',
    sanctuary: 'Quinta da Boa Vista & Tijuca',
    bestHours: '15:30 - 17:30',
    description:
      'Loud, cheerful emerald flocks gathering in Rio’s historic botanical parks every afternoon—distant cousins to Ze himself.',
    spottingTip: 'Look toward tall fig trees near the park lagoons right before golden hour.',
    image: AGENCY_IMAGES.tropicalBirds,
    imageAlt: 'Friendly neighborhood green parrots perched in a Rio de Janeiro park',
  },
];

export const DEFAULT_PACKING_ITEMS: PackingItem[] = [
  {
    id: 'pack-cash',
    title: 'Plenty of cash',
    note: "Uncle Scrooge's dime is not accepted here!",
    packed: false,
    isDefault: true,
  },
  {
    id: 'pack-hat',
    title: 'Sunglasses and a stylish straw hat',
    note: 'To match yours truly on the Copacabana boardwalk',
    packed: false,
    isDefault: true,
  },
  {
    id: 'pack-shoes',
    title: 'Dancing shoes ready for non-stop Samba',
    note: 'Essential for Lapa pavilions and sunset percussion circles',
    packed: false,
    isDefault: true,
  },
  {
    id: 'pack-stress',
    title: 'Zero stress',
    note: 'Leave the "planning" to Ze Carioca!',
    packed: true,
    isDefault: true,
  },
];

export const TESTIMONIALS: TravelerTestimonial[] = [
  {
    id: 'donald',
    name: 'Donald Duck',
    role: 'Frequent Flyer',
    origin: 'Duckburg',
    quote:
      'Arrived stressed from counting coins with Uncle Scrooge; left knowing four Samba steps and refusing to board the Monday flight back.',
    tripTaken: '5-Day Copacabana & Lapa Samba Escape',
  },
  {
    id: 'panchito',
    name: 'Panchito Pistoles',
    role: 'Charter Tour Leader',
    origin: 'Mexico City',
    quote:
      'Every transfer from the LATAM Brasil terminal to the Tijuca canopy trails ran like clockwork—with live music waiting at dinner.',
    tripTaken: '6-Day Tijuca Canopy & Botanical Birdwatch',
  },
  {
    id: 'nestor-pedrao',
    name: 'Nestor & Pedrao',
    role: 'Vila Xurupita Operations Crew',
    origin: 'Vila Xurupita, Rio de Janeiro',
    quote:
      'Someone has to keep Ze’s café receipts balanced while carrying Donald’s steamer trunks up the hillside—and still make rehearsal for Unidos de Vila Xurupita on time.',
    tripTaken: 'Vila Xurupita Neighborhood Dispatch',
  },
];

export interface ZeProfileTab {
  id: 'origin' | 'style' | 'lifestyle' | 'family' | 'xurupita';
  label: string;
  heading: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
}

export type RioTourGuideId = 'ze' | 'nestor' | 'pedrao' | 'full-crew';

export interface TourGuideOption {
  id: RioTourGuideId;
  label: string;
  shortLabel: string;
  roleTitle: string;
  specialty: string;
  timelineNote: string;
  portrait?: string;
}

export const VILA_XURUPITA_BANNER = {
  image: '/src/assets/images/vila_xurupita_hillside_1797740976554.jpg',
  alt: 'Vintage 1940s painted panorama of Vila Xurupita hillside neighborhood in Rio de Janeiro with a pink-and-white football pitch, lantern-lit samba courtyard, and Sugarloaf Mountain overlooking Guanabara Bay',
  caption: 'Vila Xurupita · Hillside steps, pink-and-white football pitch & Unidos de Vila Xurupita courtyard',
} as const;

export const TOUR_GUIDE_OPTIONS: TourGuideOption[] = [
  {
    id: 'ze',
    label: 'Ze Carioca',
    shortLabel: 'Ze Carioca',
    roleTitle: 'Founder & Samba Concierge',
    specialty: 'Copacabana promenade, Lapa arches & classic cafezinho charm',
    timelineNote: 'Hosted personally by Ze Carioca with straw boater & umbrella-cane.',
    portrait: '/assets/aistudio/image_c42046c3.png',
  },
  {
    id: 'nestor',
    label: 'Nestor',
    shortLabel: 'Nestor',
    roleTitle: 'Ledger Chief & Matchday Guide',
    specialty: 'Balanced receipts, rail schedules & Vila Xurupita F.C. field tours',
    timelineNote: 'Guided by Nestor — all tickets double-checked plus Vila Xurupita F.C. sideline pass.',
    portrait: '/assets/aistudio/image_ddc9884e.png',
  },
  {
    id: 'pedrao',
    label: 'Pedrao',
    shortLabel: 'Pedrao',
    roleTitle: 'Portage & Samba School Lead',
    specialty: 'Heavy Duckburg luggage handling & Unidos de Vila Xurupita surdo rehearsals',
    timelineNote: 'Guided by Pedrao — steamer trunk portage included & front-row samba courtyard seat.',
    portrait: '/assets/aistudio/image_510e3c97.png',
  },
  {
    id: 'full-crew',
    label: 'Full Xurupita Trio',
    shortLabel: 'Ze, Nestor & Pedrao',
    roleTitle: 'Complete Rio Operations Crew',
    specialty: 'Ze charms, Nestor keeps ledgers exact & Pedrao carries trunks to the samba drum',
    timelineNote: 'Escorted by the full trio: Ze Carioca, Nestor & Pedrao from Galeao to Vila Xurupita.',
    portrait: '/src/assets/images/vila_xurupita_hillside_1797740976554.jpg',
  },
];

export interface XurupitaGuidedStop {
  time: string;
  stopName: string;
  description: string;
  tip: string;
}

export interface XurupitaDialoguePrompt {
  id: string;
  question: string;
  answer: string;
}

export interface XurupitaCrewMember {
  id: 'nestor' | 'pedrao';
  name: string;
  speciesRole: string;
  agencyTitle: string;
  neighborhoodPost: string;
  specialty: string;
  bio: string;
  quote: string;
  partyRateLabel: string;
  portrait: string;
  portraitAlt: string;
  guidedStops: XurupitaGuidedStop[];
  dialoguePrompts: XurupitaDialoguePrompt[];
}

export const VILA_XURUPITA_CREW: XurupitaCrewMember[] = [
  {
    id: 'nestor',
    name: 'Nestor',
    speciesRole: 'Vulture · Ze’s Best Friend',
    agencyTitle: 'Ledger Keeper & Booking Logistics Director',
    neighborhoodPost: 'President & Goalkeeper · Vila Xurupita F.C. (Pink & White)',
    specialty: 'Balances Ze’s cafe tabs, issues boarding passes & defends the goal',
    bio: 'In classic Brazilian Ze Carioca comics, level-headed Nestor is Jose’s lifelong confidant from Vila Xurupita. While Ze improvises charm on the Copacabana boardwalk, Nestor quietly tracks flight manifests, keeps Duckburg tabs straight, and tends goal for the neighborhood’s beloved pink-and-white football club.',
    quote:
      '"Ze promises zero stress—which mostly means I double-check the train tickets before we head to the Unidos de Vila Xurupita rehearsal!"',
    partyRateLabel: '-12% Neighbor Courtesy · Bird Tariffs Waived',
    portrait: '/assets/aistudio/image_ddc9884e.png',
    portraitAlt:
      'Classic Brazilian comic illustration of Nestor, a smiling black vulture in a yellow-and-green brimmed hat, red striped sweater, blue pants, and white gloves',
    guidedStops: [
      {
        time: '09:00',
        stopName: 'Vila Xurupita Corner Café Ledger Desk',
        description:
          'Start with hot cafezinho while Nestor reconciles boarding passes, stamps your passport ledger, and quietly hides Ze’s old unpaid coffee slips.',
        tip: 'Bring small bills—Nestor refuses to accept Uncle Scrooge’s lucky dime as valid tender.',
      },
      {
        time: '13:30',
        stopName: 'Estadio Vila Xurupita F.C. (Pink & White Pitch)',
        description:
          'Walk onto the beloved neighborhood clay pitch where Nestor doubles as club president and starting goalkeeper.',
        tip: 'Sit in the shaded timber bleachers for prime views of Guanabara Bay behind the crossbar.',
      },
      {
        time: '17:00',
        stopName: 'Cobblestone Rail Overlook & Dispatch Gate',
        description:
          'Check evening samba rehearsal times and pickup transfers down to Copacabana Palace or Lapa Arches without missing a single tram.',
        tip: 'Nestor guarantees punctual departures—even if Ze tries to linger for one more chorus.',
      },
    ],
    dialoguePrompts: [
      {
        id: 'nestor-tabs',
        question: 'How do you keep Ze’s agency finances honest?',
        answer:
          '"With two notebooks, a sharp pencil, and locking the petty cash tin whenever Donald promises to pay next Tuesday. Every guest receipt prints exact to the centavo!"',
      },
      {
        id: 'nestor-fc',
        question: 'Can Duckburg guests join Vila Xurupita F.C.?',
        answer:
          '"Any traveler can warm up on the pink-and-white squad—as long as Donald promises not to argue with the referee and Scrooge buys his own boots."',
      },
      {
        id: 'nestor-discount',
        question: 'Why do I get a -12% neighbor rate?',
        answer:
          '"When you bring neighbors from Vila Xurupita into your booking party, Ze waives every bird tariff automatically. Family and hillside friends always ride fair."',
      },
    ],
  },
  {
    id: 'pedrao',
    name: 'Pedrao',
    speciesRole: 'Bulky Dog · Faithful Hillside Neighbor',
    agencyTitle: 'Head of Heavy Portage, Transfers & Samba Percussion',
    neighborhoodPost: 'Surdo Anchor · Unidos de Vila Xurupita Samba School',
    specialty: 'Hoists Scrooge-sized steamer trunks & leads hillside block parties',
    bio: 'Big-hearted, broad-shouldered Pedrao is the muscle and warmth of Vila Xurupita. Always ready to jump into Ze’s newest venture—from carrying steamer trunks off LATAM Brasil flights to anchoring the deep surdo bass beat at Unidos de Vila Xurupita—Pedrao ensures every guest feels like family.',
    quote:
      '"Hand me those Duckburg suitcases, amigo—two steps up the hill and the churrasquinho and surdo drums are waiting!"',
    partyRateLabel: '-12% Crew Rate · Heavy Portage Included',
    portrait: '/assets/aistudio/image_510e3c97.png',
    portraitAlt:
      'Classic Brazilian comic illustration of Pedrao, a friendly sturdy brown character wearing a black-and-white striped shirt, blue pants, and red shoes while reaching into a tan satchel',
    guidedStops: [
      {
        time: '10:30',
        stopName: 'Galeao Luggage Hand-Off & Hillside Steps',
        description:
          'Pedrao scoops up every steamer trunk—even Uncle Scrooge’s brass-bound crates—so guests climb the pastel staircase hands-free.',
        tip: 'Wear comfortable walking sandals; Pedrao points out every sea-breeze photo ledge along the way.',
      },
      {
        time: '16:00',
        stopName: 'Unidos de Vila Xurupita Samba Courtyard',
        description:
          'Step beneath glowing string lanterns for a hands-on surdo bass drum lesson anchored by Pedrao and neighborhood cavaquinho players.',
        tip: 'Keep the steady heartbeat on beat two—Pedrao will cheer you straight into the parade line.',
      },
      {
        time: '19:30',
        stopName: 'Rooftop Churrasquinho & Bay Sunset',
        description:
          'Finish the evening sharing grilled skewers, chilled guaraná, and classic stories of Pedrao’s comic-book superhero escapades overlooking Sugarloaf.',
        tip: 'Save room for toasted farofa—Pedrao insists nobody leaves Vila Xurupita hungry.',
      },
    ],
    dialoguePrompts: [
      {
        id: 'pedrao-bags',
        question: 'Can you carry all of Uncle Scrooge’s trunks?',
        answer:
          '"Ha! Four steamer trunks, two hatboxes, and a wooden tuba? That is my morning warm-up before climbing Vila Xurupita’s stairs!"',
      },
      {
        id: 'pedrao-samba',
        question: 'What drum should beginners try first?',
        answer:
          '"Start on the big surdo with me! One soft beat, one proud beat—boom-CHING, boom-CHING. Five minutes later you will dance like Ze himself."',
      },
      {
        id: 'pedrao-hero',
        question: 'Is it true you once became a neighborhood superhero?',
        answer:
          '"Only when someone forgets to invite Vila Xurupita to the weekend block party! Otherwise, keeping guests smiling is superpower enough."',
      },
    ],
  },
];

export const ZE_CARIOCA_BIO = {
  fullName: 'Jose "Ze" Carioca',
  bornDate: 'August 24, 1942',
  birthplace: 'Rio de Janeiro, Brazil',
  familyTreeImage:
    'https://3.bp.blogspot.com/_ip2NCacCsrU/TSsRhfGknuI/AAAAAAAAD2M/SHD7xRdTcAk/s1600/%25C3%25A1rvore.JPG',
  familyTreeAlt: 'Jose Ze Carioca illustrated family tree showing his Rio parrot relatives and lineage',
  creatorNote:
    'Sketched by Walt Disney and his studio artists during their 1941 goodwill journey to Rio de Janeiro, debuting on screen August 24, 1942.',
  motto:
    'Never rush a coastal sunset, never refuse a Samba step, and always treat Duckburg visitors like lifelong Rio neighbors.',
  vitalStats: [
    { label: 'Full Name', value: 'Jose "Ze" Carioca' },
    { label: 'Date of Birth', value: 'August 24, 1942' },
    { label: 'Hometown', value: 'Rio de Janeiro, Brazil' },
    { label: 'First Inspired', value: 'Walt Disney Brazil Tour (1941)' },
    { label: 'Languages', value: 'Portuguese, English, Fluent Samba' },
  ],
  tabs: [
    {
      id: 'origin',
      label: 'Walt Disney Origin',
      heading: 'Sketched on the road to Rio de Janeiro',
      paragraphs: [
        'In 1941, Walt Disney and his team of illustrators—known as El Grupo—traveled across South America and fell in love with the warmth, humor, and musical cadence of Rio de Janeiro. Inspired by local Brazilian folklore and Rio’s streetwise café culture, Disney sketched an unmistakable green parrot with effortless poise.',
        'Born on August 24, 1942 in Rio de Janeiro, Brazil, Jose "Ze" Carioca stepped onto the screen in Saludos Amigos wearing a crisp straw boater and swinging his black umbrella-cane—instantly becoming Brazil’s most debonair ambassador to Duckburg.',
      ],
      details: [
        { label: 'Screen Debut', value: 'August 24, 1942 (Saludos Amigos)' },
        { label: 'Inspiration', value: 'Walt Disney’s 1941 Rio de Janeiro visit' },
        { label: 'Role in Rio', value: 'Founder & Chief Samba Concierge' },
      ],
    },
    {
      id: 'style',
      label: 'Dapper Wardrobe',
      heading: 'Tailored Copacabana elegance, feather to cane',
      paragraphs: [
        'Whether greeting flights from Duckburg at dawn or stepping into a Lapa jazz club at midnight, Ze Carioca never compromises on presentation. His look channels classic 1940s bohemian Rio—lightweight tropical tailoring suited for coastal heat.',
        'Every accessory serves double duty: the cream straw boater keeps off the Copacabana sun, while his signature black umbrella doubles as a rhythmic percussion baton whenever a cavaquinho strikes up nearby.',
      ],
      details: [
        { label: 'Headwear', value: 'Cream straw boater with striped ribbon' },
        { label: 'Tailoring', value: 'Navy double-breasted jacket & black bow tie' },
        { label: 'Trademark Prop', value: 'Polished black umbrella-cane' },
      ],
    },
    {
      id: 'lifestyle',
      label: 'Carioca Lifestyle',
      heading: 'Samba rhythms, cafe tables, and warm hospitality',
      paragraphs: [
        'A true Carioca knows that Rio de Janeiro is best experienced slowly—over strong cafezinho at Avenida Atlantica, wandering the cobblestone bends of Santa Teresa, and trading stories with Donald Duck and Panchito Pistoles.',
        'Through Ze Carioca Traveling Agency, he brings that same carefree spirit to every visitor: zero logistical stress, insider seats near the bandstand, and local prices that even Uncle Scrooge would respect (though his dime still stays in Duckburg).',
      ],
      details: [
        { label: 'Favorite Rhythm', value: 'Samba-cancao & acoustic choro' },
        { label: 'Usual Haunts', value: 'Copacabana, Lapa Arches & Urca' },
        { label: 'Hosting Style', value: 'Zero stress, maximum hospitality' },
      ],
    },
    {
      id: 'family',
      label: 'Family Lineage',
      heading: 'The Carioca clan across Rio & Brazilian comics',
      paragraphs: [
        'Beyond his Silver Screen adventures with Donald Duck and Panchito, Jose "Ze" Carioca comes from a lively extended parrot family immortalized across classic Brazilian comic chronicles—from his twin nephews Zico and Zeca to cousins and neighborhood elders across Vila Xurupita.',
        'Browse the illustrated Carioca Family Tree below to see every feathered relative who helps keep Rio’s longest-running Samba tradition alive.',
      ],
      details: [
        { label: 'Twin Nephews', value: 'Zico & Zeca Carioca' },
        { label: 'Home District', value: 'Vila Xurupita · Rio de Janeiro' },
        { label: 'Clan Heritage', value: 'Generations of Rio Samba hosts' },
      ],
    },
    {
      id: 'xurupita',
      label: 'Vila Xurupita Crew',
      heading: 'Lifelong neighbors Nestor & Pedrao run the Rio desk',
      paragraphs: [
        'Created by Ivan Saidenberg and Renato Canini in the classic Brazilian comic runs, the hillside neighborhood of Vila Xurupita is where Ze Carioca’s real-world charm lives—shared daily with his two closest friends, Nestor and Pedrao.',
        'Sensible Nestor (president and goalkeeper of pink-and-white Vila Xurupita F.C.) keeps the agency’s boarding ledgers balanced, while big-hearted Pedrao handles portage, harbor pickups, and the booming surdo drum at Unidos de Vila Xurupita.',
      ],
      details: [
        { label: 'Logistics Chief', value: 'Nestor (Best Friend & F.C. Keeper)' },
        { label: 'Portage & Samba', value: 'Pedrao (Unidos de Vila Xurupita)' },
        { label: 'Club Colors', value: 'Vila Xurupita F.C. · Pink & White' },
      ],
    },
  ] as ZeProfileTab[],
} as const;

export interface WardrobeHotspot {
  id: string;
  number: number;
  label: string;
  category: string;
  xPercent: number;
  yPercent: number;
  description: string;
  packingTip: string;
}

export const ZE_WARDROBE_REFERENCE = {
  image:
    'https://static.wikia.nocookie.net/disney/images/0/00/Jos%C3%A9_Carioca.png/revision/latest/thumbnail/width/360/height/360?cb=20220403025835',
  fallbackSrc: '/src/assets/images/ze_wardrobe_reference_1796889160266.jpg',
  alt: 'Full-body character reference of Jose Ze Carioca wearing his straw boater hat, bow tie, navy blazer, holding a cigar and black umbrella-cane',
} as const;

export const ZE_WARDROBE_HOTSPOTS: WardrobeHotspot[] = [
  {
    id: 'hat',
    number: 1,
    label: 'Cream Straw Boater Hat',
    category: 'Headwear',
    xPercent: 49,
    yPercent: 11,
    description:
      'Hand-woven lightweight palha straw with a striped navy-and-crimson ribbon—built for Rio’s midday Copacabana glare while always tilted at a jaunty angle.',
    packingTip: 'Pick up an authentic boater along Rua do Ouvidor before hitting the boardwalk.',
  },
  {
    id: 'cigar',
    number: 2,
    label: 'Classic 1940s Brazilian Cigar',
    category: 'Signature Prop',
    xPercent: 22,
    yPercent: 31,
    description:
      'In Walt Disney’s 1942–1944 originals, Ze rarely stepped into a café without gesturing with his classic Bahian cigar while trading tall tales with Donald Duck.',
    packingTip: 'Used strictly for dramatic storytelling pauses at Avenida Atlantica café tables.',
  },
  {
    id: 'bowtie',
    number: 3,
    label: 'Wing Collar & Black Bow Tie',
    category: 'Neckwear',
    xPercent: 54,
    yPercent: 34,
    description:
      'Crisp starched white collar paired with a neat silk bow tie—keeping Ze looking salon-ready from morning airport pickups to midnight Lapa music halls.',
    packingTip: 'Two spare bow ties fit inside any hatbox with zero luggage weight.',
  },
  {
    id: 'blazer',
    number: 4,
    label: 'Tailored Navy Double-Breasted Blazer',
    category: 'Tailoring',
    xPercent: 41,
    yPercent: 49,
    description:
      'Breathable tropical-weight navy wool with brass buttons—the hallmark of 1940s bohemian elegance in downtown Rio and Cinelandia.',
    packingTip: 'Pair with cuffed charcoal trousers for effortless day-to-night transitions.',
  },
  {
    id: 'umbrella',
    number: 5,
    label: 'Black Umbrella-Cane',
    category: 'Essential Accessory',
    xPercent: 71,
    yPercent: 72,
    description:
      'Equal parts tropical rain shield, gentleman’s walking stick, and Samba dance baton—never leaves Ze’s side during sudden Rio summer showers.',
    packingTip: 'Doubles as a rhythm pointer when teaching tourists their first Samba step.',
  },
  {
    id: 'shoes',
    number: 6,
    label: 'Polished Samba Wingtip Brogues',
    category: 'Footwear',
    xPercent: 41,
    yPercent: 90,
    description:
      'Supple chestnut leather wingtips broken in across miles of black-and-white Portuguese pavement stones between Copacabana and Urca.',
    packingTip: 'Pack broken-in soles—Rio’s mosaic sidewalks reward quick Samba footwork.',
  },
];

export interface LifestyleScene {
  id: string;
  title: string;
  sourceNote: string;
  year: string;
  location: string;
  image: string;
  imageAlt: string;
  caption: string;
  dialogue: string;
}

export const ZE_LIFESTYLE_SCENES: LifestyleScene[] = [
  {
    id: 'cafezinho-copacabana',
    title: '01. Cafezinho & Cavaquinho on the Boardwalk',
    sourceNote: 'Inspired by Saludos Amigos & Brazilian Newspaper Strips',
    year: '1942',
    location: 'Avenida Atlantica · Copacabana',
    image: '/src/assets/images/ze_lifestyle_cafe_samba_1796889156696.jpg',
    imageAlt: 'Ze Carioca enjoying coffee at a sunlit Copacabana sidewalk cafe beside his cavaquinho guitar',
    caption:
      'A true Carioca starts slowly: hot Brazilian coffee at a checkered sidewalk table, acoustic cavaquinho leaning beside the chair, and Sugarloaf Mountain glowing across the bay.',
    dialogue: '"Relax, amigo! In Rio, the clock runs on Samba time."',
  },
  {
    id: 'lapa-samba-night',
    title: '02. Lantern Nights Beneath the Lapa Arches',
    sourceNote: 'Inspired by The Three Caballeros & Classic Comics',
    year: '1944',
    location: 'Arcos da Lapa · Downtown Rio',
    image: '/src/assets/images/ze_lifestyle_three_friends_comic_1796889159502.jpg',
    imageAlt: 'Ze Carioca dancing Samba with his black umbrella under festive lanterns in Lapa Rio de Janeiro',
    caption:
      'When evening falls over Lapa’s whitewashed aqueduct arches, acoustic guitars and pandeiro drums turn every cobblestone lane into a spontaneous dance floor.',
    dialogue: '"Bring your dancing shoes—return flights to Duckburg can wait until Tuesday!"',
  },
  {
    id: 'guanabara-veranda',
    title: '03. Welcome Terrace Overlooking Guanabara Bay',
    sourceNote: 'Ze Carioca Concierge Chronicles',
    year: '1941–1945',
    location: 'Urca & Santa Teresa Hills',
    image: '/src/assets/images/ze_carioca_concierge_1796819444218.jpg',
    imageAlt: 'Ze Carioca greeting guests on a sunlit mosaic veranda overlooking Rio de Janeiro bay',
    caption:
      'Every Duckburg traveler begins with a warm veranda greeting from Ze himself—mapping out train routes to Bahia, 1940s hotel keys, and birdwatching trails.',
    dialogue: '"Leave the planning to yours truly, Jose Carioca!"',
  },
];

export const ARCHIVE_HOTEL_IMAGES = {
  copacabanaPalace:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgZhuAykyehKuFpDTwBNMTV1bNNbmyyyptBpR76kqpd4IGkaSgzHKLGI3X&s=10',
  hotelGloria:
    'https://i.pinimg.com/736x/ff/d3/df/ffd3df98a7a2ff45fccf357bd4e8404d.jpg',
  hotelSerrador:
    'https://storage.ghost.io/c/f4/a5/f4a5a653-a539-47a1-bf04-7772bfe5a812/content/images/2025/04/Hotel-Serrador---Side-by-Side.png',
} as const;

export const ARCHIVE_HOTEL_FALLBACKS = {
  copacabanaPalace: '/src/assets/images/archive_copacabana_palace_1796833210227.jpg',
  hotelGloria: '/src/assets/images/archive_hotel_gloria_1796833212773.jpg',
  hotelSerrador: '/src/assets/images/archive_hotel_serrador_1796833212828.jpg',
} as const;

export interface HistoricHotel {
  id: string;
  name: string;
  neighborhood: string;
  eraNote: string;
  archiveCaption: string;
  image: string;
  nightlyUsd: number;
  nightlyBrl: number;
  historySummary: string;
  services: string[];
  zeTip: string;
}

export type PaymentMethodId = 'cash' | 'travelers-check' | 'credit-card' | 'donald-iou';

export interface PaymentMethodRule {
  id: PaymentMethodId;
  label: string;
  shortLabel: string;
  feeRate: number; // percentage decimal e.g. 0.07 = +7%
  zeRuleTitle: string;
  zeExplanation: string;
}

export const RIO_HOTELS_1940S: HistoricHotel[] = [
  {
    id: 'copacabana-palace',
    name: 'Copacabana Palace Hotel',
    neighborhood: 'Copacabana Beach · Av. Atlantica',
    eraNote: 'Opened 1923 · 1948 Annex',
    archiveCaption: 'Archive c. 1946 · Av. Atlantica & Copacabana Beachfront',
    image: ARCHIVE_HOTEL_IMAGES.copacabanaPalace,
    nightlyUsd: 185,
    nightlyBrl: 1040,
    historySummary:
      'Designed by French architect Joseph Gire and expanded in 1948, Rio’s premier 1940s oceanfront palace hosted Walt Disney, Orson Welles, and legendary Carnaval Copa Balls.',
    services: [
      'Oceanfront Art Deco suites facing Copacabana mosaic promenade',
      '1940s Golden Room supper & live Samba orchestra access',
      'Chauffeur sedan transfer from Galeao airport (so Ze never walks)',
    ],
    zeTip: 'Ask the bellhop to put your hammock on the terrace—tell them Ze sent you.',
  },
  {
    id: 'hotel-gloria',
    name: 'Hotel Gloria',
    neighborhood: 'Gloria · Guanabara Bay',
    eraNote: 'Opened 1922 · 1940s Diplomatic Hub',
    archiveCaption: 'Archive c. 1944 · Guanabara Bay & Gloria Streetcar Line',
    image: ARCHIVE_HOTEL_IMAGES.hotelGloria,
    nightlyUsd: 130,
    nightlyBrl: 730,
    historySummary:
      'South America’s first reinforced-concrete skyscraper hotel overlooking Guanabara Bay, favored throughout the 1940s by visiting diplomats, writers, and coastal travelers.',
    services: [
      'Bay-view arched veranda with morning cafezinho service',
      'Direct Gloria–Copacabana streetcar stop right outside the lobby',
      'No-rush late checkout (whenever Ze finishes his afternoon nap)',
    ],
    zeTip: 'Best spot in Rio to watch seaplanes land on the bay while sipping pineapple juice.',
  },
  {
    id: 'hotel-serrador',
    name: 'Hotel Serrador',
    neighborhood: 'Cinelandia · Downtown Rio',
    eraNote: 'Opened Oct 1944 · 23-Story Art Deco',
    archiveCaption: 'Archive c. 1945 · Cinelandia Plaza & Night and Day Club',
    image: ARCHIVE_HOTEL_IMAGES.hotelSerrador,
    nightlyUsd: 110,
    nightlyBrl: 620,
    historySummary:
      'Inaugurated in October 1944 as Latin America’s largest Art Deco hotel right beside Cine Odeon, famous for its glittering ground-floor "Night and Day" nightclub.',
    services: [
      'Priority table at the legendary Night and Day Samba revue',
      'Walking distance to Lapa Arches acoustic cavaquinho halls',
      '24-hour hat-press and umbrella polishing at the concierge desk',
    ],
    zeTip: 'Zero taxi fares after midnight—Lapa’s music halls are just three blocks away.',
  },
];

export const PAYMENT_METHODS: PaymentMethodRule[] = [
  {
    id: 'cash',
    label: 'Cash (USD Bills or Brazilian Cruzeiros / Reais)',
    shortLabel: 'Cash',
    feeRate: 0,
    zeRuleTitle: '0% Fee · Ze’s Absolute Favorite',
    zeExplanation:
      'Hand over crisp bills directly under the table at breakfast—zero forms, zero bank lines, and zero effort for Ze. Reminder: Uncle Scrooge’s #1 dime is still rejected.',
  },
  {
    id: 'travelers-check',
    label: "Traveler's Checks & Duckburg Bank Drafts",
    shortLabel: "Traveler's Checks",
    feeRate: 0.04,
    zeRuleTitle: '+4% "Walk to the Bank" Fee',
    zeExplanation:
      'Ze happily accepts signed bank checks, provided you cover the tram fare and afternoon iced coffee he needs to actually go cash them downtown.',
  },
  {
    id: 'credit-card',
    label: 'Credit Cards (Visa, Mastercard, Amex, Diners)',
    shortLabel: 'Credit Cards',
    feeRate: 0.07,
    zeRuleTitle: '+7% "Finding the Card Machine" Surcharge',
    zeExplanation:
      'Cards work fine, though Ze usually leaves the imprint machine somewhere between Copacabana and Santa Teresa—plus the bank takes too long to pay out.',
  },
  {
    id: 'donald-iou',
    label: 'IOU / "Put It on Donald Duck’s Tab"',
    shortLabel: 'IOU / Donald’s Tab',
    feeRate: 0.15,
    zeRuleTitle: '+15% "Chasing Donald Across Rio" Risk Fee',
    zeExplanation:
      'Want to pay later? Ze writes it on a cocktail napkin and adds a 15% hazard markup for having to track down Donald Duck before Monday’s flight.',
  },
];

export type MexicoCategory = 'all' | 'colonial' | 'aztec-cdmx' | 'yucatan-mayan';

export interface MexicoDestination {
  id: string;
  code: string;
  category: Exclude<MexicoCategory, 'all'>;
  wingLabel: string;
  title: string;
  region: string;
  durationDays: number;
  priceUsd: number;
  priceMxn: number;
  filmScene: string;
  transportMode: string;
  image: string;
  imageFallback: string;
  archiveCaption: string;
  imageAlt: string;
  summary: string;
  wildlifeHighlight: string;
  foodHighlight: string;
  recommendedHotel: string;
  highlights: string[];
}

export const PANCHITO_HOST = {
  fullName: 'Panchito Romero Miguel Junipero Francisco Quintero Gonzalez',
  shortName: 'Panchito Pistoles',
  debutDate: 'December 21, 1944',
  hometown: 'Guadalajara & Mexico City, Mexico',
  image:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTEd9Cj2JXvYqSkMOyYDicA64TzQAdjwTcDanwh0l7l_r4LDaXlUYSR5iQ&s=10',
  imageFallback: '/src/assets/images/panchito_caballeros_host_1796889756345.jpg',
  imageAlt:
    'Panchito Pistoles wearing his cream sombrero, red charro jacket, and warm smile as Mexico co-host',
  bioNote:
    'Created by Walt Disney and his studio artists for The Three Caballeros (1944) as Ze Carioca and Donald Duck’s spirited Mexican charro co-host.',
  stats: [
    { label: 'Co-Host', value: 'Panchito Pistoles' },
    { label: 'Film Debut', value: 'Dec 21, 1944 (The Three Caballeros)' },
    { label: 'Transport', value: 'Flying Serape & Classic Rail' },
    { label: 'Trio Pact', value: 'Ze · Panchito · Donald Duck' },
  ],
} as const;

export interface PanchitoProfileTab {
  id: 'origin' | 'style' | 'lifestyle' | 'family';
  label: string;
  heading: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
}

export const PANCHITO_BIO = {
  fullName: 'Panchito Romero Miguel Junipero Francisco Quintero Gonzalez',
  shortName: 'Panchito Pistoles',
  bornDate: 'December 21, 1944',
  birthplace: 'Guadalajara & Mexico City, Mexico',
  profileImage:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTEd9Cj2JXvYqSkMOyYDicA64TzQAdjwTcDanwh0l7l_r4LDaXlUYSR5iQ&s=10',
  profileFallback: '/src/assets/images/panchito_caballeros_host_1796889756345.jpg',
  profileAlt:
    'Portrait of Panchito Pistoles wearing his wide cream charro sombrero and red jacket',
  familyTreeImage: '/src/assets/images/panchito_family_lineage_1796890368831.jpg',
  familyTreeAlt:
    'Illustrated Quintero-Gonzalez charro family crest showing Panchito Pistoles sombrero, silver spurs, and Jalisco serape heritage',
  creatorNote:
    'Created by Walt Disney, Ward Kimball, and studio artists for The Three Caballeros—premiering December 21, 1944 in Mexico City.',
  motto:
    'Never ride a flying serape alone when you can bring your amigos—from Guadalajara to Veracruz, every plaza belongs to music.',
  vitalStats: [
    { label: 'Full Name', value: 'Panchito R. M. J. F. Quintero Gonzalez' },
    { label: 'Screen Debut', value: 'December 21, 1944 (Mexico City)' },
    { label: 'Hometown', value: 'Guadalajara & Mexico City, Mexico' },
    { label: 'Walt Disney Unit', value: 'Ward Kimball & 1944 Studio Artists' },
    { label: 'Languages', value: 'Spanish, English, Fluent Mariachi' },
  ],
  tabs: [
    {
      id: 'origin',
      label: 'Walt Disney Origin',
      heading: 'How Walt Disney created Mexico’s proud charro rooster',
      paragraphs: [
        'Following the success of Saludos Amigos (1942), Walt Disney and his artists set out to craft a Mexican partner worthy of standing beside Donald Duck and Brazil’s Ze Carioca. After researching Mexican folklore, Jalisco charreria horsemanship, and fiesta music, Disney commissioned animator Ward Kimball alongside designer Mary Blair and the studio character unit to bring an exuberant red rooster to life.',
        'Named Panchito Romero Miguel Junipero Francisco Quintero Gonzalez and originally voiced by Mexican singer-actor Joaquin Garay, Panchito debuted on December 21, 1944 in Mexico City in The Three Caballeros—bursting out of Donald’s gift box to lead his friends across Xochimilco, Patzcuaro, Veracruz, and Acapulco.',
      ],
      details: [
        { label: 'World Premiere', value: 'Dec 21, 1944 (Mexico City)' },
        { label: 'Disney Creators', value: 'Walt Disney, Ward Kimball & Mary Blair' },
        { label: 'Role in Mexico', value: 'Co-Host & Chief Charro Guide' },
      ],
    },
    {
      id: 'style',
      label: 'Charro Wardrobe',
      heading: 'Jalisco charro elegance from sombrero crown to silver spurs',
      paragraphs: [
        'Every stitch of Panchito’s outfit celebrates classic Mexican charro craftsmanship—pairing a bright fiesta-red bolero jacket with gold filigree trim, a crisp silk neck scarf, and twin holstered frontier revolvers.',
        'Inspect each numbered pointer on Panchito’s character sheet to see how his sombrero, woven serape, and spurred boots turn every Duckburg arrival into a rolling fiesta.',
      ],
      details: [
        { label: 'Headwear', value: 'Wide cream charro sombrero with gold trim' },
        { label: 'Tailoring', value: 'Red charro jacket & silk neck scarf' },
        { label: 'Trademark Props', value: 'Twin revolvers & flying striped serape' },
      ],
    },
    {
      id: 'lifestyle',
      label: 'Charro Lifestyle',
      heading: 'Flying serapes, mariachi serenades, and open-hearted fiestas',
      paragraphs: [
        'Panchito lives by pure celebration: soaring over Central Valley volcanoes on his magic striped serape by afternoon, strumming ballads in colonial Veracruz courtyards at sunset, and leading candlelit Las Posadas parades under paper lanterns.',
        'Whether welcoming Ze Carioca from Rio or calming down Donald Duck after a long flight from Duckburg, Panchito turns every stop into a chorus of acoustic guitars and unforgettable Mexican hospitality.',
      ],
      details: [
        { label: 'Favorite Rhythm', value: 'Son Jarocho, Mariachi & Huapango' },
        { label: 'Usual Haunts', value: 'CDMX, Guadalajara & Veracruz Port' },
        { label: 'Travel Style', value: 'Magic serape & open courtyard fiestas' },
      ],
    },
    {
      id: 'family',
      label: 'Family Lineage',
      heading: 'The Quintero-Gonzalez clan of Guadalajara & Mexico City',
      paragraphs: [
        'Bearing one of animation’s grandest full names—Panchito Romero Miguel Junipero Francisco Quintero Gonzalez—his roots trace back through generations of proud Jalisco horsemen and musicians between Guadalajara and Mexico City, accompanied everywhere by his faithful white horse Senor Martinez.',
        'Decades after the 1944 film, Panchito’s Caballeros brotherhood lived on across classic comic adventures by Don Rosa and Legend of the Three Caballeros—keeping the bond between Rio, Guadalajara, and Duckburg stronger than ever.',
      ],
      details: [
        { label: 'Trusted Steed', value: 'Senor Martinez (White Andalusian)' },
        { label: 'Ancestral Roots', value: 'Guadalajara (Jalisco) & CDMX' },
        { label: 'Trio Brotherhood', value: 'The Three Caballeros (Est. 1944)' },
      ],
    },
  ] as PanchitoProfileTab[],
} as const;

export const PANCHITO_WARDROBE_REFERENCE = {
  image: '/src/assets/images/regenerated_image_1796908194357.webp',
  fallbackSrc: '/src/assets/images/panchito_wardrobe_sheet_1796890561928.jpg',
  alt: 'Full-body character reference of Panchito Pistoles wearing his cream sombrero, crimson charro jacket and trousers, silver belt buckle, twin revolvers, and silver spurs',
} as const;

export const PANCHITO_WARDROBE_HOTSPOTS: WardrobeHotspot[] = [
  {
    id: 'panchito-sombrero',
    number: 1,
    label: 'Embroidered Cream Sombrero',
    category: 'Headwear',
    xPercent: 28,
    yPercent: 23,
    description:
      'A classic high-crowned Jalisco charro sombrero in warm felt cream, richly stitched around the sweeping brim.',
    packingTip: 'Never crush the crown—always place your sombrero on top of the serape in the luggage rack.',
  },
  {
    id: 'panchito-necktie',
    number: 2,
    label: 'Golden-Trimmed Charro Collar',
    category: 'Neckline & Plume',
    xPercent: 39,
    yPercent: 56,
    description:
      'Ornate marigold collar braidwork framing Panchito’s fiery red wattle whenever he steps onto a mariachi stage.',
    packingTip: 'Bring a crisp bright cravat for candlelit Las Posadas courtyard dinners in Patzcuaro.',
  },
  {
    id: 'panchito-jacket',
    number: 3,
    label: 'Crimson Charro Bolero Jacket',
    category: 'Tailoring',
    xPercent: 49,
    yPercent: 43,
    description:
      'Short-cut fiesta crimson wool jacket adorned with ornate gold lapel scrolls and cuffed sleeves tailored for strumming guitar or twirling a lasso.',
    packingTip: 'Lightweight enough for Veracruz sea breezes while sharp enough for Mexico City plazas.',
  },
  {
    id: 'panchito-pistols',
    number: 4,
    label: 'Twin Silver Revolvers & Holsters',
    category: 'Signature Accessory',
    xPercent: 54,
    yPercent: 16,
    description:
      'The famous dual silver six-shooters and embossed saddle-leather holster that earned Panchito the "Pistoles" nickname—fired purely in joyful celebration during fiestas.',
    packingTip: 'Used strictly as theatrical rhythm cues when kicking off The Three Caballeros anthem.',
  },
  {
    id: 'panchito-trousers',
    number: 5,
    label: 'Charro Trousers & Silver Buckle',
    category: 'Apparel & Belt',
    xPercent: 52,
    yPercent: 74,
    description:
      'Fitted crimson charro riding trousers cinched with a sturdy tan gun belt and engraved silver oval buckle.',
    packingTip: 'Pairs effortlessly with a woven Jalisco serape draped over one shoulder at twilight.',
  },
  {
    id: 'panchito-boots',
    number: 6,
    label: 'Silver Rowel Spurs',
    category: 'Footwear & Accessory',
    xPercent: 73,
    yPercent: 87,
    description:
      'Ringing silver Jalisco rowel spurs strapped cleanly above Panchito’s golden webbed boots—built for Son Jarocho footwork and riding Senor Martinez.',
    packingTip: 'Listen for the jingle of silver spurs across Veracruz’s cobblestone port arcades.',
  },
];

export const PANCHITO_LIFESTYLE_SCENES: LifestyleScene[] = [
  {
    id: 'serape-flight-cdmx',
    title: '01. Magic Serape Flight Over Mexico',
    sourceNote: 'Inspired by The Three Caballeros (1944)',
    year: '1944',
    location: 'Mexico City & Central Valley',
    image: '/src/assets/images/panchito_serape_flight_1796890379760.jpg',
    imageAlt: 'Colorful striped Mexican serape flying above sunlit colonial churches and volcanoes',
    caption:
      'Who needs standard baggage claims when Panchito unfolds his rainbow-striped flying serape? Whisking Ze Carioca and Donald Duck straight over snow-capped volcanoes and bell towers.',
    dialogue: '"Hold onto your straw hat, amigo Jose—next stop, Mexico!"',
  },
  {
    id: 'las-posadas-courtyard',
    title: '02. Las Posadas & Candlelit Fiestas',
    sourceNote: '1940s Archival Mexican Folklore & Las Posadas Sequence',
    year: '1944',
    location: 'Patzcuaro & Guadalajara Streets',
    image: '/src/assets/images/regenerated_image_1796912444910.webp',
    imageAlt: '1940s archival photograph of a Mexican Las Posadas candlelight procession with children carrying a decorated shrine canopy',
    caption:
      'Rooted in the historic Las Posadas traditions filmed in The Three Caballeros, candlelit neighborhood processions wind past terracotta walls before breaking into courtyard song and pinata celebrations.',
    dialogue: '"In Mexico, every visitor is part of the fiesta before the first song ends!"',
  },
  {
    id: 'balcony-serenade',
    title: '03. Caballeros Spotlight Guitar & Fiesta',
    sourceNote: 'Legend of the Three Caballeros Spotlight Scene',
    year: '1944–1945',
    location: 'Veracruz & Acapulco Coast',
    image: '/src/assets/images/regenerated_image_1796908395350.png',
    imageAlt: 'Panchito Pistoles holding a fiesta mask under a warm spotlight while a companion strums an acoustic guitar',
    caption:
      'From morning cafe con leche in Veracruz to spotlight guitar serenades and fiesta masks, Panchito maps out every Mexican leg with unshakeable optimism and song.',
    dialogue: '"We’re three gay caballeros—birds of a feather from Rio to Jalisco!"',
  },
];

export interface MexicoWingMeta {
  id: Exclude<MexicoCategory, 'all'>;
  number: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  accentHex: string;
  eraNote: string;
  lodgingNote: string;
  signatureActivities: string[];
}

export const MEXICO_WINGS_META: MexicoWingMeta[] = [
  {
    id: 'colonial',
    number: 'Wing 01',
    tabLabel: '01. Spanish Colonial',
    title: 'Spanish Colonial Heritage',
    subtitle:
      'Baroque stone cathedrals, 16th-century coastal fortresses, Talavera courtyards, and cobblestone plazas across Veracruz, Guanajuato, Patzcuaro, and Guadalajara.',
    accentHex: '#A63A24',
    eraNote: '16th–18th Century Colonial Plazas & Harbors',
    lodgingNote: 'Gran Hotel Diligencias & Historic Courtyard Haciendas (0% hotel markup)',
    signatureActivities: [
      'Los Portales Cafe Lechero & Son Jarocho harp promenade in Veracruz',
      'Guanajuato silver-alley architecture walk & Guadalajara mariachi serenades',
      'Santa Clara copper smithing & Lake Patzcuaro colonial mission courtyards',
    ],
  },
  {
    id: 'aztec-cdmx',
    number: 'Wing 02',
    tabLabel: '02. Aztec & CDMX',
    title: 'Aztec Heritage & Mexico City Landmarks',
    subtitle:
      'Discover sacred Tenochtitlan ruins beneath the Zocalo, Teotihuacan Pyramids of the Sun & Moon, Xochimilco chinampas, Chapultepec Castle, and Palacio de Bellas Artes.',
    accentHex: '#162E4D',
    eraNote: 'Tenochtitlan · Teotihuacan · Iconic CDMX',
    lodgingNote: '1940s CDMX Icons: Hotel Reforma, Hotel del Prado & Hotel Majestic (0% fee)',
    signatureActivities: [
      'Templo Mayor ruins & Aztec Calendar Sun Stone walk in Historic Centro',
      'Sunrise Avenue of the Dead & Pyramid of the Sun ascent at Teotihuacan',
      'Xochimilco ancient chinampa canal float, Bellas Artes & Chapultepec Castle',
    ],
  },
  {
    id: 'yucatan-mayan',
    number: 'Wing 03',
    tabLabel: '03. Yucatan Mayan',
    title: 'Yucatan Peninsula Jungle & Ancient Mayan Cities',
    subtitle:
      'Venture deep into the emerald Yucatan rainforest to explore Chichen Itza, Uxmal, Coba, and Tulum—complete with jungle eco-lodges, cenote swims, and Ze’s Duckburg pricing for Donald & Scrooge.',
    accentHex: '#0E6F4E',
    eraNote: 'Classic Maya Civilization · Cenotes & Canopy',
    lodgingNote: 'Mayaland Jungle Bungalows, Hacienda Uxmal Lodge & Casa Cenote Cabanas',
    signatureActivities: [
      'Dawn El Castillo pyramid & Caracol observatory walk at Chichen Itza',
      'Nohoch Mul canopy climb at Coba & Uxmal Magician’s Pyramid',
      'Emerald limestone cenote dives, toucan spotting & Tulum sea-cliff temples',
    ],
  },
];

export const MEXICO_DESTINATIONS: MexicoDestination[] = [
  {
    id: 'mexico-veracruz',
    code: 'COL-01',
    category: 'colonial',
    wingLabel: '01 · Spanish Colonial',
    title: 'Veracruz Colonial Port & Son Jarocho',
    region: 'Gulf of Mexico Coast',
    durationDays: 4,
    priceUsd: 640,
    priceMxn: 12800,
    filmScene: '"La Sandunga" & "El Jarabe" Coastal Music Segment',
    transportMode: 'Historic Mountain Railway Descent into Veracruz Port',
    image: 'https://www.marylmartin.com/wp-content/uploads/2016/01/20/337273.jpg',
    imageFallback: '/src/assets/images/mexico_veracruz_port_1796889756265.jpg',
    archiveCaption: '1940s Real Photo Archive · Veracruz Historic Palm Courtyard',
    imageAlt: '1940s archival photograph of Veracruz palm-framed historic hotel terrace and pool',
    summary:
      'Descend by scenic rail into Mexico’s oldest Spanish colonial port—exploring 1565 San Juan de Ulua fortress, Los Portales arches, marimba plazas, and Gran Cafe de la Parroquia.',
    wildlifeHighlight: 'Scarlet Macaws, Cloud-Forest Quetzal & Coastal Egrets',
    foodHighlight: 'Pescado a la Veracruzana & Cafe Lechero',
    recommendedHotel: 'Gran Hotel Diligencias · Veracruz Zocalo',
    highlights: [
      'San Juan de Ulua 16th-century Spanish sea fortress guided tour',
      'Morning cafe lechero under historic Los Portales colonial arches',
      'Live Son Jarocho harp & marimba dance night on the Zocalo',
    ],
  },
  {
    id: 'mexico-colonial-guanajuato',
    code: 'COL-02',
    category: 'colonial',
    wingLabel: '01 · Spanish Colonial',
    title: 'Guanajuato, Guadalajara & Patzcuaro Plazas',
    region: 'Bajio & Jalisco Highlands',
    durationDays: 4,
    priceUsd: 690,
    priceMxn: 13800,
    filmScene: 'Panchito’s Guadalajara Roots & Las Posadas Colonial Plazas',
    transportMode: 'Scenic Colonial Coach through Guanajuato & Michoacan',
    image: '/src/assets/images/mexico_colonial_guanajuato_1796912820705.jpg',
    imageFallback: '/src/assets/images/mexico_patzcuaro_lake_1796889753845.jpg',
    archiveCaption: 'Colonial Archive · Baroque Sandstone Cathedrals & Plazas',
    imageAlt: 'Sunlit Spanish colonial cathedral plaza with cobblestone lanes and terracotta arches in Mexico',
    summary:
      'Stroll ornate Baroque cathedrals, subterranean silver-era alleys in Guanajuato, Guadalajara’s historic hospicio plazas, and Lake Patzcuaro’s terracotta mission courtyards.',
    wildlifeHighlight: 'Monarch Pine Ridges & Lake Patzcuaro Achoque',
    foodHighlight: 'Birria de Jalisco, Sopa Tarasca & Cajeta Sweets',
    recommendedHotel: 'Posada Don Vasco or Historic Guanajuato Hacienda',
    highlights: [
      'Baroque Basilica cathedrals, Teatro Juarez & Callejon del Beso walk',
      'Guadalajara historic plazas celebrating Panchito’s hometown heritage',
      'Purepecha copper & Talavera tile artisan courtyards',
    ],
  },
  {
    id: 'mexico-cdmx',
    code: 'AZT-01',
    category: 'aztec-cdmx',
    wingLabel: '02 · Aztec & CDMX',
    title: 'Templo Mayor, Zocalo & Xochimilco Chinampas',
    region: 'Mexico City (CDMX) · Central Valley',
    durationDays: 4,
    priceUsd: 740,
    priceMxn: 14800,
    filmScene: 'Three Caballeros Serape Flight & Ancient Floating Gardens',
    transportMode: 'Rio (GIG) -> Mexico City (MEX) + Xochimilco Trajinera',
    image: 'https://www.marylmartin.com/wp-content/uploads/2016/01/323672.jpg',
    imageFallback: '/src/assets/images/mexico_cdmx_xochimilco_1796889754120.jpg',
    archiveCaption: '1940s Real Photo Archive · Xochimilco Aztec Chinampa Canals',
    imageAlt: '1940s archival photograph of wooden trajinera boats gliding along Xochimilco canals in Mexico City',
    summary:
      'Stand where the Aztec Eagle landed on Lake Texcoco—walking Templo Mayor’s sacred ruins beside the Zocalo, visiting the Aztec Sun Stone in Chapultepec, and boating Xochimilco’s ancient chinampas.',
    wildlifeHighlight: 'Xochimilco Axolotl & Great White Heron',
    foodHighlight: 'Fresh Churros, Chocolate de Agua & Tacos al Pastor',
    recommendedHotel: 'Hotel Majestic (Zocalo) or Hotel Reforma (CDMX)',
    highlights: [
      'Guided Templo Mayor excavation & Aztec Calendar Stone museum tour',
      'Private trajinera float across Xochimilco’s pre-Hispanic chinampas',
      'Palacio de Bellas Artes, Alameda Central & Zocalo sunset bell walk',
    ],
  },
  {
    id: 'mexico-aztec-teotihuacan',
    code: 'AZT-02',
    category: 'aztec-cdmx',
    wingLabel: '02 · Aztec & CDMX',
    title: 'Teotihuacan Pyramids, Bellas Artes & Chapultepec',
    region: 'Valley of Mexico & Paseo de la Reforma',
    durationDays: 3,
    priceUsd: 710,
    priceMxn: 14200,
    filmScene: 'Serape Flight Over Volcanoes & CDMX Landmarks',
    transportMode: 'Early Dawn Coach from Paseo de la Reforma to Teotihuacan',
    image: '/src/assets/images/mexico_aztec_teotihuacan_1796912821758.jpg',
    imageFallback: '/src/assets/images/mexico_cdmx_xochimilco_1796889754120.jpg',
    archiveCaption: 'Ancient Valley Archive · Avenue of the Dead & Pyramid of the Sun',
    imageAlt: 'Ancient stone Pyramid of the Sun and Avenue of the Dead at Teotihuacan near Mexico City at golden hour',
    summary:
      'Walk the monumental Avenue of the Dead revered by the Aztecs between the Pyramids of the Sun, Moon, and Feathered Serpent Quetzalcoatl—returning to Chapultepec Castle and Paseo de la Reforma.',
    wildlifeHighlight: 'Chapultepec Woodland Falcons & Valley Hummingbirds',
    foodHighlight: 'Chiles en Nogada, Tlacoyos & Spiced Hot Chocolate',
    recommendedHotel: 'Hotel del Prado or Hotel Reforma (CDMX)',
    highlights: [
      'Early-entry walk down Teotihuacan’s Avenue of the Dead & Sun Pyramid',
      'Temple of Quetzalcoatl carved feathered-serpent frieze inspection',
      'Chapultepec Hill Castle overlook & Paseo de la Reforma landmarks',
    ],
  },
  {
    id: 'mexico-mayan-chichen',
    code: 'MAY-01',
    category: 'yucatan-mayan',
    wingLabel: '03 · Yucatan Mayan',
    title: 'Chichen Itza Pyramid & Sacred Jungle Cenotes',
    region: 'Yucatan Peninsula Rainforest',
    durationDays: 5,
    priceUsd: 890,
    priceMxn: 17800,
    filmScene: 'Donald & Scrooge’s Yucatan Jungle Treasure Trail',
    transportMode: 'CDMX (MEX) -> Merida (MID) + Jungle Rail & Jeep',
    image: '/src/assets/images/mexico_mayan_chichen_itza_1796912822317.jpg',
    imageFallback: '/src/assets/images/tour_amazon_rainforest_1796885880394.jpg',
    archiveCaption: 'Yucatan Expedition · El Castillo Rising Above Jungle Canopy',
    imageAlt: 'Ancient Mayan stepped pyramid El Castillo at Chichen Itza surrounded by emerald Yucatan rainforest at sunrise',
    summary:
      'Enter the dense emerald canopy of the Yucatan Peninsula at sunrise to explore Chichen Itza’s Kukulcan Pyramid, the Great Ball Court, and turquoise limestone cenotes—with Ze’s special Duckburg tariffs ready.',
    wildlifeHighlight: 'Keel-Billed Toucans, Turquoise Motmots & Spider Monkeys',
    foodHighlight: 'Cochinita Pibil, Sopa de Lima & Tikin Xic Fish',
    recommendedHotel: 'Mayaland Hotel & Jungle Bungalows · Chichen Itza',
    highlights: [
      'First-gate sunrise entry to El Castillo & El Caracol Observatory',
      'Sacred limestone cenote plunge surrounded by hanging banyan vines',
      'Mayan astronomer sky-mapping & Pibil underground earth-oven lunch',
    ],
  },
  {
    id: 'mexico-mayan-coba-tulum',
    code: 'MAY-02',
    category: 'yucatan-mayan',
    wingLabel: '03 · Yucatan Mayan',
    title: 'Uxmal Puuc Ruins, Coba Jungle & Tulum Cliffs',
    region: 'Puuc Hills, Coba Canopy & Caribbean Coast',
    durationDays: 5,
    priceUsd: 940,
    priceMxn: 18800,
    filmScene: 'Deep Yucatan Canopy & Seaside Mayan Citadels',
    transportMode: 'Yucatan Jungle Caravan from Merida to Coba & Tulum',
    image: '/src/assets/images/mexico_yucatan_cenote_coba_1796912822130.jpg',
    imageFallback: '/src/assets/images/mexico_acapulco_bay_1796889756202.jpg',
    archiveCaption: 'Yucatan Jungle Archive · Turquoise Cenotes & Coba Canopy',
    imageAlt: 'Turquoise Yucatan jungle cenote illuminated by sunbeams beneath hanging tropical vines and limestone',
    summary:
      'Cycle shaded jungle sacbe limestone roads through Coba to climb Nohoch Mul above the treetops, admire Uxmal’s intricate Puuc stonework, and finish at Tulum’s sea-cliff Mayan temples.',
    wildlifeHighlight: 'Howler Monkeys, Ocellated Turkeys & Green Sea Turtles',
    foodHighlight: 'Poc Chuc Pork, Papadzules & Yucatecan Lime Broth',
    recommendedHotel: 'Hacienda Uxmal Lodge or Casa Cenote Cabanas',
    highlights: [
      'Nohoch Mul 137-foot pyramid canopy view & jungle sacbe bicycle trail',
      'Uxmal Magician’s Pyramid & Governor’s Palace sunset acoustics',
      'Tulum cliffside El Castillo overlooking turquoise Caribbean swells',
    ],
  },
];

export interface WaltDisney1940sPhoto {
  id: string;
  year: string;
  location: string;
  title: string;
  caption: string;
  image: string;
  fallbackImage: string;
  imageAlt: string;
}

export const WALT_DISNEY_1942_MEXICO_ARCHIVE: WaltDisney1940sPhoto[] = [
  {
    id: 'disney-el-grupo-1942',
    year: 'Dec 1942',
    location: 'Mexico City & Central Valley',
    title: 'Walt Disney & El Grupo Research Expedition',
    caption:
      'Photographed during Walt Disney, Lillian Disney, and Mary Blair’s December 1942 field trip gathering architecture, folk art, and plaza references for The Three Caballeros.',
    image: 'https://www.waltdisney.org/sites/default/files/styles/large/public/2018-08/Mexico01-blog.jpg',
    fallbackImage: '/src/assets/images/mexico_cdmx_xochimilco_1796889754120.jpg',
    imageAlt: '1942 archival photograph from Walt Disney and El Grupo research expedition in Mexico',
  },
  {
    id: 'disney-aztec-eagle-1943',
    year: 'Aug 30, 1943',
    location: 'Mexico City',
    title: 'Order of the Aztec Eagle Ceremony',
    caption:
      'In August 1943, Mexico awarded Walt Disney the Order of the Aztec Eagle—the nation’s highest honor for a foreign guest—recognizing his Good Neighbor film collaborations.',
    image: 'https://www.waltdisney.org/sites/default/files/styles/large/public/2018-08/Aztec02-blog.jpg',
    fallbackImage: '/src/assets/images/mexico_veracruz_port_1796889756265.jpg',
    imageAlt: '1943 archival photograph of Walt Disney receiving Mexico Order of the Aztec Eagle',
  },
  {
    id: 'disney-caballeros-archive-1944',
    year: '1942–1944',
    location: 'Guadalajara, Veracruz & Patzcuaro',
    title: 'Good Neighbor Cultural Field Archive',
    caption:
      'Field snapshots captured by the Disney crew helped shape Panchito’s charro wardrobe, Lake Patzcuaro’s dances, and the live-action Veracruz and Acapulco film sequences.',
    image: 'https://www.waltdisney.org/sites/default/files/styles/large/public/2018-08/Mexico02-blog.jpg',
    fallbackImage: '/src/assets/images/mexico_patzcuaro_lake_1796889753845.jpg',
    imageAlt: 'Archival photograph documenting Walt Disney cultural heritage exchange in Mexico',
  },
];

export interface MexicoWildlifeEntry {
  id: string;
  shortLabel: string;
  name: string;
  scientificName: string;
  habitat: string;
  bestHours: string;
  description: string;
  spottingTip: string;
  image: string;
  imageAlt: string;
}

export const MEXICO_WILDLIFE: MexicoWildlifeEntry[] = [
  {
    id: 'mex-axolotl',
    shortLabel: 'Xochimilco Axolotl',
    name: 'Xochimilco Smiling Axolotl',
    scientificName: 'Ambystoma mexicanum',
    habitat: 'CDMX · Xochimilco Chinampa Canals',
    bestHours: '08:00 - 11:00',
    description:
      'Found nowhere else in the wild on Earth, this gentle pink-and-gold neotenic salamander glides beneath water lilies along Xochimilco’s ancient ecological sanctuaries.',
    spottingTip: 'Reserve a quiet eco-trajinera loop around Apatlaco conservation channels before noon.',
    image: '/src/assets/images/mexico_axolotl_xochimilco_1796891269038.jpg',
    imageAlt: 'Pink Mexican axolotl swimming among water lilies in Xochimilco canal waters',
  },
  {
    id: 'mex-quetzal-macaw',
    shortLabel: 'Veracruz Macaws & Quetzals',
    name: 'Veracruz Scarlet Macaws & Quetzals',
    scientificName: 'Ara macao & Pharomachrus mocinno',
    habitat: 'Veracruz Cloud Forest & Gulf Wetlands',
    bestHours: '06:30 - 09:30',
    description:
      'Vibrant scarlet macaws—Mexican cousins to Ze Carioca’s Rio macaws—share eastern cloud-forest canopies with iridescent emerald quetzals along Mexico’s Gulf migration corridor.',
    spottingTip: 'Watch high avocado and fig branches just after coastal mist clears above Catemaco.',
    image: '/src/assets/images/mexico_quetzal_macaw_1796891271083.jpg',
    imageAlt: 'Scarlet macaw and green quetzal perched in sunlit Veracruz tropical foliage',
  },
  {
    id: 'mex-patzcuaro-achoque',
    shortLabel: 'Patzcuaro Achoque & Monarchs',
    name: 'Lake Patzcuaro Achoque & Monarchs',
    scientificName: 'Ambystoma dumerilii & Danaus plexippus',
    habitat: 'Michoacan · Lake Patzcuaro & Oyamel Pines',
    bestHours: '07:00 - 10:00',
    description:
      'Pátzcuaro’s cool mountain waters shelter the rare spotted Achoque salamander, while surrounding oyamel fir ridges shimmer with millions of migratory Monarch butterflies.',
    spottingTip: 'Pair an early Janitzio boat crossing with a visit to the Dominican Achoque sanctuary.',
    image: '/src/assets/images/mexico_wildlife_patzcuaro_achoque_1796917610481.jpg',
    imageAlt: 'Spotted Achoque salamander in clear Lake Patzcuaro shallows beneath oyamel pine branches covered with Monarch butterflies',
  },
  {
    id: 'mex-acapulco-turtles',
    shortLabel: 'Acapulco Sea Turtles',
    name: 'Pacific Olive Ridley Turtles & Pelicans',
    scientificName: 'Lepidochelys olivacea',
    habitat: 'Guerrero · Acapulco & Coyuca Lagoon',
    bestHours: '16:30 - 18:30',
    description:
      'Warm Pacific swells along Acapulco’s outer beaches welcome nesting sea turtles at dusk while brown pelicans glide past sunlit granite cliffs.',
    spottingTip: 'Join a sunset turtle-release walk near Pie de la Cuesta after watching the bay dive.',
    image: '/src/assets/images/mexico_wildlife_acapulco_turtles_1796917611020.jpg',
    imageAlt: 'Olive Ridley sea turtles in the golden surf of Acapulco beach while a brown pelican glides past coastal granite cliffs',
  },
  {
    id: 'mex-yucatan-toucan',
    shortLabel: 'Yucatan Canopy Toucan',
    name: 'Yucatan Keel-Billed Toucan',
    scientificName: 'Ramphastos sulfuratus',
    habitat: 'Yucatan · Chichen Itza & Coba Canopy',
    bestHours: '06:00 - 08:30',
    description:
      'Rainbow-beaked keel-billed toucans and agile spider monkeys inhabit the dense emerald ceiba and mahogany canopy framing ancient Maya limestone temples.',
    spottingTip: 'Listen for sharp frog-like croaks overhead along Coba’s shaded sacbe trails at dawn.',
    image: '/src/assets/images/mexico_wildlife_yucatan_toucan_1796917610617.jpg',
    imageAlt: 'Rainbow-beaked keel-billed toucan perched on a mossy Yucatan jungle branch beside orchids and ancient Maya ruins',
  },
];

export interface MexicoFoodEntry {
  id: string;
  shortLabel: string;
  region: string;
  dishTitle: string;
  classicPairing: string;
  description: string;
  panchitoNote: string;
  image: string;
  imageAlt: string;
}

export const MEXICO_FOOD: MexicoFoodEntry[] = [
  {
    id: 'food-cdmx',
    shortLabel: 'CDMX Table',
    region: 'Mexico City & Xochimilco',
    dishTitle: 'Fresh Churros, Chocolate de Agua & Tacos al Pastor',
    classicPairing: 'Hot cinnamon-spiced Mexican chocolate & crisp sugar churros',
    description:
      'From historic Zocalo dining rooms beside Hotel Majestic to late-night churreria counters near Paseo de la Reforma, CDMX celebrates crispy cinnamon churros dipped in spiced chocolate alongside Chiles en Nogada.',
    panchitoNote: 'Dip hot cinnamon churros straight into Chocolate de Agua right after returning from the Xochimilco canals!',
    image: '/src/assets/images/regenerated_image_1796912326181.webp',
    imageAlt: 'Crisp cinnamon-sugar churros dipped into a cup of rich Mexican hot chocolate',
  },
  {
    id: 'food-patzcuaro',
    shortLabel: 'Patzcuaro Kitchen',
    region: 'Lake Patzcuaro, Michoacan',
    dishTitle: 'Sopa Tarasca, Corundas & Pescado Blanco',
    classicPairing: 'Warm Michoacan fruit ponche or artisan atole',
    description:
      'Patzcuaro’s highland tables serve velvet-rich Sopa Tarasca topped with crisp tortilla strips and avocado, delicate whitefish caught from Janitzio boats, and steamed husk-wrapped corundas.',
    panchitoNote: 'Nothing beats steaming Sopa Tarasca on a cool Michoacan plaza evening before Las Posadas begins.',
    image: '/src/assets/images/mexico_food_patzcuaro_tarasca_1796917611008.jpg',
    imageAlt: 'Steaming terracotta bowl of crimson Sopa Tarasca with tortilla strips, steamed corundas, and grilled Pescado Blanco beside Lake Patzcuaro',
  },
  {
    id: 'food-veracruz',
    shortLabel: 'Veracruz Port',
    region: 'Veracruz Gulf Coast',
    dishTitle: 'Pescado a la Veracruzana & Cafe Lechero',
    classicPairing: 'Tap-the-glass Gran Cafe de la Parroquia Cafe Lechero',
    description:
      'Red snapper simmered with tomatoes, green olives, capers, and warm herbs—served steps from Los Portales where waiters pour espresso and frothy hot milk from shoulder height.',
    panchitoNote: 'Clink your spoon against the glass under the Veracruz arches to call the hot milk pour!',
    image: '/src/assets/images/mexico_food_coast_1796891271943.jpg',
    imageAlt: 'Pescado a la Veracruzana red snapper and tall cafe lechero poured on a sunlit colonial terrace',
  },
  {
    id: 'food-acapulco',
    shortLabel: 'Acapulco Coast',
    region: 'Acapulco Bay, Guerrero',
    dishTitle: 'Acapulco Lime Ceviche & Pescado a la Talla',
    classicPairing: 'Chilled Coco Frio coconut water & Pacific lime agua fresca',
    description:
      'Citrus-cured ocean catch tossed with ripe tomato, avocado, and green olive oil—plus wood-grilled butterflied snapper brushed in smoky guajillo adobo right beside the waves.',
    panchitoNote: 'Zero extra "cabana tax" here—just ocean breeze, lime, and acoustic coastal guitars.',
    image: '/src/assets/images/mexico_food_acapulco_ceviche_1796917612636.jpg',
    imageAlt: 'Fresh Acapulco lime ceviche in glass goblet beside wood-grilled Pescado a la Talla snapper and chilled Coco Frio by the surf',
  },
  {
    id: 'food-yucatan',
    shortLabel: 'Yucatan Table',
    region: 'Merida, Chichen Itza & Coba',
    dishTitle: 'Cochinita Pibil & Yucatecan Sopa de Lima',
    classicPairing: 'Pressed sour-orange achiote pork & chilled hibiscus jamaica',
    description:
      'Slow-roasted pit pork marinated in earthy achiote and sour Seville orange, wrapped in banana leaves and served with magenta pickled red onions alongside fragrant Yucatecan lime broth.',
    panchitoNote: 'Even Scrooge admits one bite of warm Cochinita Pibil beats counting dimes in a Duckburg vault!',
    image: '/src/assets/images/mexico_food_yucatan_pibil_1796917612447.jpg',
    imageAlt: 'Slow-roasted Cochinita Pibil on banana leaf with pickled red onions, golden Sopa de Lima broth, and handmade blue corn tortillas',
  },
];

export interface MexicoHistoricHotel {
  id: string;
  name: string;
  cityArea: string;
  eraNote: string;
  archiveCaption: string;
  image: string;
  imageFallback: string;
  nightlyUsd: number;
  nightlyMxn: number;
  historySummary: string;
  services: string[];
  panchitoTip: string;
}

export const MEXICO_HOTELS_1940S: MexicoHistoricHotel[] = [
  {
    id: 'hotel-reforma-cdmx',
    name: 'Hotel Reforma',
    cityArea: 'Paseo de la Reforma & Calle Paris · CDMX',
    eraNote: 'Opened 1936 · Walt Disney 1942 Base',
    archiveCaption: '1940s Real Photo Archive · Hotel Reforma Entrance, Mexico City',
    image: 'https://www.marylmartin.com/wp-content/uploads/2016/01/27/331026.jpg',
    imageFallback: '/src/assets/images/mexico_cdmx_xochimilco_1796889754120.jpg',
    nightlyUsd: 165,
    nightlyMxn: 3300,
    historySummary:
      'Designed by visionary architect Mario Pani, Hotel Reforma served as Walt Disney, Lillian Disney, and Mary Blair’s official Mexico City headquarters during their December 1942 Three Caballeros research expedition.',
    services: [
      'Art Deco Reforma Boulevard suites favored by 1940s cinema crews',
      'Ciro’s Bar & Lounge evening jazz and Mexican bolero orchestra',
      'Direct front-desk concierge arranging Xochimilco canal transfers',
    ],
    panchitoTip: 'Ask for the Paseo de la Reforma balcony rooms—exact spot where Walt’s 1942 unit sketched!',
  },
  {
    id: 'hotel-del-prado-cdmx',
    name: 'Hotel del Prado',
    cityArea: 'Av. Juarez & Alameda Central · CDMX',
    eraNote: '1940s Grand Icon · Alameda Frontage',
    archiveCaption: '1940s Real Photo Archive · Hotel del Prado, Mexico City',
    image: 'https://www.marylmartin.com/wp-content/uploads/2016/01/291722.jpg',
    imageFallback: '/src/assets/images/panchito_courtyard_fiesta_1796890367719.jpg',
    nightlyUsd: 145,
    nightlyMxn: 2900,
    historySummary:
      'One of Mexico City’s grandest 1940s landmarks opposite shaded Alameda Central and Palacio de Bellas Artes—celebrated across Latin America for Diego Rivera’s iconic lobby mural and glittering roof garden.',
    services: [
      'Panoramic Alameda Park suites steps from Bellas Artes',
      'Glamorous 1940s Roof Garden supper & live mariachi terrace',
      'Zero hidden resort surcharges—receipts stamped cleanly at check-in',
    ],
    panchitoTip: 'Walk straight across Av. Juarez after breakfast to hear street organs under Alameda’s ash trees.',
  },
  {
    id: 'hotel-majestic-cdmx',
    name: 'Hotel Majestic',
    cityArea: 'Zocalo Square · Centro Historico CDMX',
    eraNote: 'Opened 1937 · Historic Zocalo Corner',
    archiveCaption: '1940s Real Photo Archive · Hotel Majestic on the Zocalo, CDMX',
    image: 'https://www.marylmartin.com/wp-content/uploads/2016/01/344643.jpg',
    imageFallback: '/src/assets/images/panchito_serape_flight_1796890379760.jpg',
    nightlyUsd: 120,
    nightlyMxn: 2400,
    historySummary:
      'Built in classic colonial-revival stone right on Plaza de la Constitucion (the Zocalo), Hotel Majestic welcomed 1940s travelers with Talavera-tiled corridors and unmatched rooftop views of the Cathedral.',
    services: [
      '7th-floor Zocalo rooftop breakfast overlooking the National Palace',
      'Hand-painted Talavera courtyards & historic wrought-iron elevator',
      'Honest fixed room rates—Jose Carioca has zero jurisdiction here',
    ],
    panchitoTip: 'Watch sunset bells ring across the Zocalo from the rooftop terrace with hot chocolate in hand.',
  },
];

export type MexicoPaymentMethodId = 'cash' | 'travelers-check' | 'credit-card' | 'agency-draft';

export interface MexicoPaymentRule {
  id: MexicoPaymentMethodId;
  label: string;
  shortLabel: string;
  feeRate: number;
  ivaTaxRate: number;
  ishLodgingTaxRate: number;
  customsClearanceRate: number;
  customsFixedUsd: number;
  customsFixedMxn: number;
  panchitoRuleTitle: string;
  taxBreakdownLabel: string;
  explanation: string;
}

export const MEXICO_PAYMENT_METHODS: MexicoPaymentRule[] = [
  {
    id: 'cash',
    label: 'Cash (Mexican Pesos MXN or USD)',
    shortLabel: 'Cash (MXN / USD)',
    feeRate: 0,
    ivaTaxRate: 0.16,
    ishLodgingTaxRate: 0.035,
    customsClearanceRate: 0.015,
    customsFixedUsd: 12,
    customsFixedMxn: 240,
    panchitoRuleTitle: '16% IVA · 3.5% ISH · 1.5% Cash Customs ($12 stamp)',
    taxBreakdownLabel: '0% card fee + 1.5% currency declaration',
    explanation:
      'Paid at reception with statutory 16% Mexico IVA and 3.5% CDMX lodging tax (ISH), plus a 1.5% foreign banknote customs declaration and $12 port stamp (waived for women, kids & family tiers).',
  },
  {
    id: 'travelers-check',
    label: "Traveler's Checks (Bank Parity & Notary)",
    shortLabel: "Traveler's Checks",
    feeRate: 0.015,
    ivaTaxRate: 0.16,
    ishLodgingTaxRate: 0.035,
    customsClearanceRate: 0.02,
    customsFixedUsd: 18,
    customsFixedMxn: 360,
    panchitoRuleTitle: '16% IVA · 3.5% ISH · 2% Check Customs + 1.5% Bank ($18)',
    taxBreakdownLabel: '1.5% bank clearing + 2% negotiable customs tariff',
    explanation:
      'Includes 16% IVA, 3.5% ISH lodging tax, 1.5% Banco de Mexico check clearing, and a 2% cross-border negotiable instrument customs tariff plus $18 notary endorsement.',
  },
  {
    id: 'credit-card',
    label: 'Credit Cards (Visa, Mastercard, Amex)',
    shortLabel: 'Credit Cards',
    feeRate: 0.03,
    ivaTaxRate: 0.16,
    ishLodgingTaxRate: 0.035,
    customsClearanceRate: 0.025,
    customsFixedUsd: 15,
    customsFixedMxn: 300,
    panchitoRuleTitle: '16% IVA · 3.5% ISH · 2.5% Card Customs + 3% FX ($15)',
    taxBreakdownLabel: '3% FX processing + 2.5% cross-border customs levy',
    explanation:
      'Applies 16% IVA, 3.5% ISH hospitality tax, 3% international currency FX fee, and a 2.5% cross-border card customs import levy plus $15 registry stamp.',
  },
  {
    id: 'agency-draft',
    label: 'Prepaid Caballeros Hotel Voucher',
    shortLabel: 'Prepaid Voucher',
    feeRate: 0,
    ivaTaxRate: 0.16,
    ishLodgingTaxRate: 0.035,
    customsClearanceRate: 0.01,
    customsFixedUsd: 10,
    customsFixedMxn: 200,
    panchitoRuleTitle: '16% IVA · 3.5% ISH · 1% Consular Customs ($10)',
    taxBreakdownLabel: '0% processing + 1% pre-cleared consular customs',
    explanation:
      'Pre-cleared reservation issued between Duckburg and Mexico City: carries standard 16% IVA, 3.5% ISH lodging tax, and a reduced 1% consular customs clearance plus $10 manifest stamp.',
  },
];

export interface MexicoBirdSurcharge {
  id: string;
  label: string;
  feeUsd: number;
  feeMxn: number;
  category: string;
  zeExcuse: string;
  defaultActive: boolean;
}

export const MEXICO_BIRD_SURCHARGES: MexicoBirdSurcharge[] = [
  {
    id: 'beak-sombrero-fit',
    label: 'Custom Beak-Clearance Sombrero Notch',
    feeUsd: 38,
    feeMxn: 760,
    category: 'Headwear Gouge',
    zeExcuse:
      'Standard Jalisco sombreros don’t fit a Duckburg duck bill without Ze’s special scissor notch (actually funds Ze’s afternoon churros).',
    defaultActive: true,
  },
  {
    id: 'webbed-trajinera-wax',
    label: 'Webbed-Foot Non-Slip Boat Floor Wax',
    feeUsd: 44,
    feeMxn: 880,
    category: 'Canal Navigation',
    zeExcuse:
      'Mandatory polish so webbed duck feet don’t squeak across Xochimilco trajineras or Lake Patzcuaro canoes during mariachi encores.',
    defaultActive: true,
  },
  {
    id: 'serape-feather-static',
    label: 'Flying Serape Anti-Feather-Static Tax',
    feeUsd: 55,
    feeMxn: 1100,
    category: 'Aerial Plumage',
    zeExcuse:
      'Covers emergency plumage smoothing after Panchito loops his magic carpet at 6,000 feet over Mexico City’s snow-capped volcanoes.',
    defaultActive: true,
  },
  {
    id: 'ze-hammock-telegraph',
    label: 'Ze’s Cross-Border Hammock Telegraph Fee',
    feeUsd: 42,
    feeMxn: 840,
    category: 'Pure Laziness',
    zeExcuse:
      'Since Mexican hotels refuse Ze’s markups at reception, Ze charges extra just for leaning out of his Rio hammock to phone Panchito.',
    defaultActive: true,
  },
  {
    id: 'quack-mariachi-translation',
    label: 'Quack-to-Mariachi Acoustic Translation',
    feeUsd: 32,
    feeMxn: 640,
    category: 'Musical Diplomacy',
    zeExcuse:
      'Interpreter fee whenever a Duckburg duck starts quacking off-beat while Veracruz trumpeters play La Sandunga.',
    defaultActive: false,
  },
  {
    id: 'scrooge-dime-xray',
    label: 'Anti-Scrooge-Dime Tailfeather Inspection',
    feeUsd: 49,
    feeMxn: 980,
    category: 'Duckburg Customs',
    zeExcuse:
      'Baggage check ensuring Duckburg birds aren’t sneaking Uncle Scrooge’s #1 dime inside their plumage to dodge cash fares.',
    defaultActive: false,
  },
];

export const DEFAULT_MEXICO_BIRD_FEE_IDS: string[] = MEXICO_BIRD_SURCHARGES.filter(
  (item) => item.defaultActive
).map((item) => item.id);

export interface YucatanLodge {
  id: string;
  name: string;
  tierLabel: string;
  location: string;
  nightlyUsd: number;
  nightlyMxn: number;
  image: string;
  imageAlt: string;
  summary: string;
  amenities: string[];
  zeMarkupNote: string;
}

export const YUCATAN_LODGES: YucatanLodge[] = [
  {
    id: 'yucatan-mayaland',
    name: 'Mayaland Hotel & Jungle Bungalows',
    tierLabel: 'Heritage Jungle Hotel',
    location: 'Chichen Itza Private Gate · Yucatan',
    nightlyUsd: 175,
    nightlyMxn: 3500,
    image: '/src/assets/images/mexico_yucatan_jungle_lodge_1796912822317.jpg',
    imageAlt: 'Palm-thatched Yucatan jungle bungalow with wooden porch hammock surrounded by tropical gardens',
    summary:
      'Founded in 1923 right beside Chichen Itza’s Observatory, offering carved mahogany bungalows, shaded pools, and sunrise footpath access before tour buses arrive.',
    amenities: [
      'Hand-woven Yucatecan veranda hammocks & mosquito-netted suites',
      'Private garden gate straight into Chichen Itza archaeological grounds',
      'Poolside cochinita pibil supper & Maya stargazing terrace',
    ],
    zeMarkupNote: 'Scrooge complains the hammock is too comfortable; Ze adds a "Jungle Comfort Inspection" fee.',
  },
  {
    id: 'yucatan-hacienda-uxmal',
    name: 'Hacienda Uxmal Plantation & Lodge',
    tierLabel: 'Historic Rainforest Lodge',
    location: 'Puuc Hills · Across from Uxmal Ruins',
    nightlyUsd: 155,
    nightlyMxn: 3100,
    image: '/src/assets/images/mexico_mayan_chichen_itza_1796912822317.jpg',
    imageAlt: 'Yucatan jungle sunrise view over ancient Mayan stone ruins and dense rainforest canopy',
    summary:
      'A classic stone plantation lodge framed by citrus groves and hand-painted Yucatecan tiles—steps from Uxmal’s Pyramid of the Magician.',
    amenities: [
      'Wrap-around colonial limestone arcades & organic orange orchard',
      'Guided dawn Land Rover excursions to Kabah & Sayil Puuc sites',
      'Cool limestone courtyard pool ideal after jungle canopy hikes',
    ],
    zeMarkupNote: 'Donald loves the orange juice here until Ze charges $12 per ice cube.',
  },
  {
    id: 'yucatan-casa-cenote',
    name: 'Casa Cenote Bamboo Jungle Cabanas',
    tierLabel: 'Rustic Eco-Lodge / Rest House',
    location: 'Coba–Tulum Jungle Corridor',
    nightlyUsd: 88,
    nightlyMxn: 1760,
    image: '/src/assets/images/mexico_yucatan_cenote_coba_1796912822130.jpg',
    imageAlt: 'Turquoise limestone cenote tucked beneath jungle vines near rustic Yucatan eco-cabanas',
    summary:
      'Budget-friendly rustic timber cabanas tucked deep beneath ceiba trees beside emerald cenotes—complete with lantern walkways and morning toucan calls.',
    amenities: [
      'Open-air palapa bunk & hammock cabanas beside freshwater cenotes',
      'Complimentary Coba jungle trail bicycles & waterproof flashlights',
      'Campfire lime soup & handmade corn tortilla breakfasts',
    ],
    zeMarkupNote: 'Lowest base rate in the jungle—so Ze doubles down on Duckburg bird tariffs!',
  },
];

export interface YucatanActivity {
  id: string;
  title: string;
  location: string;
  duration: string;
  priceUsd: number;
  priceMxn: number;
  description: string;
  defaultActive: boolean;
}

export const YUCATAN_ACTIVITIES: YucatanActivity[] = [
  {
    id: 'yuc-sunrise-chichen',
    title: 'Dawn El Castillo & Observatory Astronomer Walk',
    location: 'Chichen Itza',
    duration: '3.5 hrs',
    priceUsd: 65,
    priceMxn: 1300,
    description:
      'Beat the midday heat with an archaeologist guide decoding the equinox serpent shadow and Maya star alignments.',
    defaultActive: true,
  },
  {
    id: 'yuc-cenote-swim',
    title: 'Sacred Limestone Cenote Plunge & Vine Swing',
    location: 'Ik Kil & Yokdzonot',
    duration: '2.5 hrs',
    priceUsd: 45,
    priceMxn: 900,
    description:
      'Swim in crystal emerald subterranean water surrounded by 80-foot hanging banyan roots and singing cave swallows.',
    defaultActive: true,
  },
  {
    id: 'yuc-coba-canopy',
    title: 'Coba Nohoch Mul Climb & Spider-Monkey Bike Trail',
    location: 'Coba Jungle',
    duration: '4 hrs',
    priceUsd: 55,
    priceMxn: 1100,
    description:
      'Pedal ancient Maya white-limestone sacbe causeways under mahogany canopy to summit the tallest Yucatan pyramid.',
    defaultActive: false,
  },
  {
    id: 'yuc-nocturnal-jaguar',
    title: 'Nocturnal Toucan, Motmot & Maya Firelight Safari',
    location: 'Puuc & Sian Ka’an Edge',
    duration: '3 hrs',
    priceUsd: 75,
    priceMxn: 1500,
    description:
      'Lantern-guided twilight trek spotting keel-billed toucans, kinkajous, and limestone carvings under dark jungle skies.',
    defaultActive: false,
  },
];

export const DEFAULT_YUCATAN_ACTIVITY_IDS: string[] = YUCATAN_ACTIVITIES.filter(
  (item) => item.defaultActive
).map((item) => item.id);

export type DuckburgGuestId =
  | 'donald'
  | 'scrooge'
  | 'daisy'
  | 'nephews'
  | 'goofy-max'
  | 'mickey-minnie-nephews'
  | 'standard';

export type DuckburgRateCategory = 'gouge' | 'women-children' | 'family';

export interface DuckburgGuestFeeItem {
  id: string;
  label: string;
  feeUsd: number;
  feeMxn: number;
  excuse: string;
}

export interface DuckburgGuestProfile {
  id: DuckburgGuestId;
  rateCategory: DuckburgRateCategory;
  name: string;
  shortLabel: string;
  subtitle: string;
  partyComposition: string;
  recommendedPartySize: number;
  zeMarkupRate: number;
  zeMarkupLabel: string;
  zeGreeting: string;
  formulaNote: string;
  birdTariffsWaived: boolean;
  hotelCustomsFeeUsd: number;
  hotelCustomsFeeMxn: number;
  hotelCustomsLabel: string;
  includedPerks: string[];
  exclusiveFees: DuckburgGuestFeeItem[];
}

export const DUCKBURG_GUEST_PROFILES: DuckburgGuestProfile[] = [
  {
    id: 'daisy',
    rateCategory: 'women-children',
    name: 'Daisy Duck',
    shortLabel: 'Daisy Duck (Women)',
    subtitle: 'Women’s Courtesy Rate · Chivalry Tier',
    partyComposition: '1 Adult Lady Traveler',
    recommendedPartySize: 1,
    zeMarkupRate: -0.15,
    zeMarkupLabel: '-15% Women’s Courtesy Discount (Ze Bird Tariffs Waived)',
    zeGreeting:
      '"Enchanté, Senhora Daisy! Rio and Mexico offer a charming 15% ladies’ courtesy discount—zero clumsy bird tariffs on my watch!"',
    formulaNote:
      '(Base Tour + Lodge + Activities) × 0.85 Ladies’ Courtesy Rate ($0 Ze Bird Gouge)',
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    hotelCustomsFeeMxn: 0,
    hotelCustomsLabel: 'Ladies’ Courtesy Customs Pass ($0 character border fee)',
    includedPerks: [
      '15% courtesy discount applied across Brazil & Mexico tour packages',
      'Complimentary lavender hair-bow humidity care & shaded plaza cafe seating',
      'All Ze Duckburg bird surcharges automatically waived ($0)',
    ],
    exclusiveFees: [],
  },
  {
    id: 'nephews',
    rateCategory: 'women-children',
    name: 'Huey, Dewey & Louie',
    shortLabel: 'Huey, Dewey & Louie (Kids)',
    subtitle: 'Children’s Youth Rate · Junior Woodchucks (3 Kids)',
    partyComposition: '3 Child Travelers (Ages 8–11)',
    recommendedPartySize: 3,
    zeMarkupRate: -0.35,
    zeMarkupLabel: '-35% Junior Woodchucks Youth Discount (Bird Tariffs Waived)',
    zeGreeting:
      '"Welcome, little Junior Woodchucks! Three kids under twelve travel 35% off—just promise not to tell Uncle Donald I waived my bird fees!"',
    formulaNote:
      '(Base Tour × 3 Kids + Lodge + Activities) × 0.65 Children’s Youth Rate ($0 Gouge)',
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    hotelCustomsFeeMxn: 0,
    hotelCustomsLabel: 'Junior Woodchucks Youth Exemption ($0 character customs fee)',
    includedPerks: [
      '35% children’s discount for all three nephews across Brazil & Mexico excursions',
      'Youth cenote life-vests, Junior Woodchucks pyramid stamp & churro vouchers',
      'Zero Ze adult bird surcharges—strictly honest youth billing',
    ],
    exclusiveFees: [],
  },
  {
    id: 'goofy-max',
    rateCategory: 'family',
    name: 'Goofy & Son Max',
    shortLabel: 'Goofy & Max (Family)',
    subtitle: 'Father & Son Family Bundle · 2 Travelers',
    partyComposition: '1 Adult Parent + 1 Son (Goofy & Max Goof)',
    recommendedPartySize: 2,
    zeMarkupRate: -0.22,
    zeMarkupLabel: '-22% Father-Son Family Bundle (All Gouge Fees Waived)',
    zeGreeting:
      '"Hyuck! Bienvenidos Goofy and young Max! Father-and-son road trippers save 22% with adjoining jungle hammocks and fishing gear!"',
    formulaNote:
      '(Base Tour × 2 + Lodge + Activities) × 0.78 Father-Son Family Bundle Rate',
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    hotelCustomsFeeMxn: 0,
    hotelCustomsLabel: 'Family Road-Trip Customs Pass ($0 character customs fee)',
    includedPerks: [
      '22% combined family savings covering Goofy and his son Max',
      'Adjoining veranda hammocks, Lake Patzcuaro trout rods & Coba canopy trail bikes',
      'All Ze avian surcharges waived for Duckburg dog companions',
    ],
    exclusiveFees: [],
  },
  {
    id: 'mickey-minnie-nephews',
    rateCategory: 'family',
    name: 'Mickey, Minnie, Morty & Ferdie',
    shortLabel: 'Mickey Family Quartet (4)',
    subtitle: 'Early Shorts Mouse Family Pack · 2 Adults + 2 Nephews',
    partyComposition: 'Mickey, Minnie & Two Mouse Nephews (Morty & Ferdie)',
    recommendedPartySize: 4,
    zeMarkupRate: -0.28,
    zeMarkupLabel: '-28% Classic 1930s Mouse Family Quartet Pack (0% Gouge)',
    zeGreeting:
      '"Senhor Mickey, Dona Minnie, and little Morty & Ferdie! Our classic 1930s studio family pack saves 28% with VIP courtesy from Rio to Yucatan!"',
    formulaNote:
      '(Base Tour × 4 + Lodge + Activities) × 0.72 Classic Mouse Family Quartet Rate',
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    hotelCustomsFeeMxn: 0,
    hotelCustomsLabel: 'VIP Quartet Consular Pass ($0 character customs fee)',
    includedPerks: [
      '28% combined family discount blending Minnie’s ladies rate & Morty/Ferdie kids rates',
      'Connecting historic suites in 1940s CDMX, Copacabana Palace & Mayaland Bungalows',
      'Complimentary 1934 Steamboat & Xochimilco family canal lantern tour',
    ],
    exclusiveFees: [],
  },
  {
    id: 'donald',
    rateCategory: 'gouge',
    name: 'Donald Duck',
    shortLabel: 'Donald Duck (+18%)',
    subtitle: 'Sailor Suit & Short-Temper Tier',
    partyComposition: '1 Adult Duck Traveler',
    recommendedPartySize: 1,
    zeMarkupRate: 0.18,
    zeMarkupLabel: '+18% "Put It On Uncle Scrooge’s Tab" Deferral Fee',
    zeGreeting:
      '"Aha, Donald! Come on down to Yucatan—just sign these three tiny duck-friendly waivers before we leave the cenote!"',
    formulaNote:
      '(Base Tour + Yucatan Lodge + Activities + Bird Tariffs + Donald Fees) × 1.18 Ze Deferral Rate',
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 34,
    hotelCustomsFeeMxn: 680,
    hotelCustomsLabel: 'Sailor Customs Surety & Hotel Concierge Bond ($34/guest)',
    includedPerks: [
      'Deferred tab invoicing straight to Duckburg (with +18% convenience gouge)',
    ],
    exclusiveFees: [
      {
        id: 'donald-sailor-press',
        label: 'Sailor-Suit Yucatan Humidity Pressing Tax',
        feeUsd: 35,
        feeMxn: 700,
        excuse:
          'Mandatory starching so Donald’s blue sailor collar doesn’t droop in 92% rainforest humidity.',
      },
      {
        id: 'donald-pyramid-tantrum',
        label: 'Pyramid Echo Temper-Tantrum Acoustic Deposit',
        feeUsd: 48,
        feeMxn: 960,
        excuse:
          'Refundable* (*never refunded) deposit in case Donald loses his temper clapping at El Castillo’s echo.',
      },
      {
        id: 'donald-cenote-splash',
        label: 'Emergency Cenote Duck-Splash Dry-Feather Fee',
        feeUsd: 39,
        feeMxn: 780,
        excuse:
          'Covers dry palm towels after Donald cannonballs straight into a sacred Maya cenote.',
      },
    ],
  },
  {
    id: 'scrooge',
    rateCategory: 'gouge',
    name: 'Scrooge McDuck',
    shortLabel: 'Scrooge McDuck (+35%)',
    subtitle: 'Money Bin Billionaire Gouge Tier',
    partyComposition: '1 Billionaire Duck Traveler',
    recommendedPartySize: 1,
    zeMarkupRate: 0.35,
    zeMarkupLabel: '+35% "Money Bin Gold Bullion Counting" Surcharge',
    zeGreeting:
      '"Senhor Scrooge! For Duckburg’s richest duck, every Mayan stone gets the deluxe VIP emerald rate—no #1 dime discounts!"',
    formulaNote:
      '(Base Tour + Yucatan Lodge + Activities + Bird Tariffs + Scrooge VIP Fees) × 1.35 Billionaire Rate',
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 115,
    hotelCustomsFeeMxn: 2300,
    hotelCustomsLabel: 'Armored Gold Bullion & #1 Dime Customs Escort ($115/guest)',
    includedPerks: [
      'Armored luggage escort from Copacabana & Merida to Money Bin vault crates',
    ],
    exclusiveFees: [
      {
        id: 'scrooge-tophat-wind',
        label: 'Golden Top-Hat Pyramid Wind-Resistance Levy',
        feeUsd: 145,
        feeMxn: 2900,
        excuse:
          'Aerodynamic clearance charge whenever Scrooge climbs Nohoch Mul wearing his tall black top hat and spats.',
      },
      {
        id: 'scrooge-moneysack-cenote',
        label: 'Armored Money-Sack Cenote Buoyancy Insurance',
        feeUsd: 220,
        feeMxn: 4400,
        excuse:
          'Extra canoe floatation plank so Scrooge’s heavy canvas bags of Klondike gold coins stay dry.',
      },
      {
        id: 'scrooge-dime-audit',
        label: 'Number-One-Dime Mayan Calendar Authenticity Audit',
        feeUsd: 185,
        feeMxn: 3700,
        excuse:
          'Specialist inspection verifying Scrooge isn’t trading his 1875 dime for the entire Chichen Itza ball court.',
      },
      {
        id: 'scrooge-vip-hammock',
        label: 'Ze’s VIP Siesta Hammock Carrying Tariff',
        feeUsd: 120,
        feeMxn: 2400,
        excuse:
          'Ze charges Scrooge executive concierge overtime for supervising Yucatan shade trees from a hammock.',
      },
    ],
  },
  {
    id: 'standard',
    rateCategory: 'gouge',
    name: 'Regular Duckburg Bird',
    shortLabel: 'Standard Duckburg',
    subtitle: 'Standard Adult Traveler Rate',
    partyComposition: '1 Standard Adult Guest',
    recommendedPartySize: 1,
    zeMarkupRate: 0,
    zeMarkupLabel: '0% Celebrity Multiplier (Standard Bird Tariffs Only)',
    zeGreeting:
      '"No billionaire money bin? No problem, amigo—just pay Ze’s modest feather-and-beak surcharges below!"',
    formulaNote:
      'Base Tour + Yucatan Lodge + Selected Activities + Toggleable Duckburg Bird Tariffs',
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 18,
    hotelCustomsFeeMxn: 360,
    hotelCustomsLabel: 'Standard Duckburg Tourist Customs Entry Stamp ($18/guest)',
    includedPerks: [
      'Standard published itinerary fare without celebrity multipliers',
    ],
    exclusiveFees: [],
  },
];

export interface MexicoHotelBillBreakdown {
  roomBase: number;
  characterRoomAdjustment: number;
  adjustedRoomSubtotal: number;
  ivaTax: number;
  ishLodgingTax: number;
  paymentProcessingFee: number;
  paymentCustomsDuty: number;
  paymentCustomsFixed: number;
  characterCustomsFee: number;
  totalTaxesAndCustoms: number;
  grandTotal: number;
}

export function calculateMexicoHotelBill(params: {
  nightlyRate: number;
  nights: number;
  paymentMethod: MexicoPaymentRule;
  guestProfile: DuckburgGuestProfile;
  partySize: number;
  customsFixedInCurrency: number;
  characterCustomsPerGuestInCurrency: number;
}): MexicoHotelBillBreakdown {
  const {
    nightlyRate,
    nights,
    paymentMethod,
    guestProfile,
    partySize,
    customsFixedInCurrency,
    characterCustomsPerGuestInCurrency,
  } = params;

  const roomBase = nightlyRate * nights;
  const characterRoomAdjustment = Math.round(roomBase * guestProfile.zeMarkupRate);
  const adjustedRoomSubtotal = roomBase + characterRoomAdjustment;

  const ivaTax = Math.round(adjustedRoomSubtotal * paymentMethod.ivaTaxRate);
  const ishLodgingTax = Math.round(
    adjustedRoomSubtotal * paymentMethod.ishLodgingTaxRate
  );
  const paymentProcessingFee = Math.round(
    adjustedRoomSubtotal * paymentMethod.feeRate
  );
  const paymentCustomsDuty = Math.round(
    adjustedRoomSubtotal * paymentMethod.customsClearanceRate
  );
  const paymentCustomsFixed = guestProfile.birdTariffsWaived
    ? 0
    : customsFixedInCurrency;
  const characterCustomsFee = characterCustomsPerGuestInCurrency * partySize;

  const totalTaxesAndCustoms =
    ivaTax +
    ishLodgingTax +
    paymentProcessingFee +
    paymentCustomsDuty +
    paymentCustomsFixed +
    characterCustomsFee;

  const grandTotal = adjustedRoomSubtotal + totalTaxesAndCustoms;

  return {
    roomBase,
    characterRoomAdjustment,
    adjustedRoomSubtotal,
    ivaTax,
    ishLodgingTax,
    paymentProcessingFee,
    paymentCustomsDuty,
    paymentCustomsFixed,
    characterCustomsFee,
    totalTaxesAndCustoms,
    grandTotal,
  };
}

export type MexicoFlightId = 'flight-mex' | 'flight-cun' | 'flight-gdl' | 'flight-ver';
export type MexicoCabinId = 'economy' | 'plus' | 'first';

export interface MexicoAirlineRoute {
  id: MexicoFlightId;
  airportCode: 'MEX' | 'CUN' | 'GDL' | 'VER';
  cityName: string;
  airportName: string;
  airlineName: string;
  flightCode: string;
  aircraft: string;
  duration: string;
  frequency: string;
  wingConnection: string;
  linkedMexicoDestinationId: string;
  baseFareUsd: number;
  baseFareMxn: number;
  duckburgTaxUsd: number;
  duckburgTaxMxn: number;
  tuaAirportFeeUsd: number;
  tuaAirportFeeMxn: number;
  fuelNavigationUsd: number;
  fuelNavigationMxn: number;
  carrierImage: string;
  carrierImageAlt: string;
  approachImage: string;
  approachImageAlt: string;
  approachHeadline: string;
  approachViewNote: string;
}

export interface MexicoCabinClass {
  id: MexicoCabinId;
  label: string;
  shortLabel: string;
  addonUsd: number;
  addonMxn: number;
  perks: string;
  includesCheckedBag: boolean;
}

export const MEXICO_AIRLINE_IMAGES = {
  inFlightCarrier: '/src/assets/images/mexico_airline_duckburg_carrier_1796976510859.jpg',
  terminalFleet: '/src/assets/images/mexico_airline_terminal_fleet_1796976509577.jpg',
} as const;

export const MEXICO_CABIN_CLASSES: MexicoCabinClass[] = [
  {
    id: 'economy',
    label: 'Window On-Approach Economy',
    shortLabel: 'Window Economy',
    addonUsd: 0,
    addonMxn: 0,
    perks: 'Guaranteed window seat for aerial city approach + 10kg carry-on bag',
    includesCheckedBag: false,
  },
  {
    id: 'plus',
    label: 'Caballeros Plus (Extra Legroom)',
    shortLabel: 'Caballeros Plus',
    addonUsd: 95,
    addonMxn: 1900,
    perks: 'Extra legroom window row, Zone 1 Duckburg boarding & 1st checked bag free',
    includesCheckedBag: true,
  },
  {
    id: 'first',
    label: 'Serape Premier First Class',
    shortLabel: 'Premier First',
    addonUsd: 240,
    addonMxn: 4800,
    perks: 'Wide recliner suite, hot Mexican breakfast, 2 checked bags & lounge access',
    includesCheckedBag: true,
  },
];

export const MEXICO_CHECKED_BAG_FEE = {
  usd: 30,
  mxn: 600,
  label: 'Checked Suitcase / Hardshell Sombrero Case (23kg)',
} as const;

export const MEXICO_AIRLINE_ROUTES: MexicoAirlineRoute[] = [
  {
    id: 'flight-mex',
    airportCode: 'MEX',
    cityName: 'Mexico City (CDMX)',
    airportName: 'Aeropuerto Internacional Benito Juarez',
    airlineName: 'Aeromexico',
    flightCode: 'AM 412',
    aircraft: 'Boeing 737 MAX 9',
    duration: '4h 55m Direct',
    frequency: '3 Daily from Duckburg (DBK)',
    wingConnection: 'Wing 02 · Aztec & CDMX Landmarks',
    linkedMexicoDestinationId: 'mexico-cdmx',
    baseFareUsd: 340,
    baseFareMxn: 6800,
    duckburgTaxUsd: 28,
    duckburgTaxMxn: 560,
    tuaAirportFeeUsd: 54,
    tuaAirportFeeMxn: 1080,
    fuelNavigationUsd: 36,
    fuelNavigationMxn: 720,
    carrierImage: MEXICO_AIRLINE_IMAGES.inFlightCarrier,
    carrierImageAlt:
      'Aeromexico commercial jetliner flying from Duckburg Airport past snow-capped Mexican volcanoes at golden hour',
    approachImage: '/src/assets/images/mexico_approach_cdmx_1796976509462.jpg',
    approachImageAlt:
      'Aerial On Approach view from passenger airplane window descending into Mexico City over Paseo de la Reforma, Chapultepec Park, and Popocatepetl volcano',
    approachHeadline: 'On Approach to Mexico City (MEX) from the air',
    approachViewNote:
      'Port-side descent directly across Chapultepec Castle, Paseo de la Reforma, and snow-capped Popocatepetl before touching down at Terminal 2.',
  },
  {
    id: 'flight-cun',
    airportCode: 'CUN',
    cityName: 'Cancun & Yucatan Riviera',
    airportName: 'Cancun International Airport (Gateway to Chichen Itza & Tulum)',
    airlineName: 'Aeromexico Maya',
    flightCode: 'AM 580',
    aircraft: 'Boeing 787-8 Dreamliner',
    duration: '4h 30m Direct',
    frequency: '2 Daily from Duckburg (DBK)',
    wingConnection: 'Wing 03 · Yucatan Mayan Jungle',
    linkedMexicoDestinationId: 'mexico-mayan-chichen',
    baseFareUsd: 385,
    baseFareMxn: 7700,
    duckburgTaxUsd: 28,
    duckburgTaxMxn: 560,
    tuaAirportFeeUsd: 58,
    tuaAirportFeeMxn: 1160,
    fuelNavigationUsd: 39,
    fuelNavigationMxn: 780,
    carrierImage: MEXICO_AIRLINE_IMAGES.terminalFleet,
    carrierImageAlt:
      'Aeromexico and Volaris commercial jets docked at sunlit Mexico international boarding gates with mountain horizon',
    approachImage: '/src/assets/images/mexico_approach_yucatan_1796976509252.jpg',
    approachImageAlt:
      'Aerial On Approach view from airplane window descending over Cancun turquoise Caribbean coral reefs and emerald Yucatan Mayan rainforest canopy',
    approachHeadline: 'On Approach to Cancun & Yucatan Peninsula (CUN) from the air',
    approachViewNote:
      'Sweep over turquoise Caribbean barrier reefs, Nichupte Lagoon, and the vast emerald Yucatan canopy leading straight toward Chichen Itza and Coba.',
  },
  {
    id: 'flight-gdl',
    airportCode: 'GDL',
    cityName: 'Guadalajara & Jalisco',
    airportName: 'Miguel Hidalgo y Costilla International Airport',
    airlineName: 'Aeromexico / Volaris Express',
    flightCode: 'AM 240',
    aircraft: 'Airbus A320neo',
    duration: '4h 40m Direct',
    frequency: '2 Daily from Duckburg (DBK)',
    wingConnection: 'Wing 01 · Spanish Colonial & Panchito Roots',
    linkedMexicoDestinationId: 'mexico-colonial-guanajuato',
    baseFareUsd: 320,
    baseFareMxn: 6400,
    duckburgTaxUsd: 28,
    duckburgTaxMxn: 560,
    tuaAirportFeeUsd: 49,
    tuaAirportFeeMxn: 980,
    fuelNavigationUsd: 34,
    fuelNavigationMxn: 680,
    carrierImage: MEXICO_AIRLINE_IMAGES.terminalFleet,
    carrierImageAlt:
      'Mexican commercial fleet including Aeromexico and Volaris airliners lined up on sunlit terminal tarmac',
    approachImage: '/src/assets/images/mexico_approach_guadalajara_1796976510080.jpg',
    approachImageAlt:
      'Aerial On Approach view from airplane window looking down on Guadalajara Cathedral twin spires, terracotta plazas, and Sierra Madre mountains',
    approachHeadline: 'On Approach to Guadalajara & Jalisco (GDL) from the air',
    approachViewNote:
      'Glide past the Sierra Madre highlands straight above Guadalajara Cathedral’s golden twin spires and historic Plaza de Armas.',
  },
  {
    id: 'flight-ver',
    airportCode: 'VER',
    cityName: 'Veracruz Colonial Port',
    airportName: 'General Heriberto Jara International Airport',
    airlineName: 'Aeromexico Connect',
    flightCode: 'AM 718',
    aircraft: 'Embraer E190 Regional Jet',
    duration: '5h 15m Express',
    frequency: 'Daily Gulf Charter from Duckburg (DBK)',
    wingConnection: 'Wing 01 · Spanish Colonial Gulf Coast',
    linkedMexicoDestinationId: 'mexico-veracruz',
    baseFareUsd: 355,
    baseFareMxn: 7100,
    duckburgTaxUsd: 28,
    duckburgTaxMxn: 560,
    tuaAirportFeeUsd: 46,
    tuaAirportFeeMxn: 920,
    fuelNavigationUsd: 37,
    fuelNavigationMxn: 740,
    carrierImage: MEXICO_AIRLINE_IMAGES.inFlightCarrier,
    carrierImageAlt:
      'Aeromexico Connect jetliner banking above golden clouds toward Veracruz Gulf Coast',
    approachImage: '/src/assets/images/mexico_approach_veracruz_1796976512868.jpg',
    approachImageAlt:
      'Aerial On Approach view from airplane window descending over Veracruz Gulf harbor, San Juan de Ulua stone sea fortress, and palm Malecon',
    approachHeadline: 'On Approach to Veracruz Port (VER) from the air',
    approachViewNote:
      'Low banking turn over the turquoise Gulf harbor showcasing 1565 San Juan de Ulua fortress and palm-lined Malecon boardwalk.',
  },
];

export type RochaVazBusinessId =
  | 'anacozeca'
  | 'banco-rocha-vaz'
  | 'iate-clube'
  | 'construtora-mansao'
  | 'fazendas-cafe'
  | 'joalheria-galerias'
  | 'imprensa-tele-vaz';

export interface RochaVazBusiness {
  id: RochaVazBusinessId;
  name: string;
  shortLabel: string;
  sector: string;
  comicSource: string;
  summary: string;
  agencyPerkTitle: string;
  agencyPerkDetail: string;
  addonUsd: number;
  zeWarningNote: string;
}

export const ROCHA_VAZ_IMAGES = {
  formalCutout: '/assets/aistudio/image_b327cdf8.png',
  parlorStern: '/assets/aistudio/image_de0be204.png',
  miniposterGroup: '/assets/aistudio/image_0ba6fd7b.png',
} as const;

export const ROCHA_VAZ_ASSOCIATE_PROFILE = {
  fullName: 'Senhor Rocha Vaz',
  aliases: 'Toucão Milionário · Secret Chief of ANACOZECA',
  roleTitle: 'Senior Business Associate & Capital Patron (Rio & São Paulo)',
  familyRelation: 'Father of Rosinha (Maria Vaz) · Stern Future Father-in-Law to Zé Carioca',
  estateAddress: 'Alto Rio Estate (bordering Vila Xurupita), Rio de Janeiro',
  summary:
    'In classic Brazilian Zé Carioca comics from Editora Abril, millionaire tycoon Senhor Rocha Vaz is the towering pillar of Rio high society—and the ever-suspicious father of Rosinha Vaz. While Rocha Vaz constantly tries to protect his fortune from Zé’s café tabs and borrow-schemes (with the help of butler Alberto and fierce guard dog Átila), his vast corporate empire quietly underwrites the agency’s cash-settlement standards, Guanabara yacht charters, and gourmet coffee lounges.',
  householdAllies: [
    {
      name: 'Rosinha (Maria Vaz)',
      role: 'Daughter & Society Heir',
      note: 'Zé Carioca’s charming girlfriend and broadcast correspondent who keeps peace between Vila Xurupita and the mansion.',
    },
    {
      name: 'Átila',
      role: 'Estate Guard Dog',
      note: 'Famous fierce hound trained to chase Zé off the lawn—VIP agency vouchers grant automatic Átila-Cleared gate passage.',
    },
    {
      name: 'Alberto',
      role: 'Chief Mansion Butler',
      note: 'Impeccable majordomo who announces arrivals, guards the silver ledger, and serves Rocha Vaz’s private estate roast.',
    },
    {
      name: 'Granolino da Rocha Vaz & Zé Galo',
      role: 'São Paulo Twin & Society Rival',
      note: 'Twin brother Granolino handles Paulista capital ties, while suited rival Zé Galo competes for Rosinha’s gala invitations.',
    },
  ],
} as const;

export const ROCHA_VAZ_BUSINESSES: RochaVazBusiness[] = [
  {
    id: 'anacozeca',
    name: 'ANACOZECA Credit & Debt Bureau',
    shortLabel: 'ANACOZECA Seal',
    sector: 'Collections & Cash Clearinghouse',
    comicSource: 'Zé Carioca #1760 ("O Chefe da ANACOZECA!", 1985 · Gérson L. Teixeira & Ivan Saidenberg)',
    summary:
      'Associação Nacional dos Cobradores do Zé Carioca—the infamous creditors guild whose masked mastermind was unmasked as Senhor Rocha Vaz himself, keeping tabs on every unpaid cafezinho and tailors slip in Rio.',
    agencyPerkTitle: 'ANACOZECA "Quitação Total" Zero-IOU Clearance Stamp',
    agencyPerkDetail:
      'Certifies your booking is paid in hard currency—protecting your party from surprise collectors at Copacabana boardwalk cafés.',
    addonUsd: 0,
    zeWarningNote:
      'Ze whispers: "If Uncle Scrooge tries paying with a single 1910 dime, ANACOZECA locks the lobby revolving doors!"',
  },
  {
    id: 'banco-rocha-vaz',
    name: 'Banco & Cofres Rocha Vaz S.A.',
    shortLabel: 'Banco Rocha Vaz',
    sector: 'Private Banking & Currency Vaults',
    comicSource: 'Editora Abril High-Society Comic Runs · Rio & São Paulo Vault Plots',
    summary:
      'Rocha Vaz’s armored banking syndicate and private gold vaults linking Rio’s Avenida Rio Branco with twin brother Granolino’s São Paulo industrial ledgers.',
    agencyPerkTitle: 'Locked USD/BRL Treasury Rate & Cash-Vault Escort',
    agencyPerkDetail:
      'Locks our fixed USD-to-BRL conversion across hotel and rail transfers with zero middleman wire markups.',
    addonUsd: 0,
    zeWarningNote:
      'Senhor Rocha Vaz insists Nestor audits every bank slip twice before coffee is poured.',
  },
  {
    id: 'iate-clube',
    name: 'Iate Clube & Frota Náutica Rocha Vaz',
    shortLabel: 'Guanabara Yacht Club',
    sector: 'Private Yachts & Harbor Galas',
    comicSource: 'Zé Carioca #2039 ("Ano-Novo a Bordo" · Arthur Faria Jr. & Gustavo Machado)',
    summary:
      'His prized white-hulled Guanabara Bay motor yacht and private Urca pier dock—setting for Rio’s most exclusive New Year’s Eve parties where Zé and rival Zé Galo always try to crash the guest list.',
    agencyPerkTitle: 'Guanabara Sunset Yacht & Sugarloaf Harbor Charter',
    agencyPerkDetail:
      'Adds a private 3-hour evening deck cruise past Urca, Ilha Fiscal, and Sugarloaf Mountain with chilled guaraná service.',
    addonUsd: 140,
    zeWarningNote:
      'Keep Donald away from the anchor winch and Pedrao’s surdo drums safely on the aft deck!',
  },
  {
    id: 'construtora-mansao',
    name: 'Construtora Rocha Vaz & Alto Rio Estates',
    shortLabel: 'Alto Rio Estate Tea',
    sector: 'Luxury Real Estate & Mansions',
    comicSource: 'Renato Canini & Saidenberg Classic Mansion Strips · Zé Carioca #2068',
    summary:
      'Builder of coastal palacetes and high-society terraces perched directly above Vila Xurupita—patrolled daily by butler Alberto and guard hound Átila.',
    agencyPerkTitle: '"Átila-Cleared" Butler Alberto Garden Tea & Skyline Terrace',
    agencyPerkDetail:
      'Grants formal afternoon tea and panoramic Sugarloaf terrace access with Átila safely on a silk velvet leash.',
    addonUsd: 65,
    zeWarningNote:
      'Mandatory dressed trousers & combed feathers required—Átila sniffs out IOUs from forty paces.',
  },
  {
    id: 'fazendas-cafe',
    name: 'Fazendas & Usinas Rocha Vaz (Serra & Mantiqueira)',
    shortLabel: 'Estate Coffee Roast',
    sector: 'Plantations & Export Coffee Holdings',
    comicSource: 'Country Estate Weekends & Rail Freight Comics',
    summary:
      'Scenic highland coffee estates supplying Rio’s finest silver-service salons and coastal rail dining cars.',
    agencyPerkTitle: 'Complimentary Rocha Vaz Estate Roast & Dining-Car Coffee Box',
    agencyPerkDetail:
      'Includes two freshly brewed Mantiqueira cafezinho rounds daily plus a souvenir tin for the flight back to Duckburg.',
    addonUsd: 0,
    zeWarningNote:
      'Even Ze admits the boss’s highlands roast wakes up Vila Xurupita faster than a Carnival whistle.',
  },
  {
    id: 'joalheria-galerias',
    name: 'Joalheria & Galerias de Arte Rocha Vaz',
    shortLabel: 'Galerias & Valet',
    sector: 'Fine Jewelry & Patron Galas',
    comicSource: 'Rosinha’s High-Society Evening Gala Arcs',
    summary:
      'Boutique jewelry salons and Santa Teresa art pavilions regularly graced by Rosinha Vaz—often forcing Zé into frantic tuxedo hunts across town.',
    agencyPerkTitle: 'Boater Hat, Tuxedo Valet & Santa Teresa Salon Invitation',
    agencyPerkDetail:
      'Evening pressing for your finest suit or sailor blouse plus private docent access in Santa Teresa.',
    addonUsd: 45,
    zeWarningNote:
      'Zero stress if your straw boater got rained on at Tijuca Falls—Alberto’s valet team restores the ribbon.',
  },
  {
    id: 'imprensa-tele-vaz',
    name: 'Rede Imprensa & Canal Tele-Vaz',
    shortLabel: 'Society Broadsheet',
    sector: 'High-Society Press & Broadcast Syndicate',
    comicSource: 'Rosinha Vaz News Correspondent & Editorial Comics',
    summary:
      'Rio’s high-society chronicle and broadcast studio syndicate where Rosinha files dispatches on visiting dignitaries and Carnival society balls.',
    agencyPerkTitle: 'Printed "Gazeta da Alta Sociedade" Boarding Dispatch Mention',
    agencyPerkDetail:
      'Stamps a personalized society gazette credit line directly onto your 1940s Charter Boarding Pass.',
    addonUsd: 0,
    zeWarningNote:
      'Makes even Uncle Scrooge look respectable in print back in Duckburg!',
  },
];

export type PartyCharacterId =
  | 'donald'
  | 'daisy'
  | 'nephews'
  | 'scrooge'
  | 'goofy'
  | 'max'
  | 'mickey'
  | 'minnie'
  | 'morty-ferdie'
  | 'nestor'
  | 'pedrao'
  | 'rocha-vaz'
  | 'standard';

export type MixedPartyCounts = Record<PartyCharacterId, number>;

export interface PartyCharacterRule {
  id: PartyCharacterId;
  name: string;
  shortLabel: string;
  badgeLabel: string;
  category: 'women-children' | 'family' | 'gouge';
  zeMarkupRate: number;
  birdTariffsWaived: boolean;
  hotelCustomsFeeUsd: number;
  exclusiveFeeFlatUsd: number;
  linkedGuestProfileId: DuckburgGuestId;
}

export const PARTY_CHARACTER_RULES: PartyCharacterRule[] = [
  {
    id: 'donald',
    name: 'Donald Duck',
    shortLabel: 'Donald',
    badgeLabel: '+18% Deferral + Sailor Fees',
    category: 'gouge',
    zeMarkupRate: 0.18,
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 34,
    exclusiveFeeFlatUsd: 122, // 35 + 48 + 39
    linkedGuestProfileId: 'donald',
  },
  {
    id: 'daisy',
    name: 'Daisy Duck',
    shortLabel: 'Daisy',
    badgeLabel: '-15% Ladies Courtesy · 0% Gouge',
    category: 'women-children',
    zeMarkupRate: -0.15,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'daisy',
  },
  {
    id: 'nephews',
    name: 'Huey, Dewey & Louie',
    shortLabel: 'Duck Nephews',
    badgeLabel: '-35% Youth Rate · 0% Gouge',
    category: 'women-children',
    zeMarkupRate: -0.35,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'nephews',
  },
  {
    id: 'scrooge',
    name: 'Scrooge McDuck',
    shortLabel: 'Scrooge',
    badgeLabel: '+35% Money Bin + VIP Fees',
    category: 'gouge',
    zeMarkupRate: 0.35,
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 115,
    exclusiveFeeFlatUsd: 670, // 145 + 220 + 185 + 120
    linkedGuestProfileId: 'scrooge',
  },
  {
    id: 'goofy',
    name: 'Goofy Goof',
    shortLabel: 'Goofy',
    badgeLabel: '-22% Family Pack · 0% Gouge',
    category: 'family',
    zeMarkupRate: -0.22,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'goofy-max',
  },
  {
    id: 'max',
    name: 'Max Goof (Son)',
    shortLabel: 'Max Goof',
    badgeLabel: '-22% Father-Son Youth · 0% Gouge',
    category: 'family',
    zeMarkupRate: -0.22,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'goofy-max',
  },
  {
    id: 'mickey',
    name: 'Mickey Mouse',
    shortLabel: 'Mickey',
    badgeLabel: '-28% Classic Studio Pack',
    category: 'family',
    zeMarkupRate: -0.28,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'mickey-minnie-nephews',
  },
  {
    id: 'minnie',
    name: 'Minnie Mouse',
    shortLabel: 'Minnie',
    badgeLabel: '-28% Classic Studio Pack',
    category: 'family',
    zeMarkupRate: -0.28,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'mickey-minnie-nephews',
  },
  {
    id: 'morty-ferdie',
    name: 'Morty & Ferdie (Mouse Kids)',
    shortLabel: 'Morty & Ferdie',
    badgeLabel: '-35% Youth Rate · 0% Gouge',
    category: 'women-children',
    zeMarkupRate: -0.35,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'mickey-minnie-nephews',
  },
  {
    id: 'nestor',
    name: 'Nestor (Vila Xurupita)',
    shortLabel: 'Nestor',
    badgeLabel: '-12% Neighbor Courtesy · 0% Gouge',
    category: 'family',
    zeMarkupRate: -0.12,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'standard',
  },
  {
    id: 'pedrao',
    name: 'Pedrao (Vila Xurupita)',
    shortLabel: 'Pedrao',
    badgeLabel: '-12% Xurupita Crew · Bags Included',
    category: 'family',
    zeMarkupRate: -0.12,
    birdTariffsWaived: true,
    hotelCustomsFeeUsd: 0,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'standard',
  },
  {
    id: 'rocha-vaz',
    name: 'Sr. Rocha Vaz (Business Associate)',
    shortLabel: 'Rocha Vaz',
    badgeLabel: '+15% Executive Estate · Cash Audit',
    category: 'gouge',
    zeMarkupRate: 0.15,
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 55,
    exclusiveFeeFlatUsd: 160,
    linkedGuestProfileId: 'standard',
  },
  {
    id: 'standard',
    name: 'Standard Duckburg Adult',
    shortLabel: 'Standard Guest',
    badgeLabel: '0% Multiplier + Bird Stamp',
    category: 'gouge',
    zeMarkupRate: 0,
    birdTariffsWaived: false,
    hotelCustomsFeeUsd: 18,
    exclusiveFeeFlatUsd: 0,
    linkedGuestProfileId: 'standard',
  },
];

export const EMPTY_PARTY_COUNTS: MixedPartyCounts = {
  donald: 0,
  daisy: 0,
  nephews: 0,
  scrooge: 0,
  goofy: 0,
  max: 0,
  mickey: 0,
  minnie: 0,
  'morty-ferdie': 0,
  nestor: 0,
  pedrao: 0,
  'rocha-vaz': 0,
  standard: 0,
};

export interface PartyPreset {
  id: string;
  label: string;
  description: string;
  counts: Partial<MixedPartyCounts>;
}

export const PARTY_PRESETS: PartyPreset[] = [
  {
    id: 'duck-family-full',
    label: 'Donald, Daisy & 3 Nephews',
    description: '1 Donald (+18%), 1 Daisy (-15%), 3 Kids (-35%)',
    counts: { donald: 1, daisy: 1, nephews: 3 },
  },
  {
    id: 'xurupita-neighbors-crew',
    label: 'Donald, Nestor & Pedrao',
    description: 'Vila Xurupita Crew: 1 Donald (+18%) + Nestor & Pedrao (-12% each)',
    counts: { donald: 1, nestor: 1, pedrao: 1 },
  },
  {
    id: 'rocha-vaz-vip',
    label: 'Sr. Rocha Vaz, Donald & Nestor',
    description: 'Executive Patron Mix: 1 Rocha Vaz (+15%), 1 Donald (+18%), 1 Nestor (-12% audit)',
    counts: { 'rocha-vaz': 1, donald: 1, nestor: 1 },
  },
  {
    id: 'scrooge-duckburg-crew',
    label: 'Scrooge, Donald & Kids',
    description: '1 Scrooge (+35%), 1 Donald (+18%), 3 Nephews (-35%)',
    counts: { scrooge: 1, donald: 1, nephews: 3 },
  },
  {
    id: 'mickey-mouse-quartet',
    label: 'Mickey, Minnie, Morty & Ferdie',
    description: 'Classic 1930s Shorts Quartet (2 Adults + 2 Kids)',
    counts: { mickey: 1, minnie: 1, 'morty-ferdie': 2 },
  },
  {
    id: 'goofy-and-max',
    label: 'Goofy & Son Max',
    description: 'Father & Son -22% Family Road-Trip Bundle',
    counts: { goofy: 1, max: 1 },
  },
];

export function buildPartyFromSingleProfile(
  profileId: DuckburgGuestId,
  travelerCount: number
): MixedPartyCounts {
  const safeCount = Math.max(1, Math.min(12, travelerCount));
  if (profileId === 'daisy') return { ...EMPTY_PARTY_COUNTS, daisy: safeCount };
  if (profileId === 'nephews') return { ...EMPTY_PARTY_COUNTS, nephews: safeCount };
  if (profileId === 'goofy-max') {
    if (safeCount === 1) return { ...EMPTY_PARTY_COUNTS, goofy: 1 };
    const goofyCount = Math.ceil(safeCount / 2);
    return { ...EMPTY_PARTY_COUNTS, goofy: goofyCount, max: safeCount - goofyCount };
  }
  if (profileId === 'mickey-minnie-nephews') {
    if (safeCount === 1) return { ...EMPTY_PARTY_COUNTS, mickey: 1 };
    if (safeCount === 2) return { ...EMPTY_PARTY_COUNTS, mickey: 1, minnie: 1 };
    return {
      ...EMPTY_PARTY_COUNTS,
      mickey: 1,
      minnie: 1,
      'morty-ferdie': safeCount - 2,
    };
  }
  if (profileId === 'scrooge') return { ...EMPTY_PARTY_COUNTS, scrooge: safeCount };
  if (profileId === 'standard') return { ...EMPTY_PARTY_COUNTS, standard: safeCount };
  return { ...EMPTY_PARTY_COUNTS, donald: safeCount };
}

export interface MixedPartyCharacterLine {
  id: PartyCharacterId;
  name: string;
  shortLabel: string;
  count: number;
  zeMarkupRate: number;
  birdTariffsWaived: boolean;
  brazilAdjustment: number;
  mexicoAdjustment: number;
  birdTariffAndExclusive: number;
  customsFee: number;
  netCharacterDelta: number;
}

export interface MixedPartyPricingSummary {
  totalGuests: number;
  waivedGuests: number;
  nonWaivedGuests: number;
  primaryGuestProfileId: DuckburgGuestId;
  rosterSummaryText: string;
  characterLines: MixedPartyCharacterLine[];
  brazilRateDiscount: number;
  birdFeeSubtotal: number;
  guestExclusiveSubtotal: number;
  mexicoCombinedMultiplierAmount: number;
  totalMexicoAdjustment: number;
  cdmxHotelBill: MexicoHotelBillBreakdown | null;
}

export function calculateMixedPartySummary(params: {
  partyCounts: MixedPartyCounts;
  hasBrazilLeg: boolean;
  brazilPackageUnit: number;
  hasMexicoLeg: boolean;
  isYucatanWing: boolean;
  mexicoUnit: number;
  yucatanStaySubtotal: number;
  yucatanActivitiesUnit: number;
  mexicoFlightBaseUnit: number;
  birdTariffUnit: number;
  cdmxNightlyRate: number;
  cdmxNights: number;
  cdmxPaymentMethod: MexicoPaymentRule;
  convertUsd: (usd: number) => number;
}): MixedPartyPricingSummary {
  const {
    partyCounts,
    hasBrazilLeg,
    brazilPackageUnit,
    hasMexicoLeg,
    isYucatanWing,
    mexicoUnit,
    yucatanStaySubtotal,
    yucatanActivitiesUnit,
    mexicoFlightBaseUnit,
    birdTariffUnit,
    cdmxNightlyRate,
    cdmxNights,
    cdmxPaymentMethod,
    convertUsd,
  } = params;

  const activeEntries = PARTY_CHARACTER_RULES.filter(
    (rule) => (partyCounts[rule.id] || 0) > 0
  );

  const effectiveEntries =
    activeEntries.length > 0
      ? activeEntries.map((rule) => ({ rule, count: partyCounts[rule.id] || 0 }))
      : [{ rule: PARTY_CHARACTER_RULES[0], count: 1 }];

  const totalGuests = effectiveEntries.reduce((sum, item) => sum + item.count, 0);
  const nonWaivedGuests = effectiveEntries
    .filter((item) => !item.rule.birdTariffsWaived)
    .reduce((sum, item) => sum + item.count, 0);
  const waivedGuests = totalGuests - nonWaivedGuests;

  const cdmxRoomBase = hasMexicoLeg && !isYucatanWing ? cdmxNightlyRate * cdmxNights : 0;

  let brazilRateDiscount = 0;
  let birdFeeSubtotal = 0;
  let guestExclusiveSubtotal = 0;
  let mexicoMultiplierSum = 0;
  let cdmxCharacterRoomAdjustment = 0;
  let totalCharacterCustomsFee = 0;

  const characterLines: MixedPartyCharacterLine[] = effectiveEntries.map(({ rule, count }) => {
    const shareFraction = count / totalGuests;
    const isDiscount = rule.zeMarkupRate < 0;

    const brazilShare = hasBrazilLeg ? brazilPackageUnit * count : 0;
    const brazilAdj = isDiscount ? Math.round(brazilShare * rule.zeMarkupRate) : 0;
    brazilRateDiscount += brazilAdj;

    let mexicoGuestMultiplier = 0;
    let birdShare = 0;
    let exclusiveShare = 0;
    let cdmxRoomAdj = 0;
    let customsShare = 0;

    if (hasMexicoLeg) {
      const mexicoBaseShare = mexicoUnit * count;
      const yucatanStayShare = isYucatanWing
        ? Math.round(yucatanStaySubtotal * shareFraction)
        : 0;
      const yucatanActShare = isYucatanWing ? yucatanActivitiesUnit * count : 0;
      const flightBaseShare = mexicoFlightBaseUnit * count;

      birdShare = !rule.birdTariffsWaived ? birdTariffUnit * count : 0;
      exclusiveShare = convertUsd(rule.exclusiveFeeFlatUsd);

      birdFeeSubtotal += birdShare;
      guestExclusiveSubtotal += exclusiveShare;

      const multiplierBase = isDiscount
        ? isYucatanWing
          ? mexicoBaseShare + yucatanStayShare + yucatanActShare
          : mexicoBaseShare
        : isYucatanWing
          ? mexicoBaseShare + yucatanStayShare + yucatanActShare + birdShare + exclusiveShare
          : mexicoBaseShare + birdShare + exclusiveShare;

      const legMultiplier = Math.round(multiplierBase * rule.zeMarkupRate);
      const flightMultiplier = Math.round(flightBaseShare * rule.zeMarkupRate);

      if (!isYucatanWing) {
        const roomShare = Math.round(cdmxRoomBase * shareFraction);
        cdmxRoomAdj = Math.round(roomShare * rule.zeMarkupRate);
        customsShare = convertUsd(rule.hotelCustomsFeeUsd) * count;
        cdmxCharacterRoomAdjustment += cdmxRoomAdj;
        totalCharacterCustomsFee += customsShare;
      }

      mexicoGuestMultiplier = legMultiplier + flightMultiplier + cdmxRoomAdj;
      mexicoMultiplierSum += mexicoGuestMultiplier;
    }

    return {
      id: rule.id,
      name: rule.name,
      shortLabel: rule.shortLabel,
      count,
      zeMarkupRate: rule.zeMarkupRate,
      birdTariffsWaived: rule.birdTariffsWaived,
      brazilAdjustment: brazilAdj,
      mexicoAdjustment: mexicoGuestMultiplier,
      birdTariffAndExclusive: birdShare + exclusiveShare,
      customsFee: customsShare,
      netCharacterDelta:
        brazilAdj + mexicoGuestMultiplier + birdShare + exclusiveShare + customsShare,
    };
  });

  let cdmxHotelBill: MexicoHotelBillBreakdown | null = null;
  if (hasMexicoLeg && !isYucatanWing) {
    const adjustedRoomSubtotal = cdmxRoomBase + cdmxCharacterRoomAdjustment;
    const ivaTax = Math.round(adjustedRoomSubtotal * cdmxPaymentMethod.ivaTaxRate);
    const ishLodgingTax = Math.round(
      adjustedRoomSubtotal * cdmxPaymentMethod.ishLodgingTaxRate
    );
    const paymentProcessingFee = Math.round(
      adjustedRoomSubtotal * cdmxPaymentMethod.feeRate
    );
    const paymentCustomsDuty = Math.round(
      adjustedRoomSubtotal * cdmxPaymentMethod.customsClearanceRate
    );
    const paymentCustomsFixed =
      nonWaivedGuests === 0 ? 0 : convertUsd(cdmxPaymentMethod.customsFixedUsd);

    const totalTaxesAndCustoms =
      ivaTax +
      ishLodgingTax +
      paymentProcessingFee +
      paymentCustomsDuty +
      paymentCustomsFixed +
      totalCharacterCustomsFee;

    cdmxHotelBill = {
      roomBase: cdmxRoomBase,
      characterRoomAdjustment: cdmxCharacterRoomAdjustment,
      adjustedRoomSubtotal,
      ivaTax,
      ishLodgingTax,
      paymentProcessingFee,
      paymentCustomsDuty,
      paymentCustomsFixed,
      characterCustomsFee: totalCharacterCustomsFee,
      totalTaxesAndCustoms,
      grandTotal: adjustedRoomSubtotal + totalTaxesAndCustoms,
    };
  }

  // Pick a representative primary profile ID for preview sync in Mexico wings
  const primaryGuestProfileId: DuckburgGuestId = (() => {
    const has = (id: PartyCharacterId) => (partyCounts[id] || 0) > 0;
    if (has('scrooge')) return 'scrooge';
    if (has('donald')) return 'donald';
    if (has('mickey') || has('minnie') || has('morty-ferdie')) {
      return 'mickey-minnie-nephews';
    }
    if (has('goofy') || has('max')) return 'goofy-max';
    if (has('daisy')) return 'daisy';
    if (has('nephews')) return 'nephews';
    if (has('standard')) return 'standard';
    return 'donald';
  })();

  const rosterSummaryText = effectiveEntries
    .map(({ rule, count }) => `${count}x ${rule.shortLabel}`)
    .join(' + ');

  return {
    totalGuests,
    waivedGuests,
    nonWaivedGuests,
    primaryGuestProfileId,
    rosterSummaryText,
    characterLines,
    brazilRateDiscount,
    birdFeeSubtotal,
    guestExclusiveSubtotal,
    mexicoCombinedMultiplierAmount: mexicoMultiplierSum,
    totalMexicoAdjustment:
      birdFeeSubtotal + guestExclusiveSubtotal + mexicoMultiplierSum,
    cdmxHotelBill,
  };
}





