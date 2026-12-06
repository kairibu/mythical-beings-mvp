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
    playerShort: 'Player {{id}}',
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
  history: {
    start: 'Start',
    drawKnowledge: 'Draw from the Market',
    rotateCreature: 'Rotate a Creature',
    summonKnowledge: 'Play a Knowledge card',
    rotateKnowledge: 'Rotate a Knowledge card',
    resolveEffect: 'Resolve effect',
    endTurn: 'End Turn',
    resign: 'Concede',
    reconnectWindow: 'Time to reconnect',
    turnTimeout: 'Turn expired',
    timeout: 'Time expired',
    suspend: 'Pause match',
    resume: 'Resume match',
  },
  cards: {
    wisdom: 'Wisdom {{value}}',
    requiresWisdom: 'Requires {{value}} Wisdom',
    damage: 'Damage {{value}}',
    defense: 'Defense {{value}}',
    cardEffect: 'Card effect',
    ally: 'Ally',
    spell: 'Spell',
    creature: 'Creature',
    typeLabel: '{{element}} {{subtype}}',
    element: {
      water: 'Water',
      earth: 'Earth',
      air: 'Air',
      fire: 'Fire',
      neutral: 'Neutral',
    },
    aerial5: 'Rotate opposing Creatures back one step',
    aerial2: 'Gain {{value}} Power',
    aquatic1: 'Rotate another Knowledge card one step',
    aquatic3: 'Block play on the opposing Creature',
    terrestrial3: 'Damage equal to this Creature’s Wisdom',
    terrestrial4: 'Discard opposing Knowledge cards requiring {{value}} Wisdom or less',
  },
  training: {
    guideFollowLesson: 'Follow the highlighted lesson action, or skip the tutorial to practise freely.',
    actionUnavailable: 'That action is not available.',
    concededPractice: 'You conceded the practice match.',
  },
  /** Catalog keys mirror the `ValidationErrorCode` union in `src/utils/validation.ts`. */
  validation: {
    gameIdRequired: 'Game ID is required',
    gameIdInvalidFormat: 'Invalid game ID format',
    duplicateCards: 'Duplicate cards in selection',
    tooManyCards: 'Too many cards selected',
    invalidCardSelection: 'Invalid card selection',
    notAuthenticated: 'User not authenticated',
    invalidUserId: 'Invalid user ID',
    invalidUserData: 'Invalid user data',
  },
  /**
   * Table-motion badges and screen-reader announcements. Card names, effect labels and
   * reasons (`cue.label`, `cue.reason`) are engine-owned English text (Phase 4 boundary);
   * these keys cover the app-owned words around them.
   */
  motion: {
    defense: 'Defense',
    defenseAmount: '{{amount}} Defense',
    defenseBypassed: 'Defense bypassed',
    bypassesDefense: '{{label}} bypasses Defense',
    blocked: '{{count}} blocked',
    blockedAll: 'Blocked {{count}}',
    fullyBlocked: 'Fully blocked',
    damage: '{{count}} damage',
    power: 'Power',
    powerGain: '+{{amount}} Power',
    powerLoss: '−{{amount}} Power',
    leftPlay: 'left play',
    hiddenCard: 'Hidden card',
    eligibleTarget: 'Eligible target',
    discards: 'Discards',
    actionAvailable: '+{{count}} action',
    actionAvailableTurn: '+{{count}} action available this turn',
    optionalSkipped: 'Optional effect skipped',
    wisdomChange: 'Wisdom {{before}} → {{after}}',
    detail: {
      reverse: 'Rotate back',
      rotate: 'Rotate',
      choose: 'Choose a target',
      bonus: '+1 action next turn',
      available: 'Extra action available',
      free: 'No action spent',
      skip: 'Effect skipped',
      play: 'Played',
      draw: 'Draw',
      discard: 'Discard',
      effect: 'Effect',
    },
    zone: {
      your: 'your',
      opposing: 'opposing',
      opponent: 'opponent’s',
      player1: 'Player 1’s',
      player2: 'Player 2’s',
      yourHand: 'your hand',
      opponentsHand: 'opponent’s hand',
      player1Hand: 'Player 1’s hand',
      player2Hand: 'Player 2’s hand',
      creature: 'Creature',
      market: 'Market',
      theMarket: 'the Market',
      deck: 'Deck',
      hand: 'hand',
      board: 'the board',
    },
  },
  /** Keys mirror the `CallNotice` union in `src/calls/useInvitationCall.ts`. */
  call: {
    callTimedOut: 'The call timed out. You can start a new call.',
    invitationEnded: 'The invitation or call has ended.',
    joinFailed: 'Could not join this call. Try again.',
    confirmFailed: 'Could not confirm your invitation. Try again.',
    declineFailed: 'Could not decline the invitation. Try again.',
    broadcastDisconnected: 'The public broadcast disconnected. Start a new call to try again.',
    cameraUnavailable: 'Camera unavailable. Check your browser permissions.',
    microphoneUnavailable: 'Microphone unavailable. Check your browser permissions.',
    connectionLost: 'Connection lost. You can start a new call.',
    connectFailed: 'Could not connect the call. You can try again.',
    serviceUnavailable: 'The call service is unavailable. You can keep playing.',
    relayRenewFailed: 'Could not renew the private relay. You can start a new call.',
    relayConnectFailed: 'The private relay could not connect. You can try again.',
    peerLeft: 'Your opponent left the call.',
  },
  /** Keys mirror the `GameInitErrorCode` union in `src/hooks/useGameInitialization.ts`. */
  gameInit: {
    selectedCreaturesIncomplete: 'Selected creature data is missing or incomplete.',
    stillInitializing: 'This match is still initializing. Try watching again once play has started.',
    initialStateSaveFailed: 'Failed to save the initial game state.',
    gameNotFound: 'Game not found or unable to load its initial state.',
    setupFailed: 'Failed to set up the game. Refresh and try again.',
  },
  /** Keys referenced by `src/config/release.ts`. */
  release: {
    pvpDisabled: 'Wisdom Duel multiplayer is disabled while the Training Preview is active.',
    trainingPreview: 'Training Preview',
    championship: 'The competitive league and optional wager duels will open after validation. Training remains available.',
  },
  /** Keys mirror the backend/SDK error codes surfaced by `competitiveErrorCode`. */
  errors: {
    unexpected: 'Could not complete the request. Refresh and try again.',
    admissionClosed: 'The queue is temporarily closed.',
    challengeUnavailable: 'The queue is closed for this edition.',
    seasonUnavailable: 'This season is not open yet or its queue has closed.',
    queueCooldown: 'Wait five minutes before joining the queue again.',
    alreadyActive: 'You are already in the queue or in a duel.',
    roomUnavailable: 'This invitation has expired, was cancelled, or has already been used.',
    persistentAccountRequired: 'Sign in with a permanent Play Hub account.',
    selectionImmutable: 'You have already confirmed your team.',
    selectionUnavailable: 'The team selection timer has expired.',
    ruleViolation: 'That move is unavailable. Choose another action.',
    suspended: 'The duel is under review. Both clocks are paused.',
    versionConflict: 'The board has changed. Choose your move again.',
    fiveCreaturesRequired: 'You need five different eligible creatures for a wager duel. You can still play in the free league.',
    insufficientGem: 'Your GEM balance is not enough for this wager.',
    verifiedWalletRequired: 'Link and verify your Polygon wallet before continuing.',
    bothSelectionsRequired: 'Waiting for both players to confirm their teams.',
    finalityUnavailable: 'Final network confirmation is unavailable. The operation stays pending.',
    adminRequired: 'This account does not have admin access.',
    reviewIncomplete: 'The review has not finished yet or there are unresolved claims.',
    transactionSubmitted: 'The transaction was submitted. Refresh the check; do not submit it again.',
    walletChanged: 'The wallet account changed. Select the account linked to the match again.',
    wrongChain: 'Select the Polygon network in your wallet.',
    authorizationExpired: 'The authorization expired. Refresh the operation to get a new one.',
    insufficientDistinctCreatures: 'These collections need six distinct creatures between them. Try another opponent.',
    ownershipRequired: 'Verify the Polygon wallet that owns your three creatures.',
    ownershipUnavailable: 'Ownership could not be verified. Try again shortly.',
    threeCreaturesRequired: 'Your verified wallet needs three different creatures.',
    hardcoreUnavailable: 'The card-only escrow is not available yet.',
    connectionFailed: 'Could not reach the server. Try again.',
    matchNotPlayable: 'The duel is over or has not started yet.',
    distributionLocked: 'The distribution has already been approved and is closed to changes.',
    reviewWindowClosed: 'The claims window has already ended.',
    gemInvalidAmount: 'Enter a positive GEM amount.',
    gemFractionTooLong: 'The amount has too many decimal places.',
    invitationRequired: 'Enter the invitation link or the room code your friend shared.',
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
