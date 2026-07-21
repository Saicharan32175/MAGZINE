import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const isPlayingRef = useRef(false);

  // Soothing Web Audio API Synth Generator for Ambient Music
  const startAmbientSynth = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      isPlayingRef.current = true;

      // Pentatonic ambient chord progression
      const notes = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25]; // C4, E4, G4, B4, C5, E5

      const playChord = () => {
        if (!isPlayingRef.current) return;

        const note = notes[Math.floor(Math.random() * notes.length)];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, ctx.currentTime);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 1.5);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 6.0);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 6.1);

        const nextDelay = Math.random() * 2000 + 1500;
        setTimeout(playChord, nextDelay);
      };

      playChord();
      playChord();
    } catch (e) {
      console.warn("Web Audio not supported or blocked", e);
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      isPlayingRef.current = false;
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        audioCtxRef.current.suspend();
      }
      setIsPlaying(false);
    } else {
      startAmbientSynth();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[999] flex items-center gap-3 bg-black/80 border border-white/10 backdrop-blur-md px-4 py-2.5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
      {/* Equalizer Visualizer Bars */}
      <div className="flex items-end gap-[3px] h-4 w-5">
        <div className={`w-[3px] bg-[#E5C158] rounded-full transition-all duration-300 ${isPlaying ? 'h-4 animate-bounce' : 'h-1.5'}`} style={{ animationDuration: '0.6s' }} />
        <div className={`w-[3px] bg-[#B76E79] rounded-full transition-all duration-300 ${isPlaying ? 'h-3 animate-bounce' : 'h-2'}`} style={{ animationDuration: '0.9s' }} />
        <div className={`w-[3px] bg-[#E5C158] rounded-full transition-all duration-300 ${isPlaying ? 'h-4.5 animate-bounce' : 'h-1'}`} style={{ animationDuration: '0.7s' }} />
      </div>

      <span className="serif text-[0.75rem] text-[#F9F6F0] italic tracking-wider">
        {isPlaying ? 'Playing Ambient Melody' : 'Play Music'}
      </span>

      <button
        onClick={togglePlay}
        className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#E5C158] hover:bg-[#E5C158] hover:text-[#0b0710] transition-colors cursor-pointer"
        title={isPlaying ? 'Mute Music' : 'Play Ambient Music'}
      >
        {isPlaying ? <Volume2 size={13} /> : <VolumeX size={13} />}
      </button>
    </div>
  );
}
