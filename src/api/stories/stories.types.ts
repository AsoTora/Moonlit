export interface Voice {
  cover_url: string;
  id: number;
  is_free: boolean;
  name: string;
}

export interface AudioRecording {
  audio_url: string;
  created_at_timestamp: string;
  duration: number;
  id: number;
  name: string;
  size: number;
  story_id: number;
  updated_at_timestamp: string;
  voices: Voice;
  locale?: string;
}

export interface Story {
  author: string;
  category_ids: Array<number>;
  created_at_timestamp: string;
  description: string;
  description_large: string;
  full_cover_url: string;
  id: number;
  is_coming_soon: boolean;
  is_featuring: boolean;
  is_free: boolean;
  medium_cover_url: string;
  name: string;
  played_count: number;
  revision: number;
  small_cover_url: string;
  type: number;
  updated_at_timestamp: string;
  available_locales?: string[];
  is_fallback?: boolean;
  locale?: string;
}

export interface LanguageOption {
  code: string;
  english_name: string;
  fallback_code: string | null;
  language: string;
  native_name: string;
  region: string | null;
  story_count: number;
}

export type StoryFallbackMode = 'en' | 'none';

export interface StoryCatalogParams {
  fallback?: StoryFallbackMode;
  locale?: string;
  region?: string | null;
}

export interface GetStoriesResponse {
  data: Story[];
}

export interface GetAudioRecordingsResponse {
  data: AudioRecording[];
}

export interface GetLanguagesResponse {
  data: LanguageOption[];
}
