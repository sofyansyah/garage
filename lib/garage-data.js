export const STORAGE_KEY = 'garasi-parts-v2';
export const LIMIT = 2 * 1024 * 1024;
export const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const categories = ['Cafe Racer', 'Street Cub', 'Scrambler', 'Tracker', 'Chopper', 'Restorasi'];

export const inputCls =
  'w-full min-w-0 rounded-md border border-line-strong bg-surface px-3.5 py-2.5 text-ink transition hover:border-accent focus:border-accent focus:outline-none';

export const primaryBtnCls =
  'cursor-pointer rounded-md border border-transparent bg-accent px-3.5 py-2 text-sm font-semibold text-on-accent transition hover:bg-accent-hover active:translate-y-px sm:text-[15px]';

export const secondaryBtnCls =
  'cursor-pointer rounded-md border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-line-strong hover:bg-surface-2 active:translate-y-px sm:text-[15px]';

export const makePart = () => ({
  id: crypto.randomUUID(),
  name: '',
  description: '',
  images: [],
});

export const blankBuild = () => ({
  name: '',
  owner: '',
  city: '',
  type: categories[0],
  story: '',
  image: null,
  parts: [],
});

const img = (id, name, src) => ({ id, name, src });

export const initialBikes = [
   {
    id: 'demo-12',
    name: 'Honda Tiger Revo Brat Style',
    owner: 'Ardi Saputra',
    city: 'Jakarta',
    type: 'Cafe Racer',
    story: 'Konsep brat style dengan tampilan minimalis dan detail klasik.',
    image: img('img-12', 'Honda Tiger Brat Style', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200'),
    parts: [
      {
        id: 'demo-part-13',
        name: 'Tangki custom',
        description: 'Tangki handmade dengan bentuk klasik dan finishing glossy.',
        images: [img('pimg-12', 'Tangki custom', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
      {
        id: 'demo-part-14',
        name: 'Jok brat style',
        description: 'Jok datar single seat dengan jahitan horizontal.',
        images: [img('pimg-13', 'Jok brat style', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
      {
        id: 'demo-part-15',
        name: 'Lampu depan LED',
        description: 'Lampu bulat LED dengan housing hitam.',
        images: [img('pimg-14', 'Lampu LED', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
    ],
    likes: 142,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-13',
    name: 'Yamaha Byson Street Fighter',
    owner: 'Rian Maulana',
    city: 'Bekasi',
    type: 'Tracker',
    story: 'Street fighter dengan karakter agresif dan sentuhan modern.',
    image: img('img-13', 'Yamaha Byson Street Fighter', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200'),
    parts: [
      {
        id: 'demo-part-16',
        name: 'USD Fork',
        description: 'Suspensi depan upside down untuk tampilan sporty.',
        images: [img('pimg-15', 'USD Fork', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200')],
      },
      {
        id: 'demo-part-17',
        name: 'Velg racing',
        description: 'Velg alloy dengan desain palang modern.',
        images: [img('pimg-16', 'Velg racing', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200')],
      },
      {
        id: 'demo-part-18',
        name: 'Swing arm custom',
        description: 'Swing arm dengan finishing powder coating.',
        images: [img('pimg-17', 'Swing arm', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200')],
      },
    ],
    likes: 176,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-14',
    name: 'Kawasaki W175 Classic',
    owner: 'Doni Firmansyah',
    city: 'Bandung',
    type: 'Cafe Racer',
    story: 'Classic modern dengan detail premium dan warna vintage.',
    image: img('img-14', 'Kawasaki W175 Classic', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200'),
    parts: [
      {
        id: 'demo-part-19',
        name: 'Exhaust custom',
        description: 'Knalpot stainless dengan silencer pendek.',
        images: [img('pimg-18', 'Exhaust custom', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200')],
      },
      {
        id: 'demo-part-20',
        name: 'Spion bar-end',
        description: 'Spion ujung setang bergaya minimalis.',
        images: [img('pimg-19', 'Spion bar-end', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200')],
      },
      {
        id: 'demo-part-21',
        name: 'Ban classic',
        description: 'Ban dengan pola tapak klasik.',
        images: [img('pimg-20', 'Ban classic', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200')],
      },
    ],
    likes: 203,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-15',
    name: 'Honda Vario 160 Touring',
    owner: 'Fikri Ramadhan',
    city: 'Depok',
    type: 'Tracker',
    story: 'Skutik harian yang disiapkan untuk perjalanan jarak jauh.',
    image: img('img-15', 'Honda Vario Touring', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200'),
    parts: [
      {
        id: 'demo-part-22',
        name: 'Windshield touring',
        description: 'Windshield tambahan untuk mengurangi terpaan angin.',
        images: [img('pimg-21', 'Windshield', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
      {
        id: 'demo-part-23',
        name: 'Box belakang',
        description: 'Top box untuk menyimpan perlengkapan perjalanan.',
        images: [img('pimg-22', 'Top box', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
      {
        id: 'demo-part-24',
        name: 'Handguard',
        description: 'Pelindung tangan untuk perjalanan jauh.',
        images: [img('pimg-23', 'Handguard', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
    ],
    likes: 91,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-16',
    name: 'Royal Enfield Himalayan Adventure',
    owner: 'Kevin Prakoso',
    city: 'Bali',
    type: 'Scrambler',
    story: 'Adventure build untuk touring dan eksplorasi jalur pegunungan.',
    image: img('img-16', 'Himalayan Adventure', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200'),
    parts: [
      {
        id: 'demo-part-25',
        name: 'Crash bar',
        description: 'Pelindung mesin dan bodi bagian samping.',
        images: [img('pimg-24', 'Crash bar', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200')],
      },
      {
        id: 'demo-part-26',
        name: 'Side pannier',
        description: 'Tas samping untuk membawa perlengkapan touring.',
        images: [img('pimg-25', 'Side pannier', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200')],
      },
      {
        id: 'demo-part-27',
        name: 'Auxiliary lamp',
        description: 'Lampu tambahan untuk visibilitas malam.',
        images: [img('pimg-26', 'Auxiliary lamp', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200')],
      },
    ],
    likes: 231,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-17',
    name: 'Yamaha RX King Restoration',
    owner: 'Agus Setiawan',
    city: 'Solo',
    type: 'Restorasi',
    story: 'Restorasi RX King dengan fokus pada detail orisinal.',
    image: img('img-17', 'Yamaha RX King', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200'),
    parts: [
      {
        id: 'demo-part-28',
        name: 'Blok mesin original',
        description: 'Rekondisi mesin dengan komponen orisinal.',
        images: [img('pimg-27', 'Blok mesin', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
      {
        id: 'demo-part-29',
        name: 'Velg jari-jari',
        description: 'Velg klasik dengan jari-jari stainless.',
        images: [img('pimg-28', 'Velg jari-jari', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
      {
        id: 'demo-part-30',
        name: 'Striping original',
        description: 'Striping reproduksi mengikuti desain bawaan.',
        images: [img('pimg-29', 'Striping', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1200')],
      },
    ],
    likes: 318,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-18',
    name: 'Honda Scoopy Retro Custom',
    owner: 'Maya Putri',
    city: 'Yogyakarta',
    type: 'Chopper',
    story: 'Scoopy dengan aksen retro dan detail warna pastel.',
    image: img('img-18', 'Honda Scoopy Retro', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200'),
    parts: [
      {
        id: 'demo-part-31',
        name: 'Seat custom',
        description: 'Jok dengan bahan kulit sintetis premium.',
        images: [img('pimg-30', 'Seat custom', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200')],
      },
      {
        id: 'demo-part-32',
        name: 'Cover body repaint',
        description: 'Cat ulang dengan warna pastel.',
        images: [img('pimg-31', 'Cover body', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200')],
      },
      {
        id: 'demo-part-33',
        name: 'Aksesori chrome',
        description: 'Aksen chrome pada beberapa bagian bodi.',
        images: [img('pimg-32', 'Aksesori chrome', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200')],
      },
    ],
    likes: 117,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-19',
    name: 'Suzuki Satria FU Street Build',
    owner: 'Ilham Fauzi',
    city: 'Tangerang',
    type: 'Tracker',
    story: 'Street build dengan kombinasi performa dan tampilan clean.',
    image: img('img-19', 'Suzuki Satria FU', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200'),
    parts: [
      {
        id: 'demo-part-34',
        name: 'Rear shock adjustable',
        description: 'Suspensi belakang dengan pengaturan preload.',
        images: [img('pimg-33', 'Rear shock', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200')],
      },
      {
        id: 'demo-part-35',
        name: 'Master rem radial',
        description: 'Master rem radial untuk kontrol pengereman.',
        images: [img('pimg-34', 'Master rem', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200')],
      },
      {
        id: 'demo-part-36',
        name: 'Handlebar custom',
        description: 'Setang custom dengan posisi berkendara lebih ergonomis.',
        images: [img('pimg-35', 'Handlebar', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200')],
      },
    ],
    likes: 156,
    comments: [],
    mine: false,
  },
  {
    id: 'demo-20',
    name: 'Kawasaki KLX Supermoto',
    owner: 'Bima Aditya',
    city: 'Malang',
    type: 'Scrambler',
    story: 'Konversi supermoto untuk penggunaan jalan raya dan harian.',
    image: img('img-20', 'Kawasaki KLX Supermoto', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200'),
    parts: [
      {
        id: 'demo-part-37',
        name: 'Velg supermoto',
        description: 'Velg diameter kecil dengan ban street.',
        images: [img('pimg-36', 'Velg supermoto', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200')],
      },
      {
        id: 'demo-part-38',
        name: 'Big brake kit',
        description: 'Peningkatan sistem pengereman depan.',
        images: [img('pimg-37', 'Big brake kit', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200')],
      },
      {
        id: 'demo-part-39',
        name: 'Handguard',
        description: 'Pelindung tuas dan tangan.',
        images: [img('pimg-38', 'Handguard', 'https://images.unsplash.com/photo-1558980394-0c6e7e7a3c1a?w=1200')],
      },
    ],
    likes: 189,
    comments: [],
    mine: false,
  },
];
