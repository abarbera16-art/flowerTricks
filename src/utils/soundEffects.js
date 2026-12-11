/**
 * FLOWER TRICKS — Gestor de efectos de sonido de interfaz
 * Precarga los audios locales en src/media/audio priorizando OGG con respaldo MP3.
 */

const SOUND_FILES = {
  addCart: {
    ogg: 'src/media/audio/add-cart.ogg',
    mp3: 'src/media/audio/add-cart.mp3',
  },
  favorite: {
    ogg: 'src/media/audio/favorite.ogg',
    mp3: 'src/media/audio/favorite.mp3',
  },
  darkMode: {
    ogg: 'src/media/audio/dark-mode.ogg',
    mp3: 'src/media/audio/dark-mode.mp3',
  },
  removeCart: {
    ogg: 'src/media/audio/remove-cart.ogg',
    mp3: 'src/media/audio/remove-cart.mp3',
  },
};

const preloadedAudioMap = new Map();
const activeAudioInstances = new Set();

let globalSoundMuted = (() => {
  try {
    return (
      typeof localStorage !== 'undefined' &&
      localStorage.getItem('ft_sound_muted') === 'true'
    );
  } catch {
    return false;
  }
})();

/**
 * Activa o desactiva el silencio global de todos los sonidos de la web.
 * @param {boolean} muted
 */
export function setGlobalSoundMuted(muted) {
  globalSoundMuted = Boolean(muted);
  if (globalSoundMuted) {
    activeAudioInstances.forEach((instance) => {
      try {
        instance.muted = true;
        instance.pause();
      } catch {
        // Ignorar errores al detener instancias activas
      }
    });
    activeAudioInstances.clear();
  }
}

/**
 * Indica si el silencio global está activo.
 * @returns {boolean}
 */
export function isGlobalSoundMuted() {
  return globalSoundMuted;
}

function supportsOggAudio() {
  if (typeof Audio === 'undefined') return false;
  const probe = new Audio();
  return Boolean(
    probe.canPlayType && probe.canPlayType('audio/ogg; codecs="vorbis"').replace('no', '')
  );
}

function getOrCreateAudio(soundKey) {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }

  const pair = SOUND_FILES[soundKey];
  if (!pair) return null;

  if (!preloadedAudioMap.has(soundKey)) {
    const chosenSrc = supportsOggAudio() ? pair.ogg : pair.mp3;
    const audio = new Audio(chosenSrc);
    audio.preload = 'auto';
    audio.volume = 1.0;
    preloadedAudioMap.set(soundKey, audio);
  }

  return preloadedAudioMap.get(soundKey);
}

/**
 * Precarga todos los efectos de sonido en memoria del navegador.
 */
export function preloadSounds() {
  Object.keys(SOUND_FILES).forEach((soundKey) => {
    const audio = getOrCreateAudio(soundKey);
    if (audio) {
      audio.load();
    }
  });
}

/**
 * Reproduce un efecto de sonido con volumen 1.0 sin cortar reproducciones previas.
 * @param {'addCart' | 'favorite' | 'darkMode' | 'removeCart'} soundKey
 */
export function playSound(soundKey) {
  if (globalSoundMuted) return;

  const baseAudio = getOrCreateAudio(soundKey);
  if (!baseAudio) return;

  try {
    const instance = baseAudio.cloneNode();
    instance.muted = globalSoundMuted;
    instance.volume = 1.0;
    instance.currentTime = 0;

    const cleanup = () => {
      activeAudioInstances.delete(instance);
    };
    activeAudioInstances.add(instance);
    instance.addEventListener('ended', cleanup, { once: true });
    instance.addEventListener('pause', cleanup, { once: true });

    const playPromise = instance.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(cleanup);
    }
  } catch {
    // Ignorar errores en entornos sin reproducción de audio
  }
}
