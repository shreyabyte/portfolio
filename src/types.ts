export type ThemeMode = 'dark' | 'light';

export interface AchievementItem {
  title: string;
  result: string;
  detail?: string;
  featured?: boolean;
  earnedCertificates?: { name: string; url?: string }[];
  credentialProfileUrl?: string;
}
