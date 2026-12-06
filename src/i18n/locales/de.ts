import type { TranslationCatalog } from './en.js';

/**
 * German catalog. `satisfies TranslationCatalog` (the widened shape of `en.ts`)
 * makes typecheck fail whenever a key is missing or mistyped.
 */
const de = {
  meta: {
    title: 'Wisdom Duel — Allein spielen oder Freunde herausfordern',
    description: 'Lerne das Kartenspiel gegen den Bot oder lade eine Freundin oder einen Freund zu einem kostenlosen privaten Duell ein.',
  },
  common: {
    close: 'Schließen',
    loading: 'Wird geladen…',
    loadingArena: 'Arena wird geladen…',
    skipToContent: 'Zum Hauptinhalt springen',
  },
  dialog: {
    close: 'Dialog schließen',
  },
  nav: {
    label: 'Hauptnavigation',
    brandHome: 'Wisdom-Duel-Startseite',
    home: 'Startseite',
    training: 'Training',
    practice: 'Üben',
    league: 'Liga',
    wagers: 'Duelle mit Einsatz',
    howToPlay: 'Spielanleitung',
    rules: 'Regeln',
    playerDuels: 'Spielerduelle',
    duels: 'Duelle',
    challenge: 'Wochenherausforderung',
    challengeShort: 'Herausforderung',
    standings: 'Rangliste und Preise',
    profile: 'Profil',
    signIn: 'Anmelden',
    signOut: 'Abmelden',
    guest: 'Gast',
    player: 'Spieler',
  },
  language: {
    label: 'Sprache',
    selectLabel: 'Sprache der Benutzeroberfläche',
    description: 'Wähle die Sprache der Benutzeroberfläche.',
    loadError: 'Die gewählte Sprache konnte nicht geladen werden. Englisch bleibt aktiv.',
  },
  audio: {
    settingsLabel: 'Toneinstellungen',
    soundOn: 'Ton an',
    soundOff: 'Ton aus',
    muteSound: 'Ton stummschalten',
    enableSound: 'Ton einschalten',
    settings: 'Audioeinstellungen',
    dialogTitle: 'Klang der Konfluenz',
    dialogIntro: 'Eine epische Instrumentalmusik und elementare Karteneffekte.',
    muteAll: 'Gesamten Ton stummschalten',
    music: 'Musik',
    musicVolume: 'Musiklautstärke',
    effects: 'Effekte',
    effectsVolume: 'Effektlautstärke',
    dialogCaption: 'Probiere die Klänge aus und kehre dann zum Tisch zurück. Deine Lautstärke wird gespeichert.',
    sample: {
      card: 'Karte',
      rotation: 'Drehung',
      damage: 'Schaden',
      defense: 'Verteidigung',
      water: 'Wasser',
      earth: 'Erde',
      air: 'Luft',
      fire: 'Feuer',
    },
    soundFailed: 'Der Ton konnte nicht starten. Schalte ihn erneut ein.',
    musicUnavailable: 'Die Musik ist nicht verfügbar. Die Karteneffekte sind weiterhin bereit.',
    musicRetry: 'Die Musik konnte nicht starten. Schalte den Ton um und versuche es erneut.',
  },
  game: {
    cardsInHand_one: '{{count}} Karte auf der Hand',
    cardsInHand_many: '{{count}} Karten auf der Hand',
    cardsInHand_other: '{{count}} Karten auf der Hand',
  },
} satisfies TranslationCatalog;

export default de;
