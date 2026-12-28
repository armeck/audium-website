import { useEffect, useState } from 'react';
import type { ThemeMode } from './data/audium';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FolderColorsSection } from './components/FolderColorsSection';
import { SpotlightsSection } from './components/SpotlightsSection';
import { GallerySection } from './components/GallerySection';
import { PrivacyAndFaqSection } from './components/PrivacyAndFaqSection';
import { BetaCtaSection } from './components/BetaCtaSection';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'audium-theme';

function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark' || saved === 'true-black') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (!window.localStorage.getItem(STORAGE_KEY)) {
          setTheme(event.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(event.matches ? 'dark' : 'light');
      }
    };
    media.addEventListener('change', onSystemChange);
    return () => media.removeEventListener('change', onSystemChange);
  }, []);

  const handleThemeChange = (next: ThemeMode) => {
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}>
      <Header />
      <main>
        <HeroSection theme={theme} onThemeChange={handleThemeChange} />
        <FeaturesSection />
        <FolderColorsSection theme={theme} />
        <SpotlightsSection />
        <GallerySection />
        <PrivacyAndFaqSection />
        <BetaCtaSection />
      </main>
      <Footer />
    </div>
  );
}
