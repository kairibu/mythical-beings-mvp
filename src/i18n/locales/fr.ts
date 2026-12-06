import type { TranslationCatalog } from './en.js';

/**
 * French catalog. `satisfies TranslationCatalog` (the widened shape of `en.ts`)
 * makes typecheck fail whenever a key is missing or mistyped.
 */
const fr = {
  meta: {
    title: 'Wisdom Duel — Jouez en solo ou défiez un ami',
    description: 'Apprenez le jeu de cartes contre le bot ou invitez un ami à un duel privé gratuit.',
  },
  common: {
    close: 'Fermer',
    loading: 'Chargement…',
    loadingArena: 'Chargement de l’arène…',
    skipToContent: 'Aller au contenu principal',
  },
  dialog: {
    close: 'Fermer la boîte de dialogue',
  },
  nav: {
    label: 'Navigation principale',
    brandHome: 'Accueil de Wisdom Duel',
    home: 'Accueil',
    training: 'Entraînement',
    practice: 'S’entraîner',
    league: 'Ligue',
    wagers: 'Duels avec mise',
    howToPlay: 'Comment jouer',
    rules: 'Règles',
    playerDuels: 'Duels entre joueurs',
    duels: 'Duels',
    challenge: 'Défi hebdomadaire',
    challengeShort: 'Défi',
    standings: 'Classement et prix',
    profile: 'Profil',
    signIn: 'Se connecter',
    signOut: 'Se déconnecter',
    guest: 'Invité',
    player: 'Joueur',
  },
  language: {
    label: 'Langue',
    selectLabel: 'Langue de l’interface',
    description: 'Choisissez la langue de l’interface.',
    loadError: 'La langue sélectionnée n’a pas pu être chargée. L’anglais reste actif.',
  },
  audio: {
    settingsLabel: 'Réglages du son',
    soundOn: 'Son activé',
    soundOff: 'Son désactivé',
    muteSound: 'Couper le son',
    enableSound: 'Activer le son',
    settings: 'Réglages audio',
    dialogTitle: 'Son de la Confluence',
    dialogIntro: 'Une musique instrumentale épique et des effets élémentaires de cartes.',
    muteAll: 'Couper tout le son',
    music: 'Musique',
    musicVolume: 'Volume de la musique',
    effects: 'Effets',
    effectsVolume: 'Volume des effets',
    dialogCaption: 'Essayez les sons, puis revenez à la table. Vos réglages de volume sont mémorisés.',
    sample: {
      card: 'Carte',
      rotation: 'Rotation',
      damage: 'Dégâts',
      defense: 'Défense',
      water: 'Eau',
      earth: 'Terre',
      air: 'Air',
      fire: 'Feu',
    },
    soundFailed: 'Le son n’a pas pu démarrer. Essayez de l’activer à nouveau.',
    musicUnavailable: 'La musique n’est pas disponible. Les effets de cartes restent prêts.',
    musicRetry: 'La musique n’a pas pu démarrer. Basculez le son pour réessayer.',
  },
  game: {
    cardsInHand_one: '{{count}} carte en main',
    cardsInHand_many: '{{count}} cartes en main',
    cardsInHand_other: '{{count}} cartes en main',
  },
} satisfies TranslationCatalog;

export default fr;
