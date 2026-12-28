export type ThemeMode = 'light' | 'dark';

export interface FolderColorSwatch {
  key: string;
  label: string;
  lightTint: string;
  lightContainer: string;
  darkTint: string;
  darkContainer: string;
  sampleTopic: string;
  sampleCount: number;
  sampleShow: string;
}

export interface FeatureHighlight {
  title: string;
  description: string;
  eyebrow: string;
  featured?: boolean;
}

export interface ScreenTab {
  tab: string;
  summary: string;
  detailPoints: string[];
}

export interface ScreenshotSlot {
  id: string;
  filename: string;
  label: string;
  caption: string;
  recommendedTheme: 'Light' | 'Dark';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const GITHUB_REPO_URL = 'https://github.com/armeck/Audium';
export const GITHUB_RELEASES_URL = 'https://github.com/armeck/Audium/releases';

export const AUDIUM_CONTENT = {
  appName: 'Audium',
  tagline: 'Podcasts organized your way — from desk to dashboard.',
  shortDescription:
    'A calm, clutter-free Android podcast player built around color-coded topic folders, effortless offline listening, and Android Auto.',
  hero: {
    eyebrow: 'For Android & Android Auto',
    headline: 'Finally, a podcast player that thinks in folders.',
    subheadline:
      'Sort your favorite shows into topics like News, History, or Tech, pick up right where you left off, and take every queue with you on the road.',
    asset: '/src/assets/images/lifestyle_hero_pixel_1798478378235.jpg',
  },
  cta: {
    primaryLabel: 'Download for Android',
    primaryHref: '#download',
    secondaryLabel: 'See How It Works',
    secondaryHref: '#features',
  },
  highlights: [
    {
      title: 'Custom Topic Folders',
      eyebrow: 'Organization',
      featured: true,
      description:
        'Group your shows into color-coded folders with 12 icons, 10 color themes, quick-jump buttons, and clear unread counts. Reorder folders anytime to match your day.',
    },
    {
      title: 'Your Daily Home Feed',
      eyebrow: 'Daily Listening',
      featured: true,
      description:
        'Jump straight into episodes you already started, see what just dropped across your shows, and shuffle fresh recommendations inspired by the topics you enjoy.',
    },
    {
      title: 'Ready for Your Drive',
      eyebrow: 'In the Car',
      description:
        'Your folders appear on your car screen in the exact same order, with newest episodes on top and a one-tap button to mark an episode finished and clear it away.',
    },
    {
      title: 'Buttons Set Up Your Way',
      eyebrow: 'Comfort',
      description:
        'Customize the bottom bar right inside Settings—keep 2 to 5 tabs visible and arrange them however your thumb prefers. Everything else stays one tap away.',
    },
    {
      title: 'Smooth, Playful Playback',
      eyebrow: 'Feel & Polish',
      description:
        'Enjoy gentle animations, responsive play and pause controls, and a wavy progress bar that moves while you listen and settles flat when you pause.',
    },
    {
      title: 'Light, Dark & True Black',
      eyebrow: 'Appearance',
      description:
        'In the app, switch between Light, Dark, or a pure True Black mode made for late-night OLED screens—or let Audium match your phone’s wallpaper colors automatically.',
    },
    {
      title: 'Made for Offline Listening',
      eyebrow: 'Travel & Commutes',
      description:
        'Save episodes for flights and dead zones, download new ones automatically on Wi-Fi, clear out finished files in one tap, and bring your whole show list with you.',
    },
    {
      title: 'Preview Before You Follow',
      eyebrow: 'Discovery',
      description:
        'Search for any show or paste a private subscriber feed link. Open any result to read the description and browse recent episodes before hitting follow.',
    },
  ] as FeatureHighlight[],
  screens: [
    {
      tab: 'Home',
      summary:
        'Pick up where you paused, check out fresh show suggestions, and catch the newest unlistened episodes all in one calm screen.',
      detailPoints: [
        'Resume episodes you started with a single tap',
        'Shuffle new podcast suggestions based on your folders',
        'Browse recent releases without digging through every show',
      ],
    },
    {
      tab: 'Folders',
      summary:
        'Quickly jump between your color-coded topics, spot new episodes at a glance, and reorder your shelves anytime.',
      detailPoints: [
        'Choose from 12 icons and 10 color palettes for each topic',
        'Unread counts highlight shows with fresh episodes',
        'Folder order stays identical when you connect to your car',
      ],
    },
    {
      tab: 'Discover',
      summary:
        'Find your next favorite listen by topic, preview recent episodes before following, or paste a private feed link.',
      detailPoints: [
        'Read full show notes and sample episodes before subscribing',
        'Add private member feeds, like Patreon shows, in seconds',
        'Bring over your existing library from another podcast app',
      ],
    },
    {
      tab: 'Shows',
      summary:
        'Switch between a tidy list or cover-art grid, see unread counts clearly, and press and hold any show to move it between folders.',
      detailPoints: [
        'Choose a compact list or big cover artwork grid',
        'See which folder each show belongs to right away',
        'Reorganize shows effortlessly with a quick press and hold',
      ],
    },
    {
      tab: 'Downloads',
      summary:
        'See everything saved for offline listening, check how much space it uses, and clean up finished episodes in one tap.',
      detailPoints: [
        'Keep tabs on saved episodes and total storage used',
        'Automatically download new episodes on Wi-Fi by folder',
        'Free up space fast with one-tap cleanup for played shows',
      ],
    },
  ] as ScreenTab[],
  privacyAndSpecs: {
    accountRequired: false,
    trackingOrAds: false,
    opmlSupport: 'Easy import & export (OPML)',
    androidAuto: 'Works with Android Auto',
    permissionsUsed: [
      {
        name: 'Internet access',
        purpose: 'Used only to check for new episodes, load cover art, and stream or download audio.',
      },
      {
        name: 'Background audio',
        purpose: 'Keeps episodes playing smoothly when your screen is off or you switch apps.',
      },
      {
        name: 'Notifications',
        purpose: 'Shows playback controls and download progress right from your shade and lock screen.',
      },
    ],
    noBroadStoragePermission: true,
    noMicrophoneOrLocation: true,
  },
  faq: [
    {
      question: 'Do I need to create an account?',
      answer:
        'No. Your followed shows, folders, playback progress, and settings all stay privately on your phone—no sign-ups or passwords required.',
    },
    {
      question: 'Can I bring my shows over from another podcast app?',
      answer:
        'Yes. Most podcast apps let you export your show list (as an OPML file). Import it in Audium and your subscriptions—and even your folders—come right along.',
    },
    {
      question: 'Does it work with private or Patreon podcasts?',
      answer:
        'Yes. Just paste your private member feed link in the Discover tab and Audium treats it like any other show.',
    },
    {
      question: 'How does it work with Android Auto?',
      answer:
        'When you connect your phone in the car, your folders show up in the exact same order you set on your phone, with your newest episodes first and one-tap controls to mark finished episodes done.',
    },
    {
      question: 'Does Audium track what I listen to?',
      answer:
        'Never. There are no ads and no tracking. Even podcast recommendations are found privately using the names of the folders and shows already on your phone.',
    },
    {
      question: 'Does the app have a dark or pure black mode?',
      answer:
        'Yes. Inside the app you can choose Light, Dark, Match your phone, or a pure True Black mode that looks great at night and saves battery on OLED screens.',
    },
  ] as FaqItem[],
};

export const FOLDER_COLORS: FolderColorSwatch[] = [
  {
    key: 'default',
    label: 'Slate',
    lightTint: '#2F586A',
    lightContainer: '#CFE3EC',
    darkTint: '#86B7CC',
    darkContainer: '#254857',
    sampleTopic: 'Morning Brief',
    sampleCount: 4,
    sampleShow: 'Daily Dispatch',
  },
  {
    key: 'red',
    label: 'Crimson',
    lightTint: '#C62828',
    lightContainer: '#FFE1DF',
    darkTint: '#FF8A80',
    darkContainer: '#4A1818',
    sampleTopic: 'News',
    sampleCount: 7,
    sampleShow: 'World Hour',
  },
  {
    key: 'orange',
    label: 'Amber',
    lightTint: '#D84315',
    lightContainer: '#FFE6D6',
    darkTint: '#FFAB91',
    darkContainer: '#4A2516',
    sampleTopic: 'History',
    sampleCount: 3,
    sampleShow: 'Turning Points',
  },
  {
    key: 'yellow',
    label: 'Gold',
    lightTint: '#B26A00',
    lightContainer: '#FFF1C2',
    darkTint: '#FFD54F',
    darkContainer: '#46350C',
    sampleTopic: 'Money',
    sampleCount: 2,
    sampleShow: 'Market Notes',
  },
  {
    key: 'green',
    label: 'Emerald',
    lightTint: '#2E7D32',
    lightContainer: '#DDF3DF',
    darkTint: '#81C784',
    darkContainer: '#163D1C',
    sampleTopic: 'Nature',
    sampleCount: 5,
    sampleShow: 'Field Guide',
  },
  {
    key: 'teal',
    label: 'Teal',
    lightTint: '#00695C',
    lightContainer: '#D3F1EC',
    darkTint: '#4DB6AC',
    darkContainer: '#103C38',
    sampleTopic: 'Science',
    sampleCount: 6,
    sampleShow: 'Signal & Lab',
  },
  {
    key: 'blue',
    label: 'Ocean',
    lightTint: '#1565C0',
    lightContainer: '#D8EAFF',
    darkTint: '#82B1FF',
    darkContainer: '#152E52',
    sampleTopic: 'Tech',
    sampleCount: 9,
    sampleShow: 'Everyday Tech',
  },
  {
    key: 'indigo',
    label: 'Indigo',
    lightTint: '#3949AB',
    lightContainer: '#E0E5FF',
    darkTint: '#9FA8DA',
    darkContainer: '#202752',
    sampleTopic: 'Deep Dives',
    sampleCount: 2,
    sampleShow: 'Night Essay',
  },
  {
    key: 'purple',
    label: 'Plum',
    lightTint: '#7B1FA2',
    lightContainer: '#F3DCF9',
    darkTint: '#CE93D8',
    darkContainer: '#3A1D47',
    sampleTopic: 'Design',
    sampleCount: 4,
    sampleShow: 'Grid & Form',
  },
  {
    key: 'pink',
    label: 'Rose',
    lightTint: '#C2185B',
    lightContainer: '#FFDCE9',
    darkTint: '#F48FB1',
    darkContainer: '#4A1A2D',
    sampleTopic: 'Culture',
    sampleCount: 3,
    sampleShow: 'Soundstage',
  },
];

export const SCREENSHOT_SLOTS: ScreenshotSlot[] = [
  {
    id: 'home',
    filename: 'home.png',
    label: 'Home Feed',
    caption: 'Jump back into what you were listening to and see new arrivals.',
    recommendedTheme: 'Light',
  },
  {
    id: 'folders',
    filename: 'folders.png',
    label: 'Topic Folders',
    caption: 'Your color-coded shelves with clear unread episode counts.',
    recommendedTheme: 'Light',
  },
  {
    id: 'player_dark',
    filename: 'player_dark.png',
    label: 'Now Playing',
    caption: 'Clean artwork, big controls, and a wavy progress bar.',
    recommendedTheme: 'Dark',
  },
  {
    id: 'shows_grid',
    filename: 'shows_grid.png',
    label: 'Shows Grid',
    caption: 'Browse all your followed shows with cover art front and center.',
    recommendedTheme: 'Light',
  },
  {
    id: 'discover_preview',
    filename: 'discover_preview.png',
    label: 'Discover Preview',
    caption: 'Check out a show and listen in before you decide to follow.',
    recommendedTheme: 'Dark',
  },
  {
    id: 'settings_nav',
    filename: 'settings_nav.png',
    label: 'Personalize',
    caption: 'Choose your tabs, pick a look, and move your show list over.',
    recommendedTheme: 'Dark',
  },
];

export const THEME_OPTIONS: { id: ThemeMode; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];
