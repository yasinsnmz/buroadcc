import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

export interface ThemeColors {
  text: {
    heading: string;
    subheading: string;
    paragraph: string;
    light: string;
    gray: string;
    link: string;
    linkHover: string;
  };
  background: {
    page: string;
    section: string;
    sectionAlt: string;
    hero: string;
    footer: string;
    card: string;
    overlay: string;
  };
  button: {
    primary: string;
    primaryHover: string;
    primaryText: string;
    secondary: string;
    secondaryHover: string;
    secondaryText: string;
    outline: string;
    outlineHover: string;
  };
  navigation: {
    background: string;
    text: string;
    textHover: string;
    active: string;
    border: string;
  };
  ui: {
    border: string;
    borderDark: string;
    cardShadow: string;
    input: string;
    inputBorder: string;
    inputFocus: string;
  };
}

interface ThemeContextType {
  theme: ThemeColors;
  updateTheme: (newTheme: ThemeColors) => Promise<void>;
  resetTheme: () => Promise<void>;
  isLoading: boolean;
}

const defaultTheme: ThemeColors = {
  text: {
    heading: '#1e3a5f',
    subheading: '#2c4d73',
    paragraph: '#4a5568',
    light: '#ffffff',
    gray: '#6b7280',
    link: '#b8956a',
    linkHover: '#a68559',
  },
  background: {
    page: '#ffffff',
    section: '#f9fafb',
    sectionAlt: '#f3f4f6',
    hero: '#1e3a5f',
    footer: '#1e3a5f',
    card: '#ffffff',
    overlay: 'rgba(30, 58, 95, 0.9)',
  },
  button: {
    primary: '#b8956a',
    primaryHover: '#a68559',
    primaryText: '#ffffff',
    secondary: '#2c4d73',
    secondaryHover: '#1e3a5f',
    secondaryText: '#ffffff',
    outline: '#b8956a',
    outlineHover: '#a68559',
  },
  navigation: {
    background: '#1e3a5f',
    text: '#ffffff',
    textHover: '#b8956a',
    active: '#b8956a',
    border: 'rgba(255, 255, 255, 0.1)',
  },
  ui: {
    border: '#e5e7eb',
    borderDark: '#d1d5db',
    cardShadow: 'rgba(0, 0, 0, 0.1)',
    input: '#f9fafb',
    inputBorder: '#d1d5db',
    inputFocus: '#b8956a',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeColors>(defaultTheme);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    try {
      const { data } = await supabase
        .from('theme_settings')
        .select('colors')
        .eq('name', 'default')
        .maybeSingle();

      if (data?.colors) {
        setTheme(data.colors as ThemeColors);
        applyThemeToDocument(data.colors as ThemeColors);
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applyThemeToDocument = (themeColors: ThemeColors) => {
    const root = document.documentElement;

    root.style.setProperty('--color-text-heading', themeColors.text.heading);
    root.style.setProperty('--color-text-subheading', themeColors.text.subheading);
    root.style.setProperty('--color-text-paragraph', themeColors.text.paragraph);
    root.style.setProperty('--color-text-light', themeColors.text.light);
    root.style.setProperty('--color-text-gray', themeColors.text.gray);
    root.style.setProperty('--color-text-link', themeColors.text.link);
    root.style.setProperty('--color-text-link-hover', themeColors.text.linkHover);

    root.style.setProperty('--color-bg-page', themeColors.background.page);
    root.style.setProperty('--color-bg-section', themeColors.background.section);
    root.style.setProperty('--color-bg-section-alt', themeColors.background.sectionAlt);
    root.style.setProperty('--color-bg-hero', themeColors.background.hero);
    root.style.setProperty('--color-bg-footer', themeColors.background.footer);
    root.style.setProperty('--color-bg-card', themeColors.background.card);
    root.style.setProperty('--color-bg-overlay', themeColors.background.overlay);

    root.style.setProperty('--color-btn-primary', themeColors.button.primary);
    root.style.setProperty('--color-btn-primary-hover', themeColors.button.primaryHover);
    root.style.setProperty('--color-btn-primary-text', themeColors.button.primaryText);
    root.style.setProperty('--color-btn-secondary', themeColors.button.secondary);
    root.style.setProperty('--color-btn-secondary-hover', themeColors.button.secondaryHover);
    root.style.setProperty('--color-btn-secondary-text', themeColors.button.secondaryText);
    root.style.setProperty('--color-btn-outline', themeColors.button.outline);
    root.style.setProperty('--color-btn-outline-hover', themeColors.button.outlineHover);

    root.style.setProperty('--color-nav-bg', themeColors.navigation.background);
    root.style.setProperty('--color-nav-text', themeColors.navigation.text);
    root.style.setProperty('--color-nav-text-hover', themeColors.navigation.textHover);
    root.style.setProperty('--color-nav-active', themeColors.navigation.active);
    root.style.setProperty('--color-nav-border', themeColors.navigation.border);

    root.style.setProperty('--color-ui-border', themeColors.ui.border);
    root.style.setProperty('--color-ui-border-dark', themeColors.ui.borderDark);
    root.style.setProperty('--color-ui-card-shadow', themeColors.ui.cardShadow);
    root.style.setProperty('--color-ui-input', themeColors.ui.input);
    root.style.setProperty('--color-ui-input-border', themeColors.ui.inputBorder);
    root.style.setProperty('--color-ui-input-focus', themeColors.ui.inputFocus);

    document.body.style.backgroundColor = themeColors.background.page;
  };

  const updateTheme = async (newTheme: ThemeColors) => {
    try {
      const { error } = await supabase
        .from('theme_settings')
        .update({ colors: newTheme, updated_at: new Date().toISOString() })
        .eq('name', 'default');

      if (error) throw error;

      setTheme(newTheme);
      applyThemeToDocument(newTheme);
    } catch (error) {
      console.error('Error updating theme:', error);
      throw error;
    }
  };

  const resetTheme = async () => {
    await updateTheme(defaultTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, updateTheme, resetTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
