/* ==========================================================================
   MaturaHub — Minimalistyczny odtwarzacz audio CKE (zadania ze słuchu)
   Utrzymuje ciągłość odtwarzania między kliknięciami odpowiedzi i zadaniami
   korzystającymi z tego samego oficjalnego pliku MP3 CKE.
   ========================================================================== */

(function (global) {
  'use strict';

  const MH = global.MaturaHub;

  let audioEl = null;
  let activeUrl = null;
  let activeSheetId = null;
  let isSeeking = false;
  let lastVolume = 0.85;
  let loadError = false;

  function formatTime(secs) {
    if (!Number.isFinite(secs) || secs < 0) return '00:00';
    const total = Math.floor(secs);
    const mins = Math.floor(total / 60);
    const rem = total % 60;
    return String(mins).padStart(2, '0') + ':' + String(rem).padStart(2, '0');
  }

  function ensureAudioElement() {
    if (audioEl) return audioEl;
    audioEl = new Audio();
    audioEl.preload = 'metadata';
    audioEl.volume = lastVolume;

    audioEl.addEventListener('loadedmetadata', syncDomFromAudio);
    audioEl.addEventListener('durationchange', syncDomFromAudio);
    audioEl.addEventListener('timeupdate', syncDomFromAudio);
    audioEl.addEventListener('play', function () {
      loadError = false;
      syncDomFromAudio();
    });
    audioEl.addEventListener('pause', syncDomFromAudio);
    audioEl.addEventListener('ended', syncDomFromAudio);
    audioEl.addEventListener('volumechange', syncDomFromAudio);
    audioEl.addEventListener('error', function () {
      loadError = true;
      syncDomFromAudio();
    });

    return audioEl;
  }

  function syncDomFromAudio() {
    const root = document.getElementById('audio-player-root');
    if (!root || !audioEl) return;

    const playBtn = document.getElementById('audio-play-btn');
    const timeEl = document.getElementById('audio-time');
    const progressEl = document.getElementById('audio-progress');
    const muteBtn = document.getElementById('audio-mute-btn');
    const volumeEl = document.getElementById('audio-volume');
    const statusEl = document.getElementById('audio-status');
    const errorBox = document.getElementById('audio-error-box');

    const playing = !audioEl.paused && !audioEl.ended;
    const duration = Number.isFinite(audioEl.duration) ? audioEl.duration : 0;
    const current = Number.isFinite(audioEl.currentTime) ? audioEl.currentTime : 0;

    if (playBtn) {
      playBtn.setAttribute('aria-pressed', String(playing));
      playBtn.setAttribute('aria-label', playing ? 'Pauza' : 'Odtwórz nagranie');
      playBtn.innerHTML =
        (playing ? MH.getIcon('pause') : MH.getIcon('play')) +
        '<span>' +
        (playing ? 'Pauza' : 'Odtwórz') +
        '</span>';
    }

    if (timeEl) {
      timeEl.textContent = formatTime(current) + ' / ' + (duration > 0 ? formatTime(duration) : '--:--');
    }

    if (progressEl && !isSeeking) {
      const pct = duration > 0 ? Math.round((current / duration) * 1000) : 0;
      progressEl.value = String(pct);
      progressEl.disabled = !(duration > 0);
    }

    if (muteBtn) {
      const muted = audioEl.muted || audioEl.volume === 0;
      muteBtn.setAttribute('aria-label', muted ? 'Włącz dźwięk' : 'Wycisz dźwięk');
      muteBtn.setAttribute('title', muted ? 'Włącz dźwięk' : 'Wycisz dźwięk');
      muteBtn.innerHTML = muted ? MH.getIcon('volumeOff') : MH.getIcon('volumeOn');
    }

    if (volumeEl) {
      const volPct = audioEl.muted ? 0 : Math.round(audioEl.volume * 100);
      if (document.activeElement !== volumeEl) {
        volumeEl.value = String(volPct);
      }
    }

    if (statusEl) {
      if (loadError) {
        statusEl.textContent = 'Błąd połączenia z plikiem MP3';
        statusEl.className = 'tag tag--wrong';
      } else if (playing) {
        statusEl.textContent = 'Odtwarzanie';
        statusEl.className = 'tag tag--verified';
      } else if (current > 0 && current < duration) {
        statusEl.textContent = 'Wstrzymano';
        statusEl.className = 'tag';
      } else {
        statusEl.textContent = duration > 0 ? 'Gotowe' : 'Nagranie MP3';
        statusEl.className = 'tag';
      }
    }

    if (errorBox) {
      errorBox.style.display = loadError ? 'block' : 'none';
    }
  }

  function stopAudioPlayback() {
    if (!audioEl) return;
    audioEl.pause();
    audioEl.removeAttribute('src');
    audioEl.load();
    activeUrl = null;
    activeSheetId = null;
    loadError = false;
  }

  function renderAudioPlayer(task, sheet) {
    if (!task) return '';

    if (!task.audioUrl) {
      if (!task.listeningMissingReason) return '';
      return (
        '<div class="audio-player audio-player--missing">' +
        '<div class="audio-player__top">' +
        '<div>' +
        '<div class="audio-player__title">Nagranie do zadania ze słuchu</div>' +
        '<div class="audio-player__sub">' +
        MH.escapeHtml(task.listeningMissingReason) +
        '</div>' +
        '</div>' +
        '<span class="tag tag--pending">Brak nagrania</span>' +
        '</div>' +
        '</div>'
      );
    }

    const label = task.audioLabel || 'Oficjalne nagranie CKE (Rozumienie ze słuchu · MP3)';
    return (
      '<section class="audio-player" id="audio-player-root" aria-label="Odtwarzacz nagrania do zadania">' +
      '<div class="audio-player__top">' +
      '<div>' +
      '<div class="audio-player__title">' +
      MH.escapeHtml(label) +
      '</div>' +
      '<div class="audio-player__sub">' +
      'Źródło: oficjalny plik MP3 CKE (' +
      MH.escapeHtml(sheet ? sheet.code : '') +
      '). Odtwarzanie działa bez przerywania podczas zaznaczania odpowiedzi.' +
      '</div>' +
      '</div>' +
      '<span class="tag" id="audio-status">Nagranie MP3</span>' +
      '</div>' +
      '<div class="audio-player__controls">' +
      '<button type="button" class="btn btn--primary btn--sm audio-player__play" id="audio-play-btn" aria-pressed="false">' +
      MH.getIcon('play') +
      '<span>Odtwórz</span>' +
      '</button>' +
      '<div class="audio-player__timeline">' +
      '<input type="range" class="audio-range audio-range--progress" id="audio-progress" min="0" max="1000" value="0" aria-label="Pasek postępu i przewijanie nagrania" />' +
      '<span class="audio-player__time mono" id="audio-time">00:00 / --:--</span>' +
      '</div>' +
      '<div class="audio-player__volume">' +
      '<button type="button" class="btn btn--secondary btn--sm audio-player__mute" id="audio-mute-btn" aria-label="Wycisz dźwięk" title="Wycisz dźwięk">' +
      MH.getIcon('volumeOn') +
      '</button>' +
      '<input type="range" class="audio-range audio-range--vol" id="audio-volume" min="0" max="100" value="85" aria-label="Regulacja głośności" />' +
      '</div>' +
      '</div>' +
      '<div class="audio-player__error" id="audio-error-box" style="display:none;">' +
      'Nie udało się wczytać strumienia MP3 bezpośrednio w tej przeglądarce. ' +
      '<a class="action-link" href="' +
      MH.escapeHtml(task.audioUrl) +
      '" target="_blank" rel="noopener noreferrer">Otwórz nagranie w nowej karcie ' +
      MH.getIcon('external') +
      '</a>' +
      '</div>' +
      '</section>'
    );
  }

  function bindAudioPlayerEvents(task, sheet) {
    if (!task || !task.audioUrl) {
      if (audioEl && !audioEl.paused) {
        audioEl.pause();
      }
      return;
    }

    const audio = ensureAudioElement();
    const sheetId = sheet ? sheet.id : null;

    if (activeUrl !== task.audioUrl || activeSheetId !== sheetId) {
      audio.pause();
      loadError = false;
      activeUrl = task.audioUrl;
      activeSheetId = sheetId;
      audio.src = task.audioUrl;
      audio.load();
    }

    const playBtn = document.getElementById('audio-play-btn');
    const progressEl = document.getElementById('audio-progress');
    const muteBtn = document.getElementById('audio-mute-btn');
    const volumeEl = document.getElementById('audio-volume');

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (!audioEl) return;
        if (audioEl.paused || audioEl.ended) {
          loadError = false;
          const playPromise = audioEl.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {
              loadError = true;
              syncDomFromAudio();
            });
          }
        } else {
          audioEl.pause();
        }
      });
    }

    if (progressEl) {
      progressEl.addEventListener('pointerdown', function () {
        isSeeking = true;
      });
      progressEl.addEventListener('pointerup', function () {
        isSeeking = false;
      });
      progressEl.addEventListener('input', function (e) {
        if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
        const frac = Number(e.target.value) / 1000;
        const targetTime = Math.max(0, Math.min(audioEl.duration, frac * audioEl.duration));
        const timeEl = document.getElementById('audio-time');
        if (timeEl) {
          timeEl.textContent = formatTime(targetTime) + ' / ' + formatTime(audioEl.duration);
        }
        audioEl.currentTime = targetTime;
      });
      progressEl.addEventListener('change', function (e) {
        isSeeking = false;
        if (!audioEl || !Number.isFinite(audioEl.duration) || audioEl.duration <= 0) return;
        const frac = Number(e.target.value) / 1000;
        audioEl.currentTime = Math.max(0, Math.min(audioEl.duration, frac * audioEl.duration));
        syncDomFromAudio();
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', function () {
        if (!audioEl) return;
        if (audioEl.muted || audioEl.volume === 0) {
          audioEl.muted = false;
          if (audioEl.volume === 0) audioEl.volume = lastVolume > 0 ? lastVolume : 0.85;
        } else {
          if (audioEl.volume > 0) lastVolume = audioEl.volume;
          audioEl.muted = true;
        }
        syncDomFromAudio();
      });
    }

    if (volumeEl) {
      volumeEl.addEventListener('input', function (e) {
        if (!audioEl) return;
        const vol = Math.max(0, Math.min(1, Number(e.target.value) / 100));
        audioEl.volume = vol;
        audioEl.muted = vol === 0;
        if (vol > 0) lastVolume = vol;
        syncDomFromAudio();
      });
    }

    syncDomFromAudio();
  }

  global.MaturaHub = global.MaturaHub || {};
  global.MaturaHub.renderAudioPlayer = renderAudioPlayer;
  global.MaturaHub.bindAudioPlayerEvents = bindAudioPlayerEvents;
  global.MaturaHub.stopAudioPlayback = stopAudioPlayback;
})(window);
