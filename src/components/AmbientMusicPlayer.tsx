import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Music,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Wand2,
  Loader2,
  Radio,
  Disc,
} from 'lucide-react';

interface PresetTrack {
  id: string;
  title: string;
  genre: string;
  description: string;
  chords: { piano: number[]; bass: number; bell?: number }[];
  bpm: number;
}

const PRESET_TRACKS: PresetTrack[] = [
  {
    id: 'track1',
    title: 'The Pastry House Suite',
    genre: 'Korean Boutique Café Suite',
    description: 'Soft warm piano, gentle guitar, warm upright bass & glockenspiel accents.',
    chords: [
      { piano: [261.63, 329.63, 392.0, 493.88], bass: 65.4, bell: 1046.5 }, // Cmaj7
      { piano: [349.23, 440.0, 523.25, 659.25], bass: 87.31, bell: 1318.5 }, // Fmaj7
      { piano: [220.0, 261.63, 329.63, 392.0], bass: 55.0, bell: 1174.66 }, // Am7
      { piano: [196.0, 246.94, 293.66, 349.23], bass: 49.0, bell: 1567.98 }, // G7
    ],
    bpm: 76,
  },
  {
    id: 'track2',
    title: 'Seoul Afternoon Sun',
    genre: 'Acoustic Guitar & Piano',
    description: 'Relaxed acoustic guitar arpeggios, warm bass & dreamy ambient texture.',
    chords: [
      { piano: [293.66, 369.99, 440.0, 554.37], bass: 73.42, bell: 1174.66 }, // Dmaj7
      { piano: [246.94, 311.13, 369.99, 440.0], bass: 61.74, bell: 987.77 }, // Bm7
      { piano: [185.0, 220.0, 277.18, 369.99], bass: 46.25, bell: 1479.98 }, // F#m7
      { piano: [220.0, 277.18, 329.63, 440.0], bass: 55.0, bell: 1318.5 }, // A
    ],
    bpm: 72,
  },
  {
    id: 'track3',
    title: 'Chantilly Cream Waltz',
    genre: 'Café Jazz & Upright Bass',
    description: 'Sophisticated 3/4 jazz chords, brushed snare pulse & sweet piano notes.',
    chords: [
      { piano: [174.61, 220.0, 261.63, 329.63], bass: 43.65, bell: 1396.91 }, // Fmaj7
      { piano: [220.0, 277.18, 329.63, 392.0], bass: 55.0, bell: 1760.0 }, // A7
      { piano: [146.83, 174.61, 220.0, 261.63], bass: 36.71, bell: 1174.66 }, // Dm7
      { piano: [196.0, 246.94, 293.66, 349.23], bass: 49.0, bell: 1567.98 }, // G7
    ],
    bpm: 78,
  },
];

export const AmbientMusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.5);
  const [activeTrack, setActiveTrack] = useState<PresetTrack | null>(PRESET_TRACKS[0]);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  
  // Custom AI Lyria track state
  const [aiPrompt, setAiPrompt] = useState<string>('Soft warm piano, gentle acoustic guitar, subtle cafe jazz, soft brushed percussion, warm upright bass, light dreamy ambient texture, occasional delicate glockenspiel accents. Elegant, warm, cozy, dreamy, romantic, minimal, sophisticated, calm afternoon in a Seoul boutique cake cafe. 76 BPM.');
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [customAiAudioUrl, setCustomAiAudioUrl] = useState<string | null>(null);
  const [customAiTitle, setCustomAiTitle] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Audio Context & WebAudio synth refs
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  // Initialize WebAudio context lazily
  const getAudioContext = () => {
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioCtxClass();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // Advanced Web Audio Multi-Layered Bakery Suite Synthesizer
  const playLayeredSuiteStep = (chordObj: { piano: number[]; bass: number; bell?: number }) => {
    try {
      const ctx = getAudioContext();
      if (!ctx || ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const effectiveVol = isMuted ? 0 : volume * 0.18;

      // Master Gain Node
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(effectiveVol, now);
      masterGain.connect(ctx.destination);

      // 1. WARM UPRIGHT BASS LAYER
      const bassOsc = ctx.createOscillator();
      const bassGain = ctx.createGain();
      const bassFilter = ctx.createBiquadFilter();

      bassOsc.type = 'sine';
      bassOsc.frequency.setValueAtTime(chordObj.bass, now);

      bassFilter.type = 'lowpass';
      bassFilter.frequency.setValueAtTime(220, now); // Warm low-pass warmth

      bassGain.gain.setValueAtTime(0, now);
      bassGain.gain.linearRampToValueAtTime(0.4, now + 0.08);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(masterGain);

      bassOsc.start(now);
      bassOsc.stop(now + 2.3);

      // 2. SOFT WARM PIANO CHORD ARPEGGIOS
      chordObj.piano.forEach((noteFreq, idx) => {
        const pianoOsc = ctx.createOscillator();
        const pianoGain = ctx.createGain();

        pianoOsc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        pianoOsc.frequency.setValueAtTime(noteFreq, now + idx * 0.12);

        const noteTime = now + idx * 0.12;
        pianoGain.gain.setValueAtTime(0, noteTime);
        pianoGain.gain.linearRampToValueAtTime(0.25, noteTime + 0.05);
        pianoGain.gain.exponentialRampToValueAtTime(0.001, noteTime + 2.5);

        pianoOsc.connect(pianoGain);
        pianoGain.connect(masterGain);

        pianoOsc.start(noteTime);
        pianoOsc.stop(noteTime + 2.6);
      });

      // 3. DELICATE GLOCKENSPIEL / BELL ACCENT ("Sweetness")
      if (chordObj.bell && Math.random() > 0.3) {
        const bellOsc = ctx.createOscillator();
        const bellGain = ctx.createGain();

        bellOsc.type = 'sine';
        bellOsc.frequency.setValueAtTime(chordObj.bell, now + 0.35);

        const bellTime = now + 0.35;
        bellGain.gain.setValueAtTime(0, bellTime);
        bellGain.gain.linearRampToValueAtTime(0.12, bellTime + 0.02);
        bellGain.gain.exponentialRampToValueAtTime(0.001, bellTime + 1.8);

        bellOsc.connect(bellGain);
        bellGain.connect(masterGain);

        bellOsc.start(bellTime);
        bellOsc.stop(bellTime + 1.9);
      }

      // 4. SOFT BRUSHED PERCUSSION SIMULATION
      const bufferSize = ctx.sampleRate * 0.08;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 3500;
      noiseFilter.Q.value = 1.2;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.03, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);

      whiteNoise.start(now);
    } catch (e) {
      console.warn('Bakery suite synth playback issue:', e);
    }
  };

  // Start/Stop Audio Loop
  useEffect(() => {
    if (!isPlaying) {
      if (synthTimerRef.current) {
        window.clearInterval(synthTimerRef.current);
        synthTimerRef.current = null;
      }
      if (audioElementRef.current) {
        audioElementRef.current.pause();
      }
      return;
    }

    // If using custom AI generated audio element
    if (customAiAudioUrl && audioElementRef.current) {
      audioElementRef.current.volume = isMuted ? 0 : volume;
      audioElementRef.current.play().catch(err => console.warn('Audio play block:', err));
      return;
    }

    // Otherwise, play procedural ambient synth loop matching active track
    if (activeTrack && activeTrack.chords.length > 0) {
      getAudioContext();
      let currentStep = 0;

      // Play first measure immediately
      playLayeredSuiteStep(activeTrack.chords[0]);

      const intervalMs = (60 / activeTrack.bpm) * 1000 * 2; // Every 2 beats per chord step
      synthTimerRef.current = window.setInterval(() => {
        if (activeTrack && activeTrack.chords.length > 0) {
          currentStep = (currentStep + 1) % activeTrack.chords.length;
          setStepIndex(currentStep);
          playLayeredSuiteStep(activeTrack.chords[currentStep]);
        }
      }, intervalMs);
    }

    return () => {
      if (synthTimerRef.current) {
        window.clearInterval(synthTimerRef.current);
        synthTimerRef.current = null;
      }
    };
  }, [isPlaying, activeTrack, customAiAudioUrl, volume, isMuted]);

  // Handle Volume change for HTML audio
  useEffect(() => {
    if (audioElementRef.current) {
      audioElementRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSelectPreset = (track: PresetTrack) => {
    setCustomAiAudioUrl(null);
    setCustomAiTitle(null);
    setActiveTrack(track);
    setIsPlaying(true);
  };

  const handleGenerateAiMusic = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingAi(true);
    setAiError(null);

    try {
      const res = await fetch('/api/generate-music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: aiPrompt || 'Warm French pâtisserie accordion and gentle acoustic piano instrumental, soft lounge tempo, aesthetic cafe music',
          model: 'lyria-3-clip-preview',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || data.error || 'Failed to generate AI track');
      }

      if (data.audioBase64) {
        const audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        setCustomAiAudioUrl(audioSrc);
        setCustomAiTitle(data.title || 'AI Bakery Vibe Track');
        setActiveTrack(null);
        setIsPlaying(true);

        // Initialize audio element
        if (!audioElementRef.current) {
          audioElementRef.current = new Audio(audioSrc);
          audioElementRef.current.loop = true;
        } else {
          audioElementRef.current.src = audioSrc;
        }
        audioElementRef.current.volume = isMuted ? 0 : volume;
        audioElementRef.current.play();
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'Could not generate music.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Hidden Audio element for custom AI track */}
      {customAiAudioUrl && (
        <audio
          ref={audioElementRef}
          src={customAiAudioUrl}
          loop
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {/* COMPACT PLAYER BAR */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-[#1C110D] text-white rounded-full p-2.5 sm:p-3 shadow-2xl border border-white/10 flex items-center space-x-3 backdrop-blur-md"
      >
        {/* Animated Vinyl Record Icon */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="relative w-10 h-10 rounded-full bg-[#600E16] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer overflow-hidden border border-white/20"
          title="Toggle Bakery Music Menu"
        >
          <Disc
            className={`w-6 h-6 text-[#F9E8B2] ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={{ animationDuration: '6s' }}
          />
          {isPlaying && (
            <span className="absolute inset-0 bg-[#600E16]/40 rounded-full animate-ping opacity-25" />
          )}
        </button>

        {/* Song Info & Equalizer */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="hidden sm:flex flex-col cursor-pointer pr-2 max-w-[160px]"
        >
          <div className="flex items-center space-x-1.5">
            <Radio className="w-3 h-3 text-[#F9E8B2] shrink-0" />
            <span className="text-[11px] font-bold text-white tracking-wide truncate">
              {customAiTitle || activeTrack?.title || 'Bakery Atmosphere'}
            </span>
          </div>

          {/* Equalizer Wave bars */}
          <div className="flex items-end space-x-1 h-3 mt-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`w-0.5 bg-[#F9E8B2] rounded-full transition-all duration-300 ${
                  isPlaying ? 'animate-bounce' : 'h-1'
                }`}
                style={{
                  height: isPlaying ? `${Math.floor(Math.random() * 8) + 4}px` : '3px',
                  animationDelay: `${i * 0.15}s`,
                  animationDuration: '0.8s',
                }}
              />
            ))}
            <span className="text-[9px] text-white/60 uppercase font-mono ml-1">
              {isPlaying ? 'PLAYING' : 'PAUSED'}
            </span>
          </div>
        </div>

        {/* Play / Pause Toggle */}
        <button
          onClick={togglePlay}
          className="w-9 h-9 rounded-full bg-white/15 hover:bg-[#600E16] text-white flex items-center justify-center transition-colors cursor-pointer"
          aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
        </button>

        {/* Expand / Collapse Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1.5 hover:text-[#F9E8B2] text-white/70 transition-colors cursor-pointer"
          title="Open Music Options"
        >
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </motion.div>

      {/* EXPANDED MENU PANEL */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="absolute bottom-16 left-0 z-50 w-80 sm:w-96 bg-[#1C110D] text-white rounded-3xl p-6 shadow-2xl border border-white/15 space-y-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <Music className="w-4 h-4 text-[#F9E8B2]" />
                <h4 className="font-serif text-base font-bold text-white">
                  Pâtisserie Atmosphere
                </h4>
              </div>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-xs text-white/50 hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Presets List */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-white/50 block">
                CURATED AMBIENT SOUNDTRACKS
              </span>
              <div className="space-y-1.5">
                {PRESET_TRACKS.map((track) => {
                  const isSelected = activeTrack?.id === track.id && !customAiAudioUrl;
                  return (
                    <button
                      key={track.id}
                      onClick={() => handleSelectPreset(track)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#600E16] border-[#F9E8B2]/50 text-white'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold flex items-center space-x-2">
                          <span>{track.title}</span>
                          {isSelected && isPlaying && (
                            <span className="w-2 h-2 rounded-full bg-[#F9E8B2] animate-ping" />
                          )}
                        </div>
                        <p className="text-[10px] text-white/60 line-clamp-1">
                          {track.genre} — {track.description}
                        </p>
                      </div>
                      <Play className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-[#F9E8B2]' : 'text-white/40'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AI Custom Lyria Generator */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-[#F9E8B2]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI Custom Vibe Studio</span>
                </div>
                <span className="text-[9px] uppercase tracking-widest bg-[#600E16] text-white px-2 py-0.5 rounded-full font-bold">
                  Gemini Lyria
                </span>
              </div>

              <p className="text-[11px] text-white/70 font-light leading-relaxed">
                Type any custom bakery atmosphere prompt to compose a custom instrumental track with AI.
              </p>

              <form onSubmit={handleGenerateAiMusic} className="space-y-2">
                <input
                  type="text"
                  placeholder="e.g. French accordion, rainy Seoul lo-fi piano..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="w-full px-3 py-2 bg-white/10 border border-white/15 rounded-xl text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#F9E8B2]"
                />

                <button
                  type="submit"
                  disabled={isGeneratingAi}
                  className="w-full py-2.5 bg-[#600E16] hover:bg-white hover:text-[#1C110D] text-white text-xs uppercase tracking-wider font-bold rounded-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
                >
                  {isGeneratingAi ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#F9E8B2]" />
                      <span>Composing Lyria Track...</span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-3.5 h-3.5 text-[#F9E8B2]" />
                      <span>Generate Custom Music</span>
                    </>
                  )}
                </button>
              </form>

              {aiError && (
                <p className="text-[10px] text-red-300 bg-red-950/50 p-2 rounded-lg border border-red-800">
                  {aiError}
                </p>
              )}
            </div>

            {/* Volume & Mute Controls */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="p-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <div className="flex-1 mx-3 flex items-center">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="w-full accent-[#F9E8B2] h-1 bg-white/20 rounded-lg cursor-pointer"
                />
              </div>

              <span className="text-[10px] font-mono text-white/60">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
