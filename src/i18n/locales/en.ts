/**
 * English source catalog — the single source of truth for every message key.
 *
 * Conventions:
 * - Keys are nested; i18next reads them with `keySeparator: '.'` (`t('common.close')`).
 * - Interpolation uses i18next's default `{{name}}` syntax (not ICU).
 * - Counts use i18next plural suffixes (`key_one`, `key_other`, …). Pass `{ count }`
 *   to `t()` so the active locale's CLDR rules pick the suffix; never branch on
 *   `count === 1` by hand.
 * - Plural suffixes are declared here for the union of the CLDR categories used by
 *   the locales shipped today (en: one/other, de: one/other, es+fr: one/many/other).
 *   A locale only ever resolves the suffixes its own `Intl.PluralRules` produces, so
 *   the extra `_many` form is inert for English and German. When a locale with new
 *   categories is added, add its suffixes here and to every catalog.
 *
 * Keep this object `as const`: the literal types feed `src/i18n/types.d.ts`, which
 * type-checks `t()` keys and interpolation values.
 */
export const en = {
  meta: {
    title: 'Wisdom Duel — Play solo or challenge a friend',
    description: 'Learn the card game against the bot or invite a friend to a free private duel.',
  },
  common: {
    close: 'Close',
    loading: 'Loading…',
    loadingArena: 'Loading arena…',
    skipToContent: 'Skip to main content',
  },
  dialog: {
    close: 'Close dialog',
  },
  nav: {
    label: 'Main navigation',
    brandHome: 'Wisdom Duel home',
    home: 'Home',
    training: 'Training',
    practice: 'Practice',
    league: 'League',
    wagers: 'Wagered duels',
    howToPlay: 'How to Play',
    rules: 'Rules',
    playerDuels: 'Player duels',
    duels: 'Duels',
    challenge: 'Weekly Challenge',
    challengeShort: 'Challenge',
    standings: 'Standings and prizes',
    profile: 'Profile',
    signIn: 'Sign In',
    signOut: 'Sign Out',
    guest: 'Guest',
    player: 'Player',
  },
  language: {
    label: 'Language',
    selectLabel: 'Interface language',
    description: 'Choose the language of the interface.',
    loadError: 'The selected language could not be loaded. English is still active.',
  },
  audio: {
    settingsLabel: 'Sound settings',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    muteSound: 'Mute sound',
    enableSound: 'Enable sound',
    settings: 'Audio settings',
    dialogTitle: 'Sound of the Confluence',
    dialogIntro: 'An epic instrumental score and elemental card effects.',
    muteAll: 'Mute all sound',
    music: 'Music',
    musicVolume: 'Music volume',
    effects: 'Effects',
    effectsVolume: 'Effects volume',
    dialogCaption: 'Try the sounds, then return to the table. Your volume choices are remembered.',
    sample: {
      card: 'Card',
      rotation: 'Rotation',
      damage: 'Damage',
      defense: 'Defense',
      water: 'Water',
      earth: 'Earth',
      air: 'Air',
      fire: 'Fire',
    },
    soundFailed: 'Sound could not start. Try enabling it again.',
    musicUnavailable: 'Music is unavailable. Card effects are still ready.',
    musicRetry: 'Music could not start. Toggle sound to try again.',
  },
  game: {
    cardsInHand_one: '{{count}} card in hand',
    cardsInHand_many: '{{count}} cards in hand',
    cardsInHand_other: '{{count}} cards in hand',
  },
} as const;

/**
 * Widened structural shape of a catalog: identical nesting and keys, plain `string`
 * leaves. Locale catalogs use this with `satisfies` so TypeScript enforces complete
 * translations without demanding English's literal values.
 */
export type CatalogShape<T> = {
  [K in keyof T]: T[K] extends string ? string : CatalogShape<T[K]>;
};

/** Catalog type every locale must implement, derived from the English source. */
export type TranslationCatalog = CatalogShape<typeof en>;

export default en;
