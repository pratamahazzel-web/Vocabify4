/**
 * Vocabify FX, Tactile Click SFX, Language Settings & Spotify-Style Music Studio
 * - Pure Web Audio API synthesized study tracks (10 tracks) + live iTunes song preview search
 * - Tactile mechanical/bubble click SFX on every interactive button, link & card
 * - Global Language Settings (ID / EN UI + US / UK pronunciation accent + SFX toggle)
 * - Positioned bottom-right so left Sidebar & Logout Account button are never covered
 */
(function () {
    'use strict';

    const LS_ON     = 'vocabify_music_on';
    const LS_TRACK  = 'vocabify_music_track';
    const LS_VOL    = 'vocabify_music_vol';
    const LS_SFX    = 'vocabify_sfx_on';
    const LS_LANG   = 'vocabify_ui_lang';
    const LS_ACCENT = 'vocabify_voice_accent';

    /* ==================== 1. CURATED BUILT-IN TRACK LIBRARY (10 TRACKS) ==================== */
    const TRACKS = {
        cozy: {
            id: 'cozy',
            name: 'Cozy Lo-Fi',
            artist: 'Vocabify Beats',
            genre: 'Lo-Fi',
            icon: '☕',
            bpm: 74,
            wave: 'triangle',
            cutoff: 1250,
            chords: [
                [261.63, 329.63, 392.00, 493.88],
                [220.00, 261.63, 329.63, 392.00],
                [174.61, 220.00, 261.63, 329.63],
                [196.00, 246.94, 293.66, 329.63],
            ],
            melody: [523.25, 659.25, 587.33, 493.88, 440.00, 523.25, 659.25, 783.99,
                     698.46, 659.25, 587.33, 523.25, 587.33, 659.25, 587.33, 493.88],
        },
        marimba: {
            id: 'marimba',
            name: 'Pastel Marimba',
            artist: 'Vocabify Beats',
            genre: 'Focus',
            icon: '🌸',
            bpm: 90,
            wave: 'sine',
            cutoff: 1900,
            chords: [
                [174.61, 220.00, 261.63, 329.63],
                [196.00, 246.94, 293.66, 349.23],
                [220.00, 261.63, 329.63, 392.00],
                [261.63, 329.63, 392.00, 493.88],
            ],
            melody: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.00,
                     523.25, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25],
        },
        piano: {
            id: 'piano',
            name: 'Calm Piano',
            artist: 'Vocabify Classical',
            genre: 'Piano',
            icon: '🎹',
            bpm: 64,
            wave: 'sine',
            cutoff: 1100,
            chords: [
                [293.66, 349.23, 440.00, 523.25],
                [196.00, 246.94, 293.66, 349.23],
                [261.63, 329.63, 392.00, 493.88],
                [220.00, 261.63, 329.63, 392.00],
            ],
            melody: [440.00, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88, 440.00,
                     392.00, 440.00, 523.25, 659.25, 587.33, 523.25, 440.00, 392.00],
        },
        rainjazz: {
            id: 'rainjazz',
            name: 'Rainy Cafe Jazz',
            artist: 'Midnight Espresso',
            genre: 'Jazz',
            icon: '🌧️',
            bpm: 68,
            wave: 'triangle',
            cutoff: 1350,
            chords: [
                [220.00, 261.63, 329.63, 392.00],
                [293.66, 349.23, 440.00, 523.25],
                [196.00, 246.94, 329.63, 349.23],
                [261.63, 329.63, 392.00, 493.88],
            ],
            melody: [659.25, 587.33, 523.25, 493.88, 440.00, 493.88, 523.25, 659.25,
                     587.33, 523.25, 440.00, 392.00, 440.00, 523.25, 587.33, 493.88],
        },
        sakura: {
            id: 'sakura',
            name: 'Sakura Study Breeze',
            artist: 'Kyoto Lo-Fi',
            genre: 'Lo-Fi',
            icon: '🍡',
            bpm: 78,
            wave: 'sine',
            cutoff: 1650,
            chords: [
                [220.00, 293.66, 329.63, 440.00],
                [174.61, 220.00, 293.66, 349.23],
                [196.00, 246.94, 293.66, 392.00],
                [220.00, 261.63, 329.63, 440.00],
            ],
            melody: [659.25, 783.99, 880.00, 659.25, 587.33, 523.25, 587.33, 659.25,
                     783.99, 880.00, 1046.50, 880.00, 783.99, 659.25, 587.33, 523.25],
        },
        midnight: {
            id: 'midnight',
            name: 'Midnight City Synth',
            artist: 'Pastel Wave',
            genre: 'Lo-Fi',
            icon: '🌙',
            bpm: 84,
            wave: 'triangle',
            cutoff: 1450,
            chords: [
                [246.94, 293.66, 369.99, 440.00],
                [196.00, 246.94, 293.66, 369.99],
                [220.00, 261.63, 329.63, 392.00],
                [196.00, 246.94, 293.66, 329.63],
            ],
            melody: [587.33, 659.25, 739.99, 659.25, 587.33, 493.88, 587.33, 659.25,
                     739.99, 880.00, 739.99, 659.25, 587.33, 523.25, 493.88, 440.00],
        },
        focusalpha: {
            id: 'focusalpha',
            name: 'Deep Library Focus',
            artist: 'Focus Lab',
            genre: 'Focus',
            icon: '🧠',
            bpm: 60,
            wave: 'sine',
            cutoff: 980,
            chords: [
                [261.63, 329.63, 392.00, 493.88],
                [261.63, 329.63, 392.00, 440.00],
                [174.61, 220.00, 261.63, 329.63],
                [196.00, 246.94, 293.66, 392.00],
            ],
            melody: [392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 392.00, 440.00,
                     523.25, 587.33, 523.25, 440.00, 392.00, 349.23, 329.63, 293.66],
        },
        musicbox: {
            id: 'musicbox',
            name: 'Starlight Music Box',
            artist: 'Lullaby Studio',
            genre: 'Piano',
            icon: '✨',
            bpm: 72,
            wave: 'sine',
            cutoff: 2200,
            chords: [
                [261.63, 329.63, 392.00],
                [220.00, 261.63, 329.63],
                [174.61, 220.00, 261.63],
                [196.00, 246.94, 293.66],
            ],
            melody: [783.99, 659.25, 523.25, 659.25, 783.99, 880.00, 783.99, 659.25,
                     587.33, 659.25, 783.99, 659.25, 523.25, 587.33, 659.25, 523.25],
        },
        sunnyacoustic: {
            id: 'sunnyacoustic',
            name: 'Sunday Morning Chill',
            artist: 'Indie Garden',
            genre: 'Focus',
            icon: '☀️',
            bpm: 88,
            wave: 'triangle',
            cutoff: 1750,
            chords: [
                [196.00, 246.94, 293.66, 369.99],
                [220.00, 261.63, 329.63, 392.00],
                [261.63, 329.63, 392.00, 493.88],
                [293.66, 369.99, 440.00, 523.25],
            ],
            melody: [587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25,
                     659.25, 783.99, 880.00, 783.99, 659.25, 587.33, 523.25, 493.88],
        },
        rhodes: {
            id: 'rhodes',
            name: 'Late Night Warm Keys',
            artist: 'Electric Keys',
            genre: 'Jazz',
            icon: '🎧',
            bpm: 70,
            wave: 'sine',
            cutoff: 1300,
            chords: [
                [174.61, 220.00, 261.63, 329.63],
                [220.00, 261.63, 329.63, 392.00],
                [293.66, 349.23, 440.00, 523.25],
                [196.00, 246.94, 293.66, 349.23],
            ],
            melody: [523.25, 493.88, 440.00, 392.00, 440.00, 493.88, 523.25, 587.33,
                     659.25, 587.33, 523.25, 493.88, 440.00, 392.00, 440.00, 523.25],
        }
    };

    const TRACK_KEYS = Object.keys(TRACKS);

    /* ==================== 2. AUDIO ENGINE & STATE ==================== */
    let ctx = null;
    let masterGain = null;
    let sfxGain = null;
    let filterNode = null;
    let noiseBuffer = null;
    let stepTimer = null;
    let stepIndex = 0;

    let musicOn = localStorage.getItem(LS_ON) !== 'false';
    let sfxOn = localStorage.getItem(LS_SFX) !== 'false';
    let trackKey = TRACKS[localStorage.getItem(LS_TRACK)] ? localStorage.getItem(LS_TRACK) : 'cozy';
    let volume = parseFloat(localStorage.getItem(LS_VOL) || '0.28');
    if (isNaN(volume) || volume < 0 || volume > 1) volume = 0.28;

    let uiLang = localStorage.getItem(LS_LANG) === 'en' ? 'en' : 'id';
    let voiceAccent = localStorage.getItem(LS_ACCENT) === 'en-GB' ? 'en-GB' : 'en-US';

    let isPlayingNow = false;
    let waitingGesture = false;

    // Online Spotify-style preview playback state
    let onlineAudio = null;
    let activeOnlineTrack = null; // { trackId, trackName, artistName, artworkUrl60, previewUrl }
    let onlineResults = [];
    let activeGenreFilter = 'Semua';
    let drawerOpen = false;
    let searchStatusText = '';

    function ensureAudio() {
        if (!ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            ctx = new AudioCtx();

            filterNode = ctx.createBiquadFilter();
            filterNode.type = 'lowpass';
            filterNode.frequency.value = TRACKS[trackKey].cutoff;

            masterGain = ctx.createGain();
            masterGain.gain.value = 0.0001;

            sfxGain = ctx.createGain();
            sfxGain.gain.value = 0.7;

            filterNode.connect(masterGain);
            masterGain.connect(ctx.destination);
            sfxGain.connect(ctx.destination);

            // Short crisp noise buffer for mechanical click transient
            const len = Math.floor(ctx.sampleRate * 0.02);
            noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
            const ch = noiseBuffer.getChannelData(0);
            for (let i = 0; i < len; i++) {
                ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
            }
        }
        return true;
    }

    function playTone(freq, startTime, duration, vol, type, bypassMusicFilter) {
        if (!ctx || (!filterNode && !sfxGain)) return;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(freq, startTime);

        env.gain.setValueAtTime(0.0001, startTime);
        env.gain.linearRampToValueAtTime(vol, startTime + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

        osc.connect(env);
        env.connect(bypassMusicFilter ? sfxGain : filterNode);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.04);
    }

    function tickSequencer() {
        if (!ctx || !isPlayingNow || activeOnlineTrack || ctx.state !== 'running') return;
        const track = TRACKS[trackKey] || TRACKS.cozy;
        const beatSec = 60 / track.bpm;
        const eighth = beatSec / 2;
        const now = ctx.currentTime + 0.02;

        if (stepIndex % 4 === 0) {
            const chordIdx = Math.floor(stepIndex / 4) % track.chords.length;
            const chord = track.chords[chordIdx];
            chord.forEach((f, idx) => {
                playTone(f, now + idx * 0.025, beatSec * 1.9, 0.085, 'sine', false);
            });
            playTone(chord[0] / 2, now, beatSec * 1.8, 0.11, 'triangle', false);
        }

        if (stepIndex % 2 === 0 || stepIndex % 8 === 5) {
            const melIdx = stepIndex % track.melody.length;
            const melFreq = track.melody[melIdx];
            playTone(melFreq, now, eighth * 1.6, 0.105, track.wave, false);
        }

        stepIndex = (stepIndex + 1) % 32;
        stepTimer = setTimeout(tickSequencer, eighth * 1000);
    }

    function stopOnlineAudio() {
        if (onlineAudio) {
            onlineAudio.pause();
            onlineAudio.currentTime = 0;
        }
    }

    async function startMusic() {
        if (activeOnlineTrack) {
            return playOnlineTrack(activeOnlineTrack);
        }
        if (!ensureAudio()) return false;
        try {
            if (ctx.state === 'suspended') {
                await ctx.resume();
            }
        } catch (e) {}

        if (ctx.state !== 'running') {
            waitingGesture = true;
            updateWidgetUI();
            return false;
        }

        stopOnlineAudio();
        waitingGesture = false;
        filterNode.frequency.setValueAtTime(TRACKS[trackKey].cutoff, ctx.currentTime);
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(Math.max(0.02, volume), ctx.currentTime + 0.45);

        if (!isPlayingNow) {
            isPlayingNow = true;
            tickSequencer();
        }
        updateWidgetUI();
        return true;
    }

    function stopMusic() {
        isPlayingNow = false;
        waitingGesture = false;
        clearTimeout(stepTimer);
        stopOnlineAudio();
        if (ctx && masterGain) {
            masterGain.gain.cancelScheduledValues(ctx.currentTime);
            masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
        }
        updateWidgetUI();
    }

    function toggleMusic() {
        musicOn = !musicOn;
        localStorage.setItem(LS_ON, musicOn ? 'true' : 'false');
        if (musicOn) {
            startMusic();
        } else {
            stopMusic();
        }
    }

    function selectBuiltinTrack(key) {
        if (!TRACKS[key]) return;
        activeOnlineTrack = null;
        stopOnlineAudio();
        trackKey = key;
        localStorage.setItem(LS_TRACK, key);
        musicOn = true;
        localStorage.setItem(LS_ON, 'true');

        if (filterNode && ctx) {
            filterNode.frequency.setValueAtTime(TRACKS[trackKey].cutoff, ctx.currentTime);
        }
        startMusic();
        renderDrawerList();
    }

    async function playOnlineTrack(trackObj) {
        if (!trackObj || !trackObj.previewUrl) return false;
        activeOnlineTrack = trackObj;
        musicOn = true;
        localStorage.setItem(LS_ON, 'true');

        // Mute synth loop smoothly
        clearTimeout(stepTimer);
        if (ctx && masterGain) {
            masterGain.gain.cancelScheduledValues(ctx.currentTime);
            masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
        }

        if (!onlineAudio) {
            onlineAudio = new Audio();
            onlineAudio.loop = true;
            onlineAudio.addEventListener('timeupdate', updatePreviewProgress);
            onlineAudio.addEventListener('ended', () => {
                isPlayingNow = false;
                updateWidgetUI();
            });
        }

        if (onlineAudio.src !== trackObj.previewUrl) {
            onlineAudio.src = trackObj.previewUrl;
        }
        onlineAudio.volume = Math.min(1, Math.max(0.05, volume * 1.4));

        try {
            await onlineAudio.play();
            isPlayingNow = true;
            waitingGesture = false;
        } catch (e) {
            isPlayingNow = false;
            waitingGesture = true;
        }
        updateWidgetUI();
        renderDrawerList();
        return isPlayingNow;
    }

    function stepBuiltinTrack(delta) {
        if (activeOnlineTrack && onlineResults.length > 0) {
            const cur = onlineResults.findIndex(r => String(r.trackId) === String(activeOnlineTrack.trackId));
            if (cur !== -1) {
                const nextIdx = (cur + delta + onlineResults.length) % onlineResults.length;
                playOnlineTrack(onlineResults[nextIdx]);
                return;
            }
        }
        const idx = TRACK_KEYS.indexOf(trackKey);
        const nextKey = TRACK_KEYS[(idx + delta + TRACK_KEYS.length) % TRACK_KEYS.length];
        selectBuiltinTrack(nextKey);
    }

    /* ==================== 3. CLICK & UI SOUND EFFECTS ==================== */
    let lastClickAt = 0;

    function playClickSound(variant) {
        if (!sfxOn) return;
        const nowMs = performance.now();
        if (nowMs - lastClickAt < 28) return;
        lastClickAt = nowMs;

        if (!ensureAudio()) return;
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        if (ctx.state !== 'running') return;

        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();

        let fStart = 900;
        let fEnd = 340;
        let dur = 0.032;
        let gainPeak = 0.12;

        if (variant === 'toggle') {
            fStart = 1120;
            fEnd = 560;
            dur = 0.036;
            gainPeak = 0.11;
        } else if (variant === 'soft') {
            fStart = 640;
            fEnd = 250;
            dur = 0.038;
            gainPeak = 0.10;
        }

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(fStart, t);
        osc.frequency.exponentialRampToValueAtTime(fEnd, t + dur);

        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(gainPeak, t + 0.003);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        osc.connect(env);
        env.connect(sfxGain);
        osc.start(t);
        osc.stop(t + dur + 0.01);

        // Micro tactile snap layer
        if (noiseBuffer) {
            const src = ctx.createBufferSource();
            src.buffer = noiseBuffer;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = variant === 'soft' ? 1800 : 2600;
            const nEnv = ctx.createGain();
            nEnv.gain.setValueAtTime(0.055, t);
            nEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
            src.connect(bp);
            bp.connect(nEnv);
            nEnv.connect(sfxGain);
            src.start(t);
        }
    }

    window.vocabifySFX = {
        playClick: (variant) => playClickSound(variant || 'button'),
        playToggle: () => playClickSound('toggle'),
        playCorrect() {
            if (!sfxOn || !ensureAudio()) return;
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});
            if (ctx.state !== 'running') return;
            const t = ctx.currentTime;
            playTone(523.25, t, 0.16, 0.16, 'triangle', true);
            playTone(659.25, t + 0.08, 0.18, 0.16, 'triangle', true);
            playTone(783.99, t + 0.16, 0.28, 0.18, 'sine', true);
        },
        playWrong() {
            if (!sfxOn || !ensureAudio()) return;
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});
            if (ctx.state !== 'running') return;
            const t = ctx.currentTime;
            playTone(260, t, 0.18, 0.13, 'triangle', true);
            playTone(210, t + 0.11, 0.24, 0.13, 'triangle', true);
        },
        playFlip() {
            if (!sfxOn || !ensureAudio()) return;
            if (ctx.state === 'suspended') ctx.resume().catch(() => {});
            if (ctx.state !== 'running') return;
            const t = ctx.currentTime;
            playTone(440, t, 0.09, 0.09, 'sine', true);
            playTone(587.33, t + 0.04, 0.11, 0.09, 'sine', true);
        }
    };

    function bindGlobalClickSFX() {
        const interactiveSelector = [
            'button', 'a', '.select-card', '.kamus-word-card', '.vocab-item-btn',
            '.quiz-option-btn', '.pg-option-btn', '.module-card', '.sidebar-link',
            '.flashcard-card', '.kamus-level-btn', '.kamus-theme-btn', '.kamus-pill-btn',
            '.kamus-mini-btn', '.vfx-track-row', '.vfx-lang-option', '.vfx-genre-chip',
            'input[type="checkbox"]', 'input[type="radio"]'
        ].join(',');

        document.addEventListener('pointerdown', (e) => {
            const target = e.target && e.target.closest ? e.target.closest(interactiveSelector) : null;
            if (!target || target.disabled) return;

            if (target.matches('input[type="checkbox"], input[type="radio"], .vfx-genre-chip, .kamus-level-btn, .vfx-lang-option, .kamus-mini-btn')) {
                playClickSound('toggle');
            } else if (target.matches('.select-card, .kamus-word-card, .module-card, .sidebar-link, .flashcard-card, a.funky-pill')) {
                playClickSound('soft');
            } else {
                playClickSound('button');
            }
        }, true);
    }

    /* ==================== 4. CONFETTI ==================== */
    window.vocabifyConfetti = function (count = 34) {
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const colors = ['#ef8db3', '#c7e778', '#fceea8', '#b3e5fc', '#d3b5e5'];
        const wrap = document.createElement('div');
        wrap.className = 'vfx-confetti-layer';
        document.body.appendChild(wrap);

        for (let i = 0; i < count; i++) {
            const p = document.createElement('span');
            p.className = 'vfx-confetti-piece';
            const left = 15 + Math.random() * 70;
            const delay = Math.random() * 0.25;
            const dur = 1.2 + Math.random() * 0.9;
            const rot = (Math.random() - 0.5) * 540;
            const dx = (Math.random() - 0.5) * 260;

            p.style.left = left + 'vw';
            p.style.background = colors[i % colors.length];
            p.style.setProperty('--dx', dx + 'px');
            p.style.setProperty('--rot', rot + 'deg');
            p.style.animationDuration = dur + 's';
            p.style.animationDelay = delay + 's';
            wrap.appendChild(p);
        }

        setTimeout(() => wrap.remove(), 2500);
    };

    /* ==================== 5. SPOTIFY-STYLE MUSIC DOCK & SEARCH ==================== */
    let dockEl = null;
    let widgetEl = null;
    let drawerEl = null;
    let searchTimer = null;
    let currentSearchQuery = '';

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function tMsg(idStr, enStr) {
        return uiLang === 'en' ? enStr : idStr;
    }

    function updatePreviewProgress() {
        if (!drawerEl || !onlineAudio || !activeOnlineTrack) return;
        const bar = drawerEl.querySelector('#vfxPreviewBar');
        const txt = drawerEl.querySelector('#vfxPreviewTime');
        if (!bar || !txt) return;
        const cur = Math.floor(onlineAudio.currentTime || 0);
        const dur = Math.floor(onlineAudio.duration || 30);
        txt.textContent = `0:${String(cur).padStart(2, '0')} / 0:${String(dur).padStart(2, '0')}`;
    }

    function updateWidgetUI() {
        if (!widgetEl) return;
        const toggleBtn = widgetEl.querySelector('.vfx-music-toggle');
        const eq = widgetEl.querySelector('.vfx-eq');
        const trackBtn = widgetEl.querySelector('.vfx-track-btn');
        const statusEl = widgetEl.querySelector('.vfx-music-status');
        const sfxBtn = widgetEl.querySelector('.vfx-sfx-toggle');
        const searchBtn = widgetEl.querySelector('.vfx-mini-icon-btn--search');

        const active = musicOn && isPlayingNow;
        widgetEl.classList.toggle('is-playing', active);
        eq.classList.toggle('paused', !active);
        toggleBtn.textContent = active ? '⏸' : '▶';
        toggleBtn.title = active ? tMsg('Jeda musik', 'Pause music') : tMsg('Putar musik', 'Play music');

        if (activeOnlineTrack) {
            trackBtn.textContent = activeOnlineTrack.trackName;
            statusEl.textContent = active
                ? `${activeOnlineTrack.artistName} • Preview`
                : tMsg('Dijeda (Preview)', 'Paused (Preview)');
        } else {
            const tr = TRACKS[trackKey] || TRACKS.cozy;
            trackBtn.textContent = `${tr.icon} ${tr.name}`;
            if (!musicOn) {
                statusEl.textContent = tMsg('Musik: OFF', 'Music: OFF');
            } else if (waitingGesture && !isPlayingNow) {
                statusEl.textContent = tMsg('Klik layar / ▶', 'Click screen / ▶');
            } else {
                statusEl.textContent = `${tr.artist} • Loop`;
            }
        }

        if (sfxBtn) {
            sfxBtn.classList.toggle('is-active', sfxOn);
            sfxBtn.textContent = sfxOn ? '🔊' : '🔇';
            sfxBtn.title = sfxOn ? tMsg('Suara Klik: ON', 'Click SFX: ON') : tMsg('Suara Klik: OFF', 'Click SFX: OFF');
        }

        if (searchBtn) {
            searchBtn.classList.toggle('is-open', drawerOpen);
            const lbl = searchBtn.querySelector('span');
            if (lbl) lbl.textContent = tMsg('Lagu', 'Music');
            searchBtn.title = tMsg('Cari lagu ala Spotify', 'Search songs like Spotify');
        }

        if (drawerEl) {
            const pBar = drawerEl.querySelector('#vfxPreviewBar');
            const pName = drawerEl.querySelector('#vfxPreviewName');
            const pSpotify = drawerEl.querySelector('#vfxPreviewSpotify');
            const allChip = drawerEl.querySelector('[data-genre="Semua"]');
            if (allChip) allChip.textContent = tMsg('Semua', 'All');
            if (pBar) {
                if (activeOnlineTrack) {
                    pBar.classList.add('visible');
                    pName.textContent = `🎵 ${activeOnlineTrack.trackName}`;
                    pSpotify.href = 'https://open.spotify.com/search/' + encodeURIComponent(`${activeOnlineTrack.trackName} ${activeOnlineTrack.artistName}`);
                } else {
                    pBar.classList.remove('visible');
                }
            }
        }
    }

    function renderDrawerList() {
        if (!drawerEl) return;
        const listEl = drawerEl.querySelector('#vfxSpotifyList');
        if (!listEl) return;

        const q = currentSearchQuery.trim().toLowerCase();
        const qNorm = q.replace(/[-\s]+/g, '');
        const builtinMatches = TRACK_KEYS.map(k => TRACKS[k]).filter(tr => {
            if (activeGenreFilter !== 'Semua' && activeGenreFilter !== 'Hits' && tr.genre !== activeGenreFilter) {
                return false;
            }
            if (!q) return true;
            const hay = `${tr.name} ${tr.artist} ${tr.genre}`.toLowerCase();
            return hay.includes(q) || hay.replace(/[-\s]+/g, '').includes(qNorm);
        });

        let html = '';

        if (onlineResults.length > 0 && (q.length >= 2 || activeGenreFilter === 'Hits')) {
            html += `<div class="vfx-list-section-label">${uiLang === 'en' ? 'Online Search Results (30s Preview)' : 'Hasil Pencarian Lagu (Preview 30s)'}</div>`;
            html += onlineResults.map(item => {
                const isAct = activeOnlineTrack && String(activeOnlineTrack.trackId) === String(item.trackId);
                return `
                    <button type="button" class="vfx-track-row${isAct ? ' active' : ''}" data-online-id="${escapeHtml(item.trackId)}">
                        <div class="vfx-track-art">
                            ${item.artworkUrl60 ? `<img src="${escapeHtml(item.artworkUrl60)}" alt="">` : '🎵'}
                        </div>
                        <div class="vfx-track-meta">
                            <div class="vfx-track-title">${escapeHtml(item.trackName)}</div>
                            <div class="vfx-track-sub">${escapeHtml(item.artistName)}</div>
                        </div>
                        <span class="vfx-track-badge vfx-track-badge--live">${isAct && isPlayingNow ? '▶ ON' : 'Preview'}</span>
                    </button>
                `;
            }).join('');
        } else if (searchStatusText) {
            html += `<div style="font-size:12px; color:var(--muted); padding:4px 6px;">${escapeHtml(searchStatusText)}</div>`;
        }

        html += `<div class="vfx-list-section-label">${uiLang === 'en' ? 'Built-in Non-Stop Study Tracks' : 'Koleksi Musik Belajar Bawaan (Non-Stop)'}</div>`;
        if (builtinMatches.length === 0) {
            html += `<div style="font-size:12px; color:var(--muted); padding:6px;">${uiLang === 'en' ? 'No matching built-in tracks.' : 'Tidak ada musik bawaan yang cocok.'}</div>`;
        } else {
            html += builtinMatches.map(tr => {
                const isAct = !activeOnlineTrack && trackKey === tr.id;
                return `
                    <button type="button" class="vfx-track-row${isAct ? ' active' : ''}" data-builtin-id="${tr.id}">
                        <div class="vfx-track-art">${tr.icon}</div>
                        <div class="vfx-track-meta">
                            <div class="vfx-track-title">${escapeHtml(tr.name)}</div>
                            <div class="vfx-track-sub">${escapeHtml(tr.artist)} &bull; ${tr.genre}</div>
                        </div>
                        <span class="vfx-track-badge">${isAct && isPlayingNow ? '▶ Playing' : tr.bpm + ' BPM'}</span>
                    </button>
                `;
            }).join('');
        }

        listEl.innerHTML = html;

        listEl.querySelectorAll('[data-builtin-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectBuiltinTrack(btn.getAttribute('data-builtin-id'));
            });
        });

        listEl.querySelectorAll('[data-online-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const tid = btn.getAttribute('data-online-id');
                const found = onlineResults.find(r => String(r.trackId) === String(tid));
                if (found) playOnlineTrack(found);
            });
        });
    }

    async function runOnlineMusicSearch(query) {
        const clean = String(query || '').trim();
        if (clean.length < 2) {
            onlineResults = [];
            searchStatusText = '';
            renderDrawerList();
            return;
        }
        searchStatusText = uiLang === 'en' ? `Searching "${clean}"...` : `Mencari "${clean}"...`;
        renderDrawerList();

        try {
            const resp = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&entity=song&limit=8`);
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            const data = await resp.json();
            const list = Array.isArray(data.results) ? data.results.filter(r => r.previewUrl) : [];
            onlineResults = list;
            searchStatusText = list.length === 0
                ? (uiLang === 'en' ? `No online preview found for "${clean}".` : `Preview lagu untuk "${clean}" tidak ditemukan.`)
                : '';
        } catch (err) {
            onlineResults = [];
            searchStatusText = uiLang === 'en'
                ? 'Offline mode: showing built-in study tracks.'
                : 'Mode offline / koneksi terbatas: menampilkan musik belajar bawaan.';
        }
        renderDrawerList();
    }

    function buildMusicWidget() {
        dockEl = document.createElement('div');
        dockEl.className = 'vfx-music-dock';

        drawerEl = document.createElement('div');
        drawerEl.className = 'vfx-spotify-drawer';
        drawerEl.innerHTML = `
            <div class="vfx-spotify-head">
                <div class="vfx-spotify-brand">
                    <span class="vfx-spotify-dot"></span>
                    <span>Vocabify Music Studio</span>
                </div>
                <button type="button" class="vfx-spotify-close" id="vfxCloseDrawer" aria-label="Tutup">✕</button>
            </div>
            <div class="vfx-spotify-search-wrap">
                <label class="vfx-spotify-search">
                    <span>🔍</span>
                    <input type="search" id="vfxMusicSearch" placeholder="Cari lagu, artis, mood (lofi, tulus, piano)...">
                </label>
                <div class="vfx-spotify-chips" id="vfxGenreChips">
                    <button type="button" class="vfx-genre-chip active" data-genre="Semua">Semua</button>
                    <button type="button" class="vfx-genre-chip" data-genre="Lo-Fi">Lo-Fi</button>
                    <button type="button" class="vfx-genre-chip" data-genre="Piano">Piano</button>
                    <button type="button" class="vfx-genre-chip" data-genre="Jazz">Jazz</button>
                    <button type="button" class="vfx-genre-chip" data-genre="Focus">Focus</button>
                    <button type="button" class="vfx-genre-chip" data-genre="Hits">Top Chill</button>
                </div>
            </div>
            <div class="vfx-spotify-list" id="vfxSpotifyList"></div>
            <div class="vfx-preview-bar" id="vfxPreviewBar">
                <span id="vfxPreviewName" style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:170px;"></span>
                <span id="vfxPreviewTime" style="font-size:11px; color:var(--muted);">0:00 / 0:30</span>
                <a id="vfxPreviewSpotify" href="https://open.spotify.com" target="_blank" rel="noopener" style="background:#1db954; color:#111; padding:3px 9px; border-radius:999px; border:1.5px solid #111; font-size:11px;">↗ Spotify</a>
            </div>
        `;

        widgetEl = document.createElement('div');
        widgetEl.className = 'vfx-music-widget';
        widgetEl.innerHTML = `
            <button type="button" class="vfx-music-toggle" aria-label="Putar atau jeda musik">▶</button>
            <button type="button" class="vfx-mini-icon-btn vfx-prev-btn" title="Lagu sebelumnya">⏮</button>
            <div class="vfx-eq paused" aria-hidden="true">
                <span></span><span></span><span></span><span></span>
            </div>
            <div class="vfx-music-info">
                <button type="button" class="vfx-track-btn" title="Buka daftar & pencarian lagu">${TRACKS[trackKey].name}</button>
                <div class="vfx-music-status">Musik belajar</div>
            </div>
            <button type="button" class="vfx-mini-icon-btn vfx-next-btn" title="Lagu berikutnya">⏭</button>
            <input type="range" class="vfx-vol-slider" min="0.05" max="0.6" step="0.05" value="${volume}" title="Volume musik" aria-label="Volume musik">
            <button type="button" class="vfx-mini-icon-btn vfx-sfx-toggle" title="Suara klik tombol">🔊</button>
            <button type="button" class="vfx-mini-icon-btn vfx-mini-icon-btn--search" title="Cari lagu ala Spotify">🔍 <span>Lagu</span></button>
        `;

        dockEl.appendChild(drawerEl);
        dockEl.appendChild(widgetEl);
        document.body.appendChild(dockEl);

        widgetEl.querySelector('.vfx-music-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            if (musicOn && waitingGesture && !isPlayingNow) {
                startMusic();
            } else {
                toggleMusic();
            }
        });

        widgetEl.querySelector('.vfx-prev-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            stepBuiltinTrack(-1);
        });

        widgetEl.querySelector('.vfx-next-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            stepBuiltinTrack(1);
        });

        const toggleDrawer = (force) => {
            drawerOpen = typeof force === 'boolean' ? force : !drawerOpen;
            drawerEl.classList.toggle('open', drawerOpen);
            updateWidgetUI();
            if (drawerOpen) {
                renderDrawerList();
                setTimeout(() => {
                    const inp = drawerEl.querySelector('#vfxMusicSearch');
                    if (inp) inp.focus();
                }, 40);
            }
        };

        widgetEl.querySelector('.vfx-track-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDrawer();
        });

        widgetEl.querySelector('.vfx-mini-icon-btn--search').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDrawer();
        });

        drawerEl.querySelector('#vfxCloseDrawer').addEventListener('click', () => toggleDrawer(false));

        widgetEl.querySelector('.vfx-sfx-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            sfxOn = !sfxOn;
            localStorage.setItem(LS_SFX, sfxOn ? 'true' : 'false');
            updateWidgetUI();
            updateLangPopoverUI();
            if (sfxOn) playClickSound('toggle');
        });

        widgetEl.querySelector('.vfx-vol-slider').addEventListener('input', (e) => {
            volume = parseFloat(e.target.value);
            localStorage.setItem(LS_VOL, String(volume));
            if (masterGain && ctx && isPlayingNow && !activeOnlineTrack) {
                masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
            }
            if (onlineAudio) {
                onlineAudio.volume = Math.min(1, Math.max(0.05, volume * 1.4));
            }
        });

        const searchInput = drawerEl.querySelector('#vfxMusicSearch');
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            clearTimeout(searchTimer);
            renderDrawerList();
            searchTimer = setTimeout(() => {
                runOnlineMusicSearch(currentSearchQuery);
            }, 380);
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                clearTimeout(searchTimer);
                runOnlineMusicSearch(currentSearchQuery);
            }
        });

        drawerEl.querySelectorAll('.vfx-genre-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                drawerEl.querySelectorAll('.vfx-genre-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeGenreFilter = chip.getAttribute('data-genre');
                if (activeGenreFilter === 'Hits') {
                    currentSearchQuery = 'lofi chill';
                    searchInput.value = currentSearchQuery;
                    runOnlineMusicSearch(currentSearchQuery);
                } else {
                    renderDrawerList();
                }
            });
        });

        renderDrawerList();
        updateWidgetUI();
    }

    /* ==================== 6. LANGUAGE & VOICE SETTINGS (FULL SITE ID / EN + US / UK) ==================== */
    const CATEGORY_EN_MAP = {
        'Kehidupan sehari-hari': 'Everyday Life',
        'Makanan & minuman': 'Food & Drinks',
        'Sekolah & belajar': 'School & Study',
        'Perjalanan': 'Travel & Trips'
    };

    const DICT_ID_TO_EN = {
        // Brand & Global Header / Sidebar / Auth
        "LET'S GET WORDY!": "LET'S GET WORDY!",
        'Beranda': 'Home',
        'Beranda ⚡': 'Home ⚡',
        'Belajar Vocab': 'Study Vocab',
        'Vocabulary': 'Vocabulary',
        'Flashcard': 'Flashcard',
        'Flashcards': 'Flashcards',
        'Quiz': 'Quiz',
        'Kata rumpang': 'Fill in the Blank',
        'Kata Rumpang': 'Fill in the Blank',
        'Hasil belajar': 'Learning Results',
        'Hasil Belajar': 'Learning Results',
        'Bantuan': 'Help',
        'Logout Account': 'Log out',
        'Log out': 'Log out',
        'Login / Daftar': 'Login / Sign up',
        'Login untuk Simpan Progres': 'Login to Save Progress',
        '☰ Menu': '☰ Menu',
        'Mode Tamu': 'Guest Mode',
        'Tamu': 'Guest',
        'Daftar': 'Sign up',
        'Masuk': 'Log in',
        'Sign in': 'Sign up',
        'Log in': 'Log in',
        'Dashboard (': 'Dashboard (',

        // Categories & Difficulty Levels (DB seed + Setup + Kamus + Hasil)
        'Kehidupan sehari-hari': 'Everyday Life',
        'Aktivitas, benda, dan kebiasaan': 'Activities, objects, and habits',
        'Makanan & minuman': 'Food & Drinks',
        'Rasa, bahan, dan menu': 'Flavors, ingredients, and menus',
        'Sekolah & belajar': 'School & Study',
        'Kelas, alat tulis, dan pelajaran': 'Classes, stationery, and lessons',
        'Perjalanan': 'Travel & Trips',
        'Tempat, transportasi, dan arah': 'Places, transport, and directions',
        'Mudah': 'Easy',
        'Sedang': 'Medium',
        'Sulit': 'Hard',
        'Kosakata dasar': 'Basic vocabulary',
        'Kosakata sehari-hari': 'Everyday vocabulary',
        'Kosakata lanjutan': 'Advanced vocabulary',

        // Landing Page (index.php)
        'Vocabify — Your Words, Your World.': 'Vocabify — Your Words, Your World.',
        'Perluas kosakata bahasa Inggrismu dengan cara yang lebih seru dan interaktif. Pelajari kata-kata baru, temukan maknanya, dan asah kemampuanmu melalui flashcard, kuis, serta latihan melengkapi kalimat.':
            'Expand your English vocabulary in a more fun and interactive way. Learn new words, discover their nuances, and sharpen your skills through flashcards, quizzes, and fill-in-the-blank practice.',
        '🎯 3.000+ Slang & Idiom Kekinian': '🎯 3,000+ Modern Slang & Idioms',
        '⚡ Flashcard Interaktif': '⚡ Interactive Flashcards',
        '🎧 Latihan Kalimat': '🎧 Sentence Practice',
        'MULAI BELAJAR!!': 'START LEARNING!!',
        '📂 MODUL BELAJAR PANTONE PASTEL': '📂 PANTONE PASTEL LEARNING MODULES',
        '4 Cara Seru Taklukkan Kosakata Tiap Hari': '4 Fun Ways to Master Vocabulary Every Day',
        'Pilih ritme belajar yang cocok dengan kepribadianmu. Ganti mode kapan saja biar otak tetap segar dan penasaran!':
            'Pick a learning pace that fits your style. Switch modes anytime to keep your mind fresh and curious!',
        '✨ Semua Modul Terbuka Bebas': '✨ All Modules Open Access',
        'MODUL 01': 'MODULE 01',
        'MODUL 02': 'MODULE 02',
        'MODUL 03': 'MODULE 03',
        'MODUL 04': 'MODULE 04',
        'FAVORIT ⭐': 'FAVORITE ⭐',
        'Kamus Tematik': 'Thematic Dictionary',
        'Kumpulan kata praktis untuk ngobrol santai, meeting kantor, traveling, sampai slang medsos dengan audio native.':
            'Practical words for casual chats, office meetings, traveling, and social slang with native audio.',
        '1.200+ Kata Riil': '1,200+ Real Words',
        'Flashcard Cerdas': 'Smart Flashcards',
        'Algoritma otomatis memunculkan kembali kata-kata yang hampir terlupa tepat sebelum hilang dari ingatanmu.':
            'Smart recall brings back words right before they fade from your memory.',
        'Sistem Leitner 3x Cepat': '3x Faster Leitner System',
        'Kuis Kilat 60 Detik': '60-Second Quick Quiz',
        'Tantangan micro-quiz pilihan ganda seru untuk menguji ketangkasan ingatan pas nunggu antrean atau istirahat.':
            'Fun multiple-choice micro-quiz challenges to test your memory speed anytime.',
        '+50 XP Per Game': '+50 XP Per Game',
        'Tebak Kata Rumpang': 'Fill in the Blank',
        'Latih ejaan dan pembentukan kata lewat teka-teki kotak huruf interaktif gaya scrabble retro yang asik.':
            'Practice spelling and word building with fun interactive sentence blanks.',
        'Latihan Spelling TOEFL': 'TOEFL Spelling Practice',
        '✨ SIMPLE WORKFLOW': '✨ SIMPLE WORKFLOW',
        'Hanya Butuh 3 Langkah Cepat': 'Just 3 Quick Steps',
        'Gak perlu formulir berbelit-belit. Buka browser dan langsung serap kosakata baru hari ini.':
            'No complicated forms needed. Open your browser and start absorbing new vocabulary today.',
        'Pilih Mode Belajarmu': 'Choose Your Learning Mode',
        'Tentukan metode favorit hari ini: Flashcard visual santai, Kamus tematik, atau Tebak kata rumpang.':
            'Pick today’s favorite method: visual flashcards, thematic dictionary, or fill-in-the-blank practice.',
        'Langkah Awal': 'First Step',
        'Tentukan Tingkat Level': 'Set Your Difficulty Level',
        'Sesuaikan dengan targetmu:': 'Match it to your goal:',
        'Mudah (A1-A2)': 'Easy (A1-A2)',
        'Sedang (B1-B2)': 'Medium (B1-B2)',
        ', atau': ', or',
        'Sulit (C1)': 'Hard (C1)',
        'biar latihan terasa adil.': 'so every session feels just right.',
        'Personalisasi Mandiri': 'Custom Pacing',
        'Kumpulkan Skor & Streak': 'Collect Scores & Streaks',
        'Cukup selesaikan 5-10 kata per hari. Kumpulkan XP, panen badge stiker, dan jadilah yang teratas di leaderboard!':
            'Finish just 5–10 words a day. Collect XP, earn sticker badges, and climb to the top!',
        'Reward & Progress 🏆': 'Reward & Progress 🏆',
        'INTERACTIVE GUEST PLAYGROUND • COBA 1 SOAL SEKARANG': 'INTERACTIVE GUEST PLAYGROUND • TRY 1 QUESTION NOW',
        'TEKA-TEKI SINGKAT:': 'QUICK PUZZLE:',
        'Apa arti dari kata': 'What does the word',
        'Pilih salah satu kartu jawaban di bawah untuk melihat respons instan dan reward XP:':
            'Choose one of the answer cards below to see instant feedback and XP rewards:',
        'A. Cepat putus asa saat menghadapi kendala': 'A. Giving up quickly when facing obstacles',
        'B. Tangguh & mampu bangkit kembali setelah situasi sulit': 'B. Resilient & able to bounce back after tough situations',
        'C. Sangat tertutup dan enggan berkomunikasi': 'C. Very closed off and reluctant to communicate',
        'HASIL DEMO LANGSUNG': 'LIVE DEMO RESULT',
        'XP Diperoleh Pengunjung:': 'Guest XP Earned:',
        'Level 1 Rookie': 'Level 1 Rookie',
        'Siap Mulai Kuis!': 'Ready for Quiz!',
        'Semangat Mencoba!': 'Keep Trying!',
        '✨ Tepat sekali! Resilient berarti tangguh & mampu bangkit kembali.': '✨ Spot on! "Resilient" means tough & able to bounce back.',
        'Ups, kurang tepat! Coba pilih jawaban lainnya ya.': 'Oops, not quite! Try picking another option.',
        'Setelah mendaftar, semua hasil kuis dan nilai yang kamu kerjakan akan disimpan otomatis ke profilmu!':
            'After signing up, all your quiz scores and progress are automatically saved to your profile!',
        'Simpan XP & Daftar Akun 🚀': 'Save XP & Sign Up 🚀',
        '🍋 100% GRATIS UNTUK MEMULAI': '🍋 100% FREE TO START',
        'Siap Naik Level Bahasa': 'Ready to Level Up Your',
        'Inggrismu Hari Ini?': 'English Skills Today?',
        'Gabung bersama ribuan pembelajar aktif lainnya. Kuasai kosakata baru tanpa pusing, simpan progres kuismu setiap hari!':
            'Join thousands of active learners. Master new vocabulary stress-free and save your quiz progress daily!',
        'Buat Akun Siswa Gratis ✨': 'Create Free Account ✨',
        'Masuk dengan Akun': 'Log in with Account',
        'Pantone Pastel Edition 🎨': 'Pantone Pastel Edition 🎨',
        'Platform belajar kosakata Bahasa Inggris bergaya buku catatan interaktif, bernuansa warna pastel Pantone yang manis dan seru setiap hari!':
            'An interactive notebook-style English vocabulary learning platform in sweet Pantone pastel colors!',
        'Flashcard Harian': 'Daily Flashcards',
        'Kuis Kilat': 'Quick Quiz',
        'Pantone Pastel Neo-Learning 🌸': 'Pantone Pastel Neo-Learning 🌸',

        // Login & Register
        'Hai, siap belajar lagi?': 'Hi, ready to learn again?',
        'Setiap kata baru membawa pengetahuan baru. Masuk untuk menyimpan progres kuis dan lanjutkan petualangan kosakatamu bersama Vocabify!':
            'Every new word brings new knowledge. Sign in to save your quiz progress and continue your vocabulary adventure with Vocabify!',
        'Welcome Back!': 'Welcome Back!',
        'Login untuk melanjutkan belajar & menyimpan progres kuis bersama Vocabify.':
            'Sign in to continue learning & saving your quiz progress with Vocabify.',
        'Username atau Email': 'Username or Email',
        'Password': 'Password',
        'Remember Me': 'Remember Me',
        'Lupa password?': 'Forgot password?',
        'Login': 'Log in',
        'Belum punya akun?': "Don't have an account?",
        'Daftar di sini.': 'Register here.',
        'Demo akun:': 'Demo account:',
        'atau': 'or',
        '/ password:': '/ password:',
        'lanjutkan sebagai tamu': 'continue as guest',
        '(progres kuis tidak tersimpan).': '(quiz progress will not be saved).',
        'Yuk, belajar vocab!': "Let's learn vocab!",
        'Setiap kata baru membawa pengetahuan baru. Daftar dan mulai petualangan kosakatamu bersama Vocabify!':
            'Every new word brings new knowledge. Register and start your vocabulary journey with Vocabify!',
        'Mulai petualanganmu!': 'Start your adventure!',
        'Satu akun untuk menyimpan progres ribuan kata baru.': 'One account to track progress across thousands of new words.',
        'Username': 'Username',
        'Email': 'Email',
        'Gunakan kombinasi huruf dan angka.': 'Use a combination of letters and numbers.',
        'Daftar akun': 'Create account',
        'Sudah punya akun?': 'Already have an account?',
        'Login di sini': 'Log in here',
        'Belajar sedikit, bertumbuh setiap hari.': 'Learn a little, grow every day.',

        // Beranda
        'LEARNING SPACE / BERANDA': 'LEARNING SPACE / HOME',
        'Pilih petualangan katamu :3': 'Choose your word adventure :3',
        'Empat cara seru untuk menambah kosakata bahasa Inggrismu.': 'Four fun ways to grow your English vocabulary.',
        'Pilih cara belajarmu. Kata-kata baru sudah menunggu!': 'Pick your study mode. New words are waiting!',
        'Mau belajar dengan cara apa?': 'How would you like to learn today?',
        '01 Pilih fitur → 02 Atur kategori & kesulitan → 03 Mulai belajar':
            '01 Choose feature → 02 Set category & difficulty → 03 Start learning',

        // Setup
        'LEARNING SPACE / PENGATURAN SESI': 'LEARNING SPACE / SESSION SETUP',
        'Siapkan sesi belajarmu': 'Prepare your study session',
        'Pilih kategori dan tingkat kesulitan sebelum mulai.': 'Select a category and difficulty level before starting.',
        'Ganti fitur': 'Switch feature',
        '01 Pilih kategori': '01 Choose category',
        '02 Tentukan tingkat kesulitan': '02 Set difficulty level',
        'Kembali': 'Back',
        'Mulai belajar →': 'Start learning →',
        'Mulai belajar': 'Start learning',
        'Pelajari arti kata, pelafalan, dan contoh kalimat sesuai kategori.': 'Learn word meanings, pronunciation, and example sentences by category.',
        'Latih daya ingatmu dengan kartu bolak-balik interaktif.': 'Train your recall with interactive two-sided flashcards.',
        'Uji pemahaman dengan soal pilihan ganda.': 'Test your understanding with multiple-choice questions.',
        'Lengkapi kalimat rumpang dengan mengetik kata bahasa Inggris yang tepat.': 'Complete missing blanks by typing the right English word.',

        // Vocabulary / Kamus Tematik
        'Modul 01: Kamus Tematik': 'Module 01: Thematic Dictionary',
        'Mode Hafalan: OFF': 'Memorize Mode: OFF',
        'Mode Hafalan: ON': 'Memorize Mode: ON',
        'Tersimpan': 'Saved',
        '✨ Modul 01: Kamus Tematik Widescreen': '✨ Module 01: Widescreen Thematic Dictionary',
        'Kamus Tematik Praktis :3': 'Practical Thematic Dictionary :3',
        'Kumpulan kosakata pilihan dari kehidupan sehari-hari, kuliner, sekolah, hingga perjalanan. Dilengkapi audio native US & UK, nuansa pemakaian, dan latihan kalimat.':
            'Curated vocabulary from daily life, food, school, and travel — complete with native US & UK audio, usage nuances, and sentence practice.',
        'Audio US & UK Native': 'Native US & UK Audio',
        'Nuansa & Konteks Ngobrol': 'Nuance & Chat Context',
        'Filter Tingkat Kesulitan:': 'Filter Difficulty Level:',
        '⚡ Semua Level': '⚡ All Levels',
        '🟢 Mudah (Santai)': '🟢 Easy (Casual)',
        '🟡 Sedang (Harian)': '🟡 Medium (Daily)',
        '🔴 Sulit & Advanced': '🔴 Hard & Advanced',
        '🟢 Mudah': '🟢 Easy',
        '🟡 Sedang': '🟡 Medium',
        '🔴 Sulit': '🔴 Hard',
        'Kategori Tema': 'Theme Categories',
        'Semua Tema': 'All Themes',
        'Progres Dikuasai': 'Mastered Progress',
        'Tips Belajar Vocab': 'Vocab Study Tip',
        'Aktifkan': 'Turn on',
        'Mode Hafalan': 'Memorize Mode',
        'di atas untuk memburamkan arti bahasa Indonesia, lalu klik teks buram jika ingin mengintip!':
            'above to blur Indonesian meanings, then click any blurred text to peek!',
        'Reset Filter': 'Reset Filters',
        'Tandai Hafal': 'Mark Mastered',
        'Dikuasai!': 'Mastered!',
        'Simpan': 'Save',
        'noun': 'noun',
        'kata benda': 'noun',
        'kata kerja': 'verb',
        'kata sifat': 'adjective',
        'kata keterangan': 'adverb',
        '🇺🇸 Audio US': '🇺🇸 US Audio',
        '🇬🇧 Audio UK': '🇬🇧 UK Audio',
        'ARTI & MAKNA UTAMA': 'MAIN MEANING',
        '(Klik teks buram untuk intip)': '(Click blurred text to peek)',
        'Contoh Kalimat Nyata': 'Real-World Example Sentence',
        'Dengar Kalimat': 'Listen to Sentence',
        'Sinonim & Padanan Kata': 'Synonyms & Related Words',
        'Jangan Tertukar!': 'Usage Warning!',
        'Latihan Buat Kalimatmu Sendiri': 'Write Your Own Sentence Practice',
        'Tersimpan otomatis di browser kamu': 'Auto-saved in your browser',
        'Simpan Catatan': 'Save Note',
        '← Sebelumnya': '← Previous',
        'Berikutnya →': 'Next →',
        'Kosakata Tersimpan': 'Saved Vocabulary',
        'Tutup': 'Close',
        'Berhasil!': 'Success!',
        'Kosakata tidak ditemukan.': 'No matching words found.',
        'Tampilkan Semua': 'Show All',
        '✓ Hafal': '✓ Mastered',
        'Dengar': 'Listen',
        'Belum ada kosakata yang disimpan. Klik ikon bookmark pada kartu kosakata!':
            'No saved vocabulary yet. Click the bookmark icon on any word card!',
        'Status hafal dihapus.': 'Mastered status removed.',
        'Mantap! Kosakata ditandai dikuasai.': 'Awesome! Marked as mastered.',
        'Dihapus dari daftar tersimpan.': 'Removed from saved list.',
        'Kosakata disimpan ke bookmark!': 'Word saved to bookmarks!',
        'Semua filter di-reset!': 'All filters reset!',
        'Mode Hafalan aktif! Arti kata diburamkan.': 'Memorize Mode ON! Meanings are blurred.',
        'Mode Hafalan dimatikan.': 'Memorize Mode turned off.',
        'Catatan kalimat berhasil disimpan!': 'Sentence note saved successfully!',
        'Browser tidak mendukung text-to-speech.': 'Browser does not support text-to-speech.',

        // Flashcard
        'LEARNING SPACE / FLASHCARD': 'LEARNING SPACE / FLASHCARD',
        'Sedikit demi sedikit, jadi ingat!': 'Little by little, it sticks!',
        'Baca katanya, tebak artinya, lalu balik kartunya.': 'Read the word, guess its meaning, then flip the card.',
        'Bagus! Ingat arti dan contohnya.': 'Great! Remember the meaning and example.',
        'Cocokkan tebakanmu, lalu lanjut ke kartu berikutnya.': 'Check your guess, then continue to the next card.',
        'Belum ada flashcard untuk kategori ini.': 'No flashcards available for this category yet.',
        'TEBAK ARTINYA': 'GUESS THE MEANING',
        'ARTI & CONTOH': 'MEANING & EXAMPLE',
        'Apa arti kata ini dalam bahasa Indonesia?': 'What does this word mean in Indonesian?',
        'Pikirkan jawabanmu sebelum membalik kartu.': 'Think of your answer before flipping the card.',
        'Latih ingatanmu, tidak perlu terburu-buru.': 'Train your memory, no need to rush.',
        'Klik kartu lagi untuk melihat sisi depan.': 'Click the card again to view the front side.',
        'Sebelumnya': 'Previous',
        'Balik kartu': 'Flip card',
        'Lihat sisi depan': 'Show front',
        'Berikutnya': 'Next',
        'Ulang dari awal': 'Restart deck',

        // Quiz & Kata Rumpang
        'LEARNING SPACE / QUIZ': 'LEARNING SPACE / QUIZ',
        'Waktunya menguji pemahaman!': 'Time to test your knowledge!',
        'Pilih satu jawaban yang paling tepat.': 'Choose the single best answer.',
        'Belum ada soal kuis untuk kategori ini.': 'No quiz questions available for this category yet.',
        'QUIZ / PILIHAN GANDA': 'QUIZ / MULTIPLE CHOICE',
        'Pilih salah satu jawaban di atas.': 'Select one of the options above.',
        'Soal sebelumnya': 'Previous question',
        'Periksa jawaban': 'Check answer',
        'Lihat hasil': 'View results',
        'Soal berikutnya': 'Next question',
        'Menyimpan hasil...': 'Saving results...',
        'Benar! Jawabanmu tepat.': 'Correct! Great answer.',
        'Kurang tepat!': 'Not quite right!',
        'LEARNING SPACE / KATA RUMPANG': 'LEARNING SPACE / FILL IN THE BLANK',
        'Lengkapi kata yang hilang': 'Fill in the missing word',
        'Baca petunjuk kalimat, lalu ketik kata bahasa Inggris yang tepat.': 'Read the sentence clue, then type the right English word.',
        'Belum ada soal kata rumpang untuk kategori ini.': 'No fill-in-the-blank questions for this category yet.',
        'Jawabanmu': 'Your answer',

        // Hasil Belajar
        'LEARNING SPACE / HASIL': 'LEARNING SPACE / RESULTS',
        'Yeay, sesi belajarmu selesai!': 'Yay, your study session is complete!',
        'Lihat perkembanganmu dan temukan kata yang perlu diulang.': 'Track your progress and review any words to practice again.',
        'Kamu sedang berada di Mode Tamu. Login untuk menyimpan progres & riwayat nilai kuismu ke database!':
            'You are currently in Guest Mode. Log in to save your quiz scores and progress history!',
        'Login Sekarang': 'Log in Now',
        'Kamu menjawab': 'You answered',
        'dari': 'out of',
        'soal dengan benar.': 'questions correctly.',
        'Skor akhir': 'Final score',
        'soal': 'questions',
        'Jawaban benar': 'Correct answers',
        'Jawaban salah': 'Wrong answers',
        'Kata untuk kamu ulang': 'Words to review',
        'Kata': 'Word',
        'Arti / Jawaban Benar': 'Meaning / Correct Answer',
        'Catatan': 'Notes',
        'Mau belajar lagi? Ulangi sesi ini atau pilih tantangan baru.': 'Want more practice? Retry this session or pick a new challenge.',
        'Kembali ke beranda': 'Back to Home',
        'Belajar lagi': 'Study again',
        'Belum ada sesi kuis yang selesai': 'No finished quiz sessions yet',
        'Yuk kerjakan Quiz atau Kata Rumpang terlebih dahulu untuk melihat skor dan progres belajarmu!':
            'Try completing a Quiz or Fill in the Blank session first to view your score and progress!',
        'Mulai Belajar': 'Start Learning',
        'Modul': 'Module',
        'Kategori': 'Category',
        'Level': 'Level',
        'Benar': 'Correct',
        'Skor': 'Score',
        'Tanggal': 'Date',

        // Bantuan
        'LEARNING SPACE / BANTUAN': 'LEARNING SPACE / HELP',
        'Panduan Belajar Vocabify': 'Vocabify Study Guide',
        'Cara menggunakan seluruh fitur belajar dan menyimpan progres kuismu.': 'How to use all learning features and save your quiz progress.',
        'Kamus & Flashcard': 'Dictionary & Flashcards',
        'Terbuka bebas kapan saja. Pilih kategori dan level, pelajari arti beserta contoh kalimatnya, atau balik kartu untuk melatih ingatan.':
            'Open access anytime. Pick a category and level, study meanings with example sentences, or flip cards to train recall.',
        'Quiz & Kata Rumpang': 'Quiz & Fill in the Blank',
        'Uji pemahamanmu lewat soal pilihan ganda atau ketik langsung kata bahasa Inggris yang hilang berdasarkan petunjuk kalimat.':
            'Test your understanding via multiple choice or type the missing English word using the sentence clue.',
        'Simpan Progres Kuis': 'Save Quiz Progress',
        'Masuk (Login) agar setiap nilai Quiz dan Kata Rumpang yang kamu kerjakan tersimpan otomatis di menu':
            'Sign in so every Quiz and Fill in the Blank score is saved automatically under',
        'Akun Demo untuk Uji Coba': 'Demo Account for Testing',
        'Username:': 'Username:',
        '| Password:': '| Password:',
        'Atau kamu bisa langsung membuat akun baru melalui halaman': 'Or you can create a new account directly via the',
        'Daftar Akun': 'Sign Up Page',
        'Kembali ke Beranda': 'Back to Home',

        // Music dock labels
        'Musik belajar': 'Study music',
        'Lagu': 'Music',

        // Kamus Nuances & Warnings
        'Cocok dipakai saat bercerita tentang aktivitas harian, rutinitas pagi, dan gaya hidup sehari-hari dengan nada santai namun tetap natural.':
            'Great for talking about daily activities, morning routines, and everyday lifestyle in a casual, natural tone.',
        'Sering muncul dalam percakapan di restoran, kafe, memesan makanan, atau membahas rasa masakan bersama teman.':
            'Frequently appears in conversations at restaurants, cafes, ordering food, or discussing flavors with friends.',
        'Umum digunakan di lingkungan kelas, diskusi tugas, perpustakaan, serta penulisan akademik ringan.':
            'Commonly used in classrooms, assignment discussions, libraries, and light academic writing.',
        'Praktis dipakai saat berada di bandara, stasiun, memesan tiket, atau menyusun rencana perjalanan.':
            'Handy at airports, train stations, when booking tickets, or planning travel itineraries.',
        'Digunakan secara luas dalam percakapan sehari-hari maupun tulisan formal ringan.':
            'Widely used in both everyday conversation and light formal writing.',
        'Jangan tertukar dengan "Hobby" (hobi/kesenangan). "Habit" adalah kebiasaan rutin, baik disadari maupun tidak.':
            'Do not confuse with "Hobby" (leisure interest). "Habit" means a regular routine, whether conscious or automatic.',
        '"Journey" lebih menekankan proses perjalanan jauh, berbeda dengan "Trip" yang biasanya pulang-pergi singkat.':
            '"Journey" emphasizes a longer travel process, unlike "Trip" which usually refers to a shorter round-trip.',
        'Di Inggris dilafalkan /ˈʃed.juːl/ (shed-yul), sedangkan di Amerika /ˈskedʒ.uːl/ (sked-jul). Keduanya benar!':
            'In the UK it is pronounced /ˈʃed.juːl/ (shed-yul), while in the US /ˈskedʒ.uːl/ (sked-jul). Both are correct!',
        'Hati-hati false friend! "Library" berarti perpustakaan, BUKAN toko buku ("Bookstore").':
            'Watch out! "Library" means a public/school library, NOT a "Bookstore".',
        'Bukan sekadar "keras kepala" (stubborn), melainkan mampu bangkit kembali secara positif setelah menghadapi masalah.':
            'Not merely "stubborn", but able to bounce back positively after facing difficulties.'
    };

    const PATTERN_RULES_EN = [
        [/^Hai\s*(.*?),?\s*siap belajar lagi\?$/i, (_, name) => name ? `Hi ${name.replace(/,$/, '')}, ready to learn again?` : 'Hi, ready to learn again?'],
        [/^(\d+)\s+Kosakata Aktif$/i, '$1 Active Words'],
        [/^(\d+)\s+Tema$/i, '$1 Themes'],
        [/^Menampilkan\s+(\d+)\s+Kosakata$/i, 'Showing $1 Vocabularies'],
        [/^Kartu\s+(\d+)\s+dari\s+(\d+)$/i, 'Card $1 of $2'],
        [/^Soal\s+(\d+)\s+dari\s+(\d+)$/i, 'Question $1 of $2'],
        [/^(\d+)\s+kosakata tersimpan$/i, '$1 saved words'],
        [/^(\d+)\s+kata$/i, '$1 words'],
        [/^(\d+)\s+kartu$/i, '$1 cards'],
        [/^(\d+)\s+soal$/i, '$1 questions'],
        [/^[•·]\s*(\d+)\s+(kata|kartu|soal)$/i, (_, n, u) => {
            const uMap = { kata: 'words', kartu: 'cards', soal: 'questions' };
            return `• ${n} ${uMap[u.toLowerCase()] || u}`;
        }],
        [/^Riwayat Progres Kuis Tersimpan\s*\((.+)\)$/i, 'Saved Quiz Progress History ($1)'],
        [/^Sesi selesai\s*[•·]\s*Durasi belajar\s*(.+)$/i, (_, dur) => `Session complete • Duration ${dur.replace('detik', 'sec').replace('menit', 'min').replace('dtk', 'sec').replace('mnt', 'min')}`],
        [/^Petunjuk:\s*(.*)$/i, 'Clue: $1'],
        [/^KATA RUMPANG\s*\/\s*(.+)$/i, (_, cat) => {
            const cLower = cat.trim().toLowerCase();
            for (const [k, v] of Object.entries(CATEGORY_EN_MAP)) {
                if (k.toLowerCase() === cLower) return `FILL IN THE BLANK / ${v.toUpperCase()}`;
            }
            return `FILL IN THE BLANK / ${cat}`;
        }],
        [/^Jawaban dipilih:\s*([A-D])\.?\s*Klik.*$/i, 'Selected answer: $1. Click "Check answer" to verify.'],
        [/^Benar!\s*(.+)$/i, 'Correct! $1'],
        [/^Kurang tepat!\s*Jawaban yang benar:\s*(.+)$/i, 'Not quite! Correct answer: $1'],
        [/^Catatan pribadi tersimpan untuk\s*"(.+)"\s*:?$/i, 'Personal note saved for "$1":'],
        [/^Perhatikan jenis katanya \((.+)\) agar tepat posisinya saat menyusun kalimat\.$/i, (_, pos) => {
            const posMap = { 'kata benda': 'noun', 'kata kerja': 'verb', 'kata sifat': 'adjective', 'kata keterangan': 'adverb' };
            return `Pay attention to its part of speech (${posMap[pos.toLowerCase()] || pos}) so it fits accurately in a sentence.`;
        }],
        [/^Apa arti kata [“"](.+)[”"] dalam bahasa Indonesia\?$/i, 'What does “$1” mean in Indonesian?'],
        [/^Pilih arti yang tepat untuk kata [“"](.+)[”"]\.$/i, 'Choose the right meaning for “$1”.'],
        [/^Arti yang tepat untuk [“"](.+)[”"] adalah [“"](.+)[”"]\.$/i, 'The correct meaning of “$1” is “$2”.'],
        [/^Dalam bahasa Inggris, arti kata [“"](.+)[”"] adalah [“"](.+)[”"]\.$/i, 'In this context, “$1” means “$2”.'],
        [/^Kata yang tepat untuk melengkapi kalimat di atas adalah [“"](.+)[”"]\s*\((.+)\)\.?$/i,
            'The right word to complete the sentence above is “$1” ($2).'],
        [/^(.+?)\s*\/\s*(Mudah|Sedang|Sulit)$/i, (_, cat, lvl) => {
            const catEn = CATEGORY_EN_MAP[cat.trim()] || DICT_LOWER_MAP[cat.trim().toLowerCase()] || cat.trim();
            const lvlEn = { mudah: 'Easy', sedang: 'Medium', sulit: 'Hard' }[lvl.toLowerCase()] || lvl;
            return `${catEn} / ${lvlEn}`;
        }],
        [/^(.+?)\s+—\s+Vocabify$/i, (_, pageName) => {
            const pMap = {
                'Beranda': 'Home',
                'Kamus Tematik': 'Thematic Dictionary',
                'Atur Sesi Belajar': 'Session Setup',
                'Hasil Belajar': 'Learning Results',
                'Bantuan': 'Help',
                'Daftar Akun': 'Sign Up',
                'Kata Rumpang': 'Fill in the Blank',
                'Login': 'Log in'
            };
            return (pMap[pageName.trim()] || pageName.trim()) + ' — Vocabify';
        }]
    ];

    const DICT_LOWER_MAP = {};
    for (const [k, v] of Object.entries(DICT_ID_TO_EN)) {
        DICT_LOWER_MAP[k.toLowerCase()] = v;
    }

    const PLACEHOLDER_MAP_EN = {
        'Cari kosakata atau arti... (Tekan \'/\')': "Search words or meanings... (Press '/')",
        'Cari kata, arti, atau nuansa...': 'Search words, meanings, or nuances...',
        'Tulis contoh kalimatmu sendiri di sini...': 'Write your own example sentence here...',
        'Ketik kata bahasa Inggris yang tepat...': 'Type the exact English word...',
        'Cari lagu, artis, mood (lofi, tulus, piano)...': 'Search song, artist, or mood (lofi, piano)...',
        'Masukkan username atau email': 'Enter username or email',
        'Masukkan password': 'Enter password',
        'Minimal 8 karakter (huruf & angka)': 'At least 8 characters (letters & numbers)'
    };

    const TITLE_MAP_EN = {
        'Pengaturan Bahasa & Suara': 'Language & Sound Settings',
        'Dengar Pengucapan US': 'Listen to US Pronunciation',
        'Simpan Kosakata': 'Save Word',
        'Lagu sebelumnya': 'Previous track',
        'Lagu berikutnya': 'Next track',
        'Buka daftar & pencarian lagu': 'Open music library & search',
        'Volume musik': 'Music volume',
        'Suara klik tombol': 'Button click SFX',
        'Cari lagu ala Spotify': 'Search songs like Spotify'
    };

    const originalTextMap = new WeakMap();
    const lastWrittenMap = new WeakMap();
    const originalAttrMap = new WeakMap();
    const originalDocTitle = document.title;
    let applyingI18n = false;

    function translateStringToEn(norm) {
        if (DICT_ID_TO_EN[norm]) return DICT_ID_TO_EN[norm];
        const lower = DICT_LOWER_MAP[norm.toLowerCase()];
        if (lower) return lower;
        for (const [rx, rep] of PATTERN_RULES_EN) {
            if (rx.test(norm)) {
                return norm.replace(rx, rep);
            }
        }
        return null;
    }

    function translatePlaceholderToEn(ph) {
        if (PLACEHOLDER_MAP_EN[ph]) return PLACEHOLDER_MAP_EN[ph];
        const m = ph.match(/^Tulis contoh kalimatmu dengan '(.+?)' di sini\.\.\.$/i);
        if (m) return `Write your own example sentence using '${m[1]}' here...`;
        return ph;
    }

    function applyLanguageToTree(root) {
        if (applyingI18n) return;
        applyingI18n = true;
        try {
            // Translate page <title>
            const origTitleNorm = originalDocTitle.replace(/\s+/g, ' ').trim();
            if (uiLang === 'id') {
                if (document.title !== originalDocTitle) document.title = originalDocTitle;
            } else {
                const trTitle = translateStringToEn(origTitleNorm);
                if (trTitle) document.title = trTitle;
            }

            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
            let node;
            while ((node = walker.nextNode())) {
                const parent = node.parentElement;
                if (!parent) continue;
                const tag = parent.tagName;
                if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') continue;

                // Keep English target vocabulary words, phonetic & English example sentences untouched
                if (parent.closest('#detailWordTitle, #detailIpaText, #detailExampleEn, #fcMainWord, .playground-highlight, #detailMeaning, #detailExampleId, .word-card-meaning')) {
                    continue;
                }
                if (parent.closest('#detailSynonyms')) {
                    const synNorm = (node.nodeValue || '').replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
                    if (!DICT_LOWER_MAP[synNorm]) continue;
                }
                // Keep dynamically loaded Spotify/online song titles intact
                if (parent.closest('.vfx-track-title, .vfx-track-sub, #vfxPreviewName')) {
                    continue;
                }

                const raw = node.nodeValue;
                if (!raw || !raw.trim()) continue;

                // If JS updated this node dynamically since our last write, refresh its original source
                if (!originalTextMap.has(node) || (lastWrittenMap.has(node) && raw !== lastWrittenMap.get(node))) {
                    originalTextMap.set(node, raw);
                }

                const orig = originalTextMap.get(node);
                const norm = orig.replace(/\u00A0/g, ' ').replace(/\s+/g, ' ').trim();

                if (uiLang === 'id') {
                    if (node.nodeValue !== orig) {
                        node.nodeValue = orig;
                        lastWrittenMap.set(node, orig);
                    }
                } else {
                    const translated = translateStringToEn(norm);
                    if (translated) {
                        const leading = orig.match(/^[\s\u00A0]*/)[0];
                        const trailing = orig.match(/[\s\u00A0]*$/)[0];
                        const nextVal = leading + translated + trailing;
                        if (node.nodeValue !== nextVal) {
                            node.nodeValue = nextVal;
                            lastWrittenMap.set(node, nextVal);
                        }
                    } else {
                        lastWrittenMap.set(node, raw);
                    }
                }
            }

            // Placeholders & Title attributes
            const attrNodes = root.querySelectorAll ? root.querySelectorAll('input[placeholder], textarea[placeholder], [title]') : [];
            attrNodes.forEach(el => {
                if (el.hasAttribute('placeholder')) {
                    const curPh = el.getAttribute('placeholder') || '';
                    let store = originalAttrMap.get(el);
                    if (!store) { store = {}; originalAttrMap.set(el, store); }
                    if (store.ph === undefined || (store.lastPh !== undefined && curPh !== store.lastPh)) {
                        store.ph = curPh;
                    }
                    const nextPh = uiLang === 'id' ? store.ph : translatePlaceholderToEn(store.ph);
                    if (curPh !== nextPh) el.setAttribute('placeholder', nextPh);
                    store.lastPh = nextPh;
                }
                if (el.hasAttribute('title')) {
                    const curT = el.getAttribute('title') || '';
                    let store = originalAttrMap.get(el);
                    if (!store) { store = {}; originalAttrMap.set(el, store); }
                    if (store.title === undefined || (store.lastTitle !== undefined && curT !== store.lastTitle)) {
                        store.title = curT;
                    }
                    const nextT = uiLang === 'id' ? store.title : (TITLE_MAP_EN[store.title] || store.title);
                    if (curT !== nextT) el.setAttribute('title', nextT);
                    store.lastTitle = nextT;
                }
            });

            document.documentElement.lang = uiLang === 'en' ? 'en' : 'id';
        } finally {
            applyingI18n = false;
        }
    }

    let langPopoverEl = null;
    let langBtnLabelEl = null;

    function updateLangPopoverUI() {
        if (langBtnLabelEl) {
            const flag = uiLang === 'en' ? '🇺🇸 EN' : '🇮🇩 ID';
            const acc = voiceAccent === 'en-GB' ? 'UK' : 'US';
            langBtnLabelEl.textContent = `🌐 ${flag} • ${acc}`;
        }
        if (!langPopoverEl) return;
        langPopoverEl.querySelectorAll('[data-set-lang]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-set-lang') === uiLang);
        });
        langPopoverEl.querySelectorAll('[data-set-accent]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-set-accent') === voiceAccent);
        });
        langPopoverEl.querySelectorAll('[data-set-sfx]').forEach(btn => {
            const want = btn.getAttribute('data-set-sfx') === 'on';
            btn.classList.toggle('active', want === sfxOn);
        });
    }

    function buildLanguageControl() {
        const mount = document.getElementById('vfxLangMount');
        const wrap = document.createElement('div');
        wrap.className = mount ? 'vfx-lang-wrap' : 'vfx-lang-wrap vfx-lang-float';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vfx-lang-btn';
        btn.title = 'Pengaturan Bahasa & Suara';
        btn.innerHTML = `<span id="vfxLangBtnText">🌐 🇮🇩 ID • US</span> <span style="font-size:10px;">▾</span>`;

        const pop = document.createElement('div');
        pop.className = 'vfx-lang-popover';
        pop.innerHTML = `
            <div>
                <div class="vfx-lang-section-title">Language / Bahasa Antarmuka</div>
                <div class="vfx-lang-grid">
                    <button type="button" class="vfx-lang-option" data-set-lang="id">🇮🇩 Indonesia</button>
                    <button type="button" class="vfx-lang-option" data-set-lang="en">🇺🇸 English</button>
                </div>
            </div>
            <div>
                <div class="vfx-lang-section-title">Voice Accent / Aksen Audio</div>
                <div class="vfx-lang-grid">
                    <button type="button" class="vfx-lang-option" data-set-accent="en-US">🇺🇸 US (en-US)</button>
                    <button type="button" class="vfx-lang-option" data-set-accent="en-GB">🇬🇧 UK (en-GB)</button>
                </div>
            </div>
            <div>
                <div class="vfx-lang-section-title">Click Sound Effects (SFX)</div>
                <div class="vfx-lang-grid">
                    <button type="button" class="vfx-lang-option" data-set-sfx="on">🔊 ON</button>
                    <button type="button" class="vfx-lang-option" data-set-sfx="off">🔇 OFF</button>
                </div>
            </div>
        `;

        wrap.appendChild(btn);
        wrap.appendChild(pop);

        if (mount) {
            mount.appendChild(wrap);
        } else {
            document.body.appendChild(wrap);
        }

        langPopoverEl = pop;
        langBtnLabelEl = btn.querySelector('#vfxLangBtnText');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (drawerEl && drawerOpen) {
                drawerOpen = false;
                drawerEl.classList.remove('open');
                updateWidgetUI();
            }
            pop.classList.toggle('open');
        });

        document.addEventListener('click', (e) => {
            if (!wrap.contains(e.target)) {
                pop.classList.remove('open');
            }
        });

        pop.querySelectorAll('[data-set-lang]').forEach(opt => {
            opt.addEventListener('click', () => {
                uiLang = opt.getAttribute('data-set-lang');
                localStorage.setItem(LS_LANG, uiLang);
                applyLanguageToTree(document.body);
                renderDrawerList();
                updateWidgetUI();
                updateLangPopoverUI();
                window.dispatchEvent(new CustomEvent('vocabify:langchange', { detail: { lang: uiLang } }));
            });
        });

        pop.querySelectorAll('[data-set-accent]').forEach(opt => {
            opt.addEventListener('click', () => {
                voiceAccent = opt.getAttribute('data-set-accent');
                localStorage.setItem(LS_ACCENT, voiceAccent);
                updateLangPopoverUI();
                if (window.speechSynthesis) {
                    window.speechSynthesis.cancel();
                    const testSample = new SpeechSynthesisUtterance(voiceAccent === 'en-GB' ? 'British voice ready' : 'American voice ready');
                    testSample.lang = voiceAccent;
                    testSample.rate = 0.96;
                    window.speechSynthesis.speak(testSample);
                }
            });
        });

        pop.querySelectorAll('[data-set-sfx]').forEach(opt => {
            opt.addEventListener('click', () => {
                sfxOn = opt.getAttribute('data-set-sfx') === 'on';
                localStorage.setItem(LS_SFX, sfxOn ? 'true' : 'false');
                updateLangPopoverUI();
                updateWidgetUI();
                if (sfxOn) playClickSound('toggle');
            });
        });

        updateLangPopoverUI();
        applyLanguageToTree(document.body);

        // Keep dynamically updated DOM content synced smoothly whenever English mode is active
        let moTimer = null;
        const mo = new MutationObserver(() => {
            if (applyingI18n || uiLang === 'id') return;
            clearTimeout(moTimer);
            moTimer = setTimeout(() => applyLanguageToTree(document.body), 25);
        });
        mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    window.vocabifyGetAccent = () => voiceAccent;
    window.vocabifyGetLang = () => uiLang;

    /* ==================== 7. AUTOPLAY & ANIMATIONS ==================== */
    function initAutoplay() {
        if (!musicOn) {
            updateWidgetUI();
            return;
        }
        startMusic().then((started) => {
            if (!started) {
                const unlock = async () => {
                    if (!musicOn) return;
                    const ok = await startMusic();
                    if (ok) {
                        document.removeEventListener('pointerdown', unlock, true);
                        document.removeEventListener('keydown', unlock, true);
                        document.removeEventListener('touchstart', unlock, true);
                    }
                };
                document.addEventListener('pointerdown', unlock, true);
                document.addEventListener('keydown', unlock, true);
                document.addEventListener('touchstart', unlock, true);
            }
        });
    }

    function initAnimations() {
        const targets = document.querySelectorAll(
            '.hero-inner, .module-card, .step-card, .playground-card, .cta-banner, ' +
            '.auth-left, .auth-card, .neo-banner-pink, .selected-feature-banner, ' +
            '.select-card, .question-card, .result-hero-card, .stat-card, .review-table-card, ' +
            '.kamus-hero-banner, .kamus-card, .vocab-list-card, .vocab-detail-card'
        );

        targets.forEach((el, idx) => {
            el.classList.add('vfx-reveal');
            el.style.setProperty('--vfx-delay', Math.min((idx % 6) * 70, 350) + 'ms');
        });

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('vfx-visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.08 });

            targets.forEach((el) => io.observe(el));
        } else {
            targets.forEach((el) => el.classList.add('vfx-visible'));
        }

        document.querySelectorAll('.hero-star, .result-hero-card img, .amico-illustration').forEach((el) => {
            el.classList.add('vfx-float');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initAnimations();
        bindGlobalClickSFX();
        buildMusicWidget();
        buildLanguageControl();
        initAutoplay();
    });
})();
