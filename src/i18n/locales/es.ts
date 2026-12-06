import type { TranslationCatalog } from './en.js';

/**
 * Spanish catalog. `satisfies TranslationCatalog` (the widened shape of `en.ts`)
 * makes typecheck fail whenever a key is missing or mistyped.
 */
const es = {
  meta: {
    title: 'Wisdom Duel — Juega en solitario o desafía a un amigo',
    description: 'Aprende el juego de cartas contra el bot o invita a un amigo a un duelo privado gratuito.',
  },
  common: {
    close: 'Cerrar',
    loading: 'Cargando…',
    loadingArena: 'Cargando la arena…',
    skipToContent: 'Saltar al contenido principal',
  },
  dialog: {
    close: 'Cerrar el diálogo',
  },
  nav: {
    label: 'Navegación principal',
    brandHome: 'Inicio de Wisdom Duel',
    home: 'Inicio',
    training: 'Entrenamiento',
    practice: 'Práctica',
    league: 'Liga',
    wagers: 'Duelos con apuesta',
    howToPlay: 'Cómo jugar',
    rules: 'Reglas',
    playerDuels: 'Duelos entre jugadores',
    duels: 'Duelos',
    challenge: 'Desafío semanal',
    challengeShort: 'Desafío',
    standings: 'Clasificación y premios',
    profile: 'Perfil',
    signIn: 'Iniciar sesión',
    signOut: 'Cerrar sesión',
    guest: 'Invitado',
    player: 'Jugador',
  },
  language: {
    label: 'Idioma',
    selectLabel: 'Idioma de la interfaz',
    description: 'Elige el idioma de la interfaz.',
    loadError: 'No se pudo cargar el idioma seleccionado. El inglés sigue activo.',
  },
  audio: {
    settingsLabel: 'Ajustes de sonido',
    soundOn: 'Sonido activado',
    soundOff: 'Sonido desactivado',
    muteSound: 'Silenciar el sonido',
    enableSound: 'Activar el sonido',
    settings: 'Ajustes de audio',
    dialogTitle: 'Sonido de la Confluencia',
    dialogIntro: 'Una banda sonora instrumental épica y efectos elementales de las cartas.',
    muteAll: 'Silenciar todo el sonido',
    music: 'Música',
    musicVolume: 'Volumen de la música',
    effects: 'Efectos',
    effectsVolume: 'Volumen de los efectos',
    dialogCaption: 'Prueba los sonidos y vuelve después a la mesa. Tus ajustes de volumen se recuerdan.',
    sample: {
      card: 'Carta',
      rotation: 'Rotación',
      damage: 'Daño',
      defense: 'Defensa',
      water: 'Agua',
      earth: 'Tierra',
      air: 'Aire',
      fire: 'Fuego',
    },
    soundFailed: 'El sonido no pudo iniciarse. Intenta activarlo de nuevo.',
    musicUnavailable: 'La música no está disponible. Los efectos de las cartas siguen listos.',
    musicRetry: 'La música no pudo iniciarse. Cambia el sonido e inténtalo otra vez.',
  },
  game: {
    cardsInHand_one: '{{count}} carta en la mano',
    cardsInHand_many: '{{count}} cartas en la mano',
    cardsInHand_other: '{{count}} cartas en la mano',
  },
} satisfies TranslationCatalog;

export default es;
