export type ThemeMode = 'light' | 'dark' | 'true-black';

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
  recommendedTheme: 'Light' | 'Dark' | 'True Black';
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
    'A calm, clutter-free Android podcast player built around custom color-coded topic folders, offline listening, and native Android Auto support.',
  platform: 'Android (minSdk 24, targetSdk 37, Android Auto compatible)',
  status: 'Available on GitHub',
  hero: {
    eyebrow: 'Built for Android & Android Auto',
    headline: 'Finally, a podcast player that thinks in folders.',
    subheadline:
      'Group your favorite shows into custom color-coded topics like News, History, or Tech, pick up where you left off with a clean Home feed, and bring every queue straight to your car.',
    asset: '/assets/audium/audium_hero_banner.jpg',
  },
  cta: {
    primaryLabel: 'Download APK',
    primaryHref: '#download',
    secondaryLabel: 'Explore Features',
    secondaryHref: '#features',
  },
  highlights: [
    {
      title: 'Custom Topic Folders',
      eyebrow: 'Organization',
      featured: true,
      description:
        'Organize shows into color-coded folders with 12 icons, 10 distinct color themes, quick-jump pills, and high-contrast coral-red unread badges. Reorder folders anytime to match your routine.',
    },
    {
      title: 'Personalized Home Feed',
      eyebrow: 'Daily Listening',
      featured: true,
      description:
        'Jump straight into Continue Listening, scan the latest unlistened episodes across every show, and shuffle live podcast recommendations tailored to your folders and subscriptions.',
    },
    {
      title: 'Android Auto Ready',
      eyebrow: 'In the Car',
      description:
        'Your exact folder order and newest-first queues mirror directly to your car display with a one-tap Mark Listened & Remove control built for effortless driving.',
    },
    {
      title: 'Made-to-Order Navigation',
      eyebrow: 'Ergonomics',
      description:
        'Customize the bottom bar right in Settings—choose which tabs appear (keep 2 to 5) and reorder them however your thumb prefers. Hidden tabs stay one tap away.',
    },
    {
      title: 'Material 3 Expressive Playback',
      eyebrow: 'Craft & Motion',
      description:
        'Enjoy tactile spring animations, morphing play/pause controls, artwork breathing, Predictive Back transitions, and a live squiggly playback scrubber that flattens when paused.',
    },
    {
      title: 'Light, Dark, True Black & Dynamic',
      eyebrow: 'Appearance',
      description:
        'Switch between Match device, Light, Dark, and pure #000000 OLED True Black. Audium ships with its warm cream, slate, and coral icon palette—plus optional Material You wallpaper colors.',
    },
    {
      title: 'Offline Downloads & OPML',
      eyebrow: 'Portability',
      description:
        'Download episodes for flights and commutes, enable Wi-Fi auto-download globally or per folder, auto-clear played files, and import/export full OPML libraries with folder groupings preserved.',
    },
    {
      title: 'Discover & Preview First',
      eyebrow: 'Search & Feeds',
      description:
        'Search the podcast directory or paste any direct RSS URL (including private feeds). Tap any search result to inspect its full description and recent episodes before subscribing.',
    },
  ] as FeatureHighlight[],
  screens: [
    {
      tab: 'Home',
      summary:
        'Continue Listening queue with live squiggly progress, personalized podcast suggestions with Shuffle, and latest unlistened episodes.',
      detailPoints: [
        'Resume in-progress episodes with one tap',
        'Shuffle directory suggestions tailored to your folders',
        'Scan newest unlistened releases across every show',
      ],
    },
    {
      tab: 'Folders',
      summary:
        'Quick-jump colored folder strip, custom topic shelves with coral-red unread badges, drag-free reorder mode, and automatic Unfiled grouping.',
      detailPoints: [
        'Assign 12 icons and 10 color palettes per topic',
        'High-contrast coral unread counts update live',
        'Drag-free reorder controls keep exact order synced to Android Auto',
      ],
    },
    {
      tab: 'Discover',
      summary:
        'Fast directory search with topic pills, live RSS preview sheet before subscribing, direct RSS URL entry, and OPML import.',
      detailPoints: [
        'Inspect episode lists and show notes before following',
        'Paste direct or private Patreon RSS feed links',
        'Import OPML libraries with folder categories preserved',
      ],
    },
    {
      tab: 'Shows',
      summary:
        'Switch smoothly between List and adaptive Grid views, see unread counts and colored folder tags at a glance, and long-press to assign folders.',
      detailPoints: [
        'Toggle List or adaptive artwork Grid layout',
        'Quickly filter shows by unread activity or topic',
        'Long-press any show to reassign its folder immediately',
      ],
    },
    {
      tab: 'Downloads',
      summary:
        'Dedicated offline storage overview showing active downloads, total size, and one-tap Clear Played cleanup.',
      detailPoints: [
        'Track active downloads and total local footprint',
        'Configure Wi-Fi auto-download globally or per folder',
        'Remove listened files in one tap with Clear Played',
      ],
    },
  ] as ScreenTab[],
  privacyAndSpecs: {
    accountRequired: false,
    trackingOrAds: false,
    opmlSupport: 'Full import and export preserving folder structure',
    androidAuto: 'Native Media3 MediaLibraryService integration',
    permissionsUsed: [
      {
        name: 'INTERNET & ACCESS_NETWORK_STATE',
        purpose: 'Fetching RSS feeds, podcast artwork, and audio episodes.',
      },
      {
        name: 'FOREGROUND_SERVICE_MEDIA_PLAYBACK',
        purpose: 'Reliable background audio playback and Android Auto control.',
      },
      {
        name: 'POST_NOTIFICATIONS',
        purpose: 'Playback and download notifications on Android 13+.',
      },
    ],
    noBroadStoragePermission: true,
    noMicrophoneOrLocation: true,
  },
  faq: [
    {
      question: 'Do I need an account to use Audium?',
      answer:
        'No. Your subscriptions, custom folders, listening progress, and settings live locally on your device—no login, no cloud lock-in.',
    },
    {
      question: 'Can I bring my subscriptions from another podcast app?',
      answer:
        'Yes. Export an OPML file from your current podcast app and import it in Settings or Discover. Audium imports every feed and preserves your folder categories.',
    },
    {
      question: 'Does it support private or Patreon RSS feeds?',
      answer:
        'Yes. Tap RSS URL in Discover to paste any direct podcast feed link.',
    },
    {
      question: 'How does Android Auto work?',
      answer:
        'Connect your phone to Android Auto and Audium automatically exposes your custom folders in the exact order you arranged them, with newest-first unlistened episodes and one-tap Mark Listened & Remove.',
    },
    {
      question: 'Are recommendations powered by tracking or an AI cloud account?',
      answer:
        'No. Suggestions are queried directly from the public podcast directory using keywords from your local folder names and subscribed shows—filtering out feeds you already follow.',
    },
    {
      question: 'Does Audium have an OLED True Black mode?',
      answer:
        'Yes. Pick Match device, Light, Dark, or True Black (#000000) in Settings → Appearance, and toggle Material You wallpaper colors on or off anytime.',
    },
  ] as FaqItem[],
};

export const FOLDER_COLORS: FolderColorSwatch[] = [
  {
    key: 'default',
    label: 'Theme',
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
    sampleTopic: 'Economics',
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
    sampleShow: 'Systems Weekly',
  },
  {
    key: 'indigo',
    label: 'Indigo',
    lightTint: '#3949AB',
    lightContainer: '#E0E5FF',
    darkTint: '#9FA8DA',
    darkContainer: '#202752',
    sampleTopic: 'Longform',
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
    caption: 'Continue Listening queue, live squiggly progress, and suggestions.',
    recommendedTheme: 'Light',
  },
  {
    id: 'folders',
    filename: 'folders.png',
    label: 'Topic Folders',
    caption: 'Quick-jump strip, custom color shelves, and coral unread badges.',
    recommendedTheme: 'Light',
  },
  {
    id: 'player_dark',
    filename: 'player_dark.png',
    label: 'Now Playing',
    caption: 'Expressive play/pause morphing and live squiggly scrubber in dark mode.',
    recommendedTheme: 'Dark',
  },
  {
    id: 'shows_grid',
    filename: 'shows_grid.png',
    label: 'Shows Grid',
    caption: 'Adaptive cover grid with unread counts and folder color markers.',
    recommendedTheme: 'Light',
  },
  {
    id: 'discover_preview',
    filename: 'discover_preview.png',
    label: 'Discover Preview',
    caption: 'RSS preview sheet showing show description and recent episodes.',
    recommendedTheme: 'Dark',
  },
  {
    id: 'settings_nav',
    filename: 'settings_nav.png',
    label: 'Navigation Settings',
    caption: 'Bottom tab customization, Appearance mode, and OPML controls.',
    recommendedTheme: 'True Black',
  },
];

export const THEME_OPTIONS: { id: ThemeMode; label: string; bgHex: string; surfaceLabel: string }[] = [
  { id: 'light', label: 'Light', bgHex: '#F6F5F1', surfaceLabel: 'Warm Cream' },
  { id: 'dark', label: 'Dark', bgHex: '#101A1F', surfaceLabel: 'Deep Slate' },
  { id: 'true-black', label: 'True Black', bgHex: '#000000', surfaceLabel: 'OLED Black' },
];
