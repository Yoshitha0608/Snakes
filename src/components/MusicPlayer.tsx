import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "DATA_STREAM: 0x1A4",
    artist: "SYS.OP",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "NEURAL_LINK_ESTABLISHED",
    artist: "GHOST_IN_MACHINE",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "QUANTUM_DECAY",
    artist: "ALGORITHM_09",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-black border-2 border-fuchsia-500 p-4 w-full max-w-md mx-auto flex flex-col gap-6 font-terminal">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-cyan-400 text-xl uppercase border-b border-cyan-900 pb-2">
          <span>TARGET:</span>
          <span className="text-fuchsia-500">{currentTrack.title}</span>
        </div>
        <div className="flex justify-between text-cyan-400 text-xl uppercase">
          <span>ORIGIN:</span>
          <span className="text-fuchsia-500">{currentTrack.artist}</span>
        </div>
      </div>

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
        loop={false}
      />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-2 border-cyan-500 p-2">
          <button onClick={prevTrack} className="text-cyan-500 hover:bg-cyan-500 hover:text-black px-4 py-1 text-xl uppercase transition-none">
            [PREV]
          </button>
          <button 
            onClick={togglePlay} 
            className={`px-6 py-1 text-xl uppercase transition-none border-2 ${isPlaying ? 'bg-fuchsia-500 text-black border-fuchsia-500' : 'text-fuchsia-500 border-fuchsia-500 hover:bg-fuchsia-500 hover:text-black'}`}
          >
            {isPlaying ? 'HALT' : 'EXEC'}
          </button>
          <button onClick={nextTrack} className="text-cyan-500 hover:bg-cyan-500 hover:text-black px-4 py-1 text-xl uppercase transition-none">
            [NEXT]
          </button>
        </div>

        <div className="flex items-center gap-4 border-2 border-fuchsia-500 p-2">
          <button onClick={() => setIsMuted(!isMuted)} className="text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black px-2 py-1 text-xl uppercase transition-none">
            {isMuted || volume === 0 ? 'MUTE:ON' : 'MUTE:OFF'}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (isMuted) setIsMuted(false);
            }}
            className="flex-1 h-2 bg-black border border-cyan-500 appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-cyan-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}
