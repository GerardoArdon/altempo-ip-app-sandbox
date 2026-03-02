import i18n from '@/locales/i18n';
import { useTranslation } from 'react-i18next';

// Instrument Types - Based on core_instrumenttype_rows.csv
export const INSTRUMENT_TYPES = [
  { id: 3, name: 'musical_instruments' },
  { id: 4, name: 'amplify_and_sound' },
  { id: 5, name: 'illumination' },
  { id: 6, name: 'video_and_screens' },
  { id: 7, name: 'scenario_and_structure' },
  { id: 8, name: 'energy_and_cables' },
  { id: 9, name: 'scenography' },
  { id: 10, name: 'production_and_logistics' },
  { id: 11, name: 'communication_and_control' },
  { id: 12, name: 'ambiance_and_visuals' },
  { id: 13, name: 'streaming_and_recording' },
  { id: 14, name: 'security' },
  { id: 15, name: 'transportation_and_storage' },
] as const;

// Instrument Categories - Based on core_instrumentcategory_rows.csv
export const INSTRUMENT_CATEGORIES = [
  { id: 1, name: 'strings', type_id: 3 },
  { id: 2, name: 'woodwind', type_id: 3 },
  { id: 3, name: 'brass', type_id: 3 },
  { id: 4, name: 'percussion', type_id: 3 },
  { id: 5, name: 'keyboards', type_id: 3 },
  { id: 6, name: 'electronics', type_id: 3 },
  { id: 7, name: 'consoles_and_mixers', type_id: 4 },
  { id: 8, name: 'monitors', type_id: 4 },
  { id: 9, name: 'amplifiers', type_id: 4 },
  { id: 10, name: 'microphones', type_id: 4 },
  { id: 11, name: 'processors_and_interfaces', type_id: 4 },
  { id: 12, name: 'cables_and_accessories', type_id: 4 },
  { id: 13, name: 'PAR_LED_lights', type_id: 5 },
  { id: 14, name: 'moving_heads', type_id: 5 },
  { id: 15, name: 'wash_spot_strobe', type_id: 5 },
  { id: 16, name: 'effects', type_id: 5 },
  { id: 17, name: 'DMX_controllers', type_id: 5 },
  { id: 18, name: 'LED_screens', type_id: 6 },
  { id: 19, name: 'projectors', type_id: 6 },
  { id: 20, name: 'cameras', type_id: 6 },
  { id: 21, name: 'switchers_and_video_mixers', type_id: 6 },
  { id: 22, name: 'platforms', type_id: 7 },
  { id: 23, name: 'structures_and_truss', type_id: 7 },
  { id: 24, name: 'backline_and_support', type_id: 7 },
  { id: 25, name: 'curtains', type_id: 7 },
  { id: 26, name: 'energy_source', type_id: 8 },
  { id: 27, name: 'extensions_and_connections', type_id: 8 },
  { id: 28, name: 'regulators_and_ups', type_id: 8 },
  { id: 29, name: 'music_stands', type_id: 9 },
  { id: 30, name: 'chairs_and_stools', type_id: 9 },
  { id: 31, name: 'carpets', type_id: 9 },
  { id: 32, name: 'cases_and_flight_cases', type_id: 9 },
  { id: 33, name: 'transport', type_id: 15 },
  { id: 34, name: 'technicians', type_id: 10 },
  { id: 35, name: 'security_and_control', type_id: 10 },
  { id: 36, name: 'dressing_rooms', type_id: 10 },
  { id: 37, name: 'intercoms', type_id: 11 },
  { id: 38, name: 'wireless_systems', type_id: 11 },
  { id: 39, name: 'talkback_cue', type_id: 11 },
  { id: 40, name: 'scenography_decoration', type_id: 9 },
  { id: 41, name: 'projectors_and_mapping', type_id: 12 },
  { id: 42, name: 'audio', type_id: 13 },
  { id: 43, name: 'video', type_id: 13 },
  { id: 44, name: 'protection_emergencies', type_id: 14 },
  { id: 45, name: 'racks', type_id: 15 },
] as const;

// React Hook to get type display name by ID
export const useTypeDisplayName = () => {
  const { t } = useTranslation('instruments');
  return (typeId: number): string => {
    const type = INSTRUMENT_TYPES.find(t => t.id === typeId);
    return type ? t(`types.${type.name}`) : t('unknown');
  };
};

// React Hook to get category display name by ID
export const useCategoryDisplayName = () => {
  const { t } = useTranslation('instruments');
  return (categoryId: number): string => {
    const category = INSTRUMENT_CATEGORIES.find(c => c.id === categoryId);
    return category ? t(`categories.${category.name}`) : t('unknown');
  };
};

// React Hook to get category display name by name (for public profiles)
export const useCategoryDisplayNameByName = () => {
  const { t } = useTranslation('instruments');
  return (categoryName: string): string => {
    const category = INSTRUMENT_CATEGORIES.find(c => c.name === categoryName);
    return category ? t(`categories.${category.name}`) : categoryName;
  };
};

// React Hook to translate instrument by name field (the main one to use for instruments)
export const useInstrumentTranslation = () => {
  const { t } = useTranslation('instruments');
  return (name: string, fallbackDescription?: string): string => {
    // Try to translate using the name field (e.g., "acoustic_guitar")
    const translated = t(`instruments.${name}`, { defaultValue: fallbackDescription || name });
    return translated;
  };
};

// Non-hook helpers for non-React contexts (use with caution, may not have translations loaded)
export const getTypeDisplayName = (typeId: number): string => {
  const type = INSTRUMENT_TYPES.find(t => t.id === typeId);
  return type ? i18n.t(`instruments:types.${type.name}`) : i18n.t('instruments:unknown');
};

export const getCategoryDisplayName = (categoryId: number): string => {
  const category = INSTRUMENT_CATEGORIES.find(c => c.id === categoryId);
  return category ? i18n.t(`instruments:categories.${category.name}`) : i18n.t('instruments:unknown');
};

export const getCategoryDisplayNameByName = (categoryName: string): string => {
  const category = INSTRUMENT_CATEGORIES.find(c => c.name === categoryName);
  return category ? i18n.t(`instruments:categories.${category.name}`) : categoryName;
};

// Helper function to get categories by type
export const getCategoriesByType = (typeId: number) => {
  return INSTRUMENT_CATEGORIES.filter(c => c.type_id === typeId);
};
