import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-terminal selection:bg-fuchsia-500 selection:text-black overflow-hidden relative flex flex-col">
      {/* CRT Effects */}
      <div className="absolute inset-0 noise z-50 mix-blend-overlay"></div>
      <div className="absolute inset-0 scanlines z-40"></div>
      
      <header className="w-full p-4 border-b-4 border-fuchsia-600 flex items-center justify-between relative z-30 bg-black">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl md:text-5xl font-pixel text-cyan-400 glitch-text uppercase tracking-tighter" data-text="SYS.OP.SNAKE">
            SYS.OP.SNAKE
          </h1>
        </div>
        <div className="text-fuchsia-500 text-xl md:text-2xl hidden md:block font-pixel">
          STAT:<span className="animate-pulse text-cyan-400">ON</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row items-start justify-center gap-8 p-4 md:p-8 relative z-30 w-full max-w-7xl mx-auto screen-tear">
        
        <div className="w-full lg:w-1/2 flex flex-col gap-2">
          <div className="bg-black border-4 border-cyan-500 p-1 shadow-[8px_8px_0px_0px_rgba(255,0,255,0.5)]">
            <div className="bg-cyan-500 text-black px-2 py-1 font-pixel uppercase text-[10px] md:text-sm flex justify-between">
              <span>&gt; EXE: SECTOR_ALPHA</span>
              <span className="animate-pulse">_</span>
            </div>
            <div className="p-4 flex justify-center">
              <SnakeGame />
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col gap-8">
          <div className="bg-black border-4 border-fuchsia-500 p-1 shadow-[8px_8px_0px_0px_rgba(0,255,255,0.5)]">
            <div className="bg-fuchsia-500 text-black px-2 py-1 font-pixel uppercase text-[10px] md:text-sm flex justify-between">
              <span>&gt; AUDIO_SUBSYSTEM</span>
              <span className="animate-pulse">_</span>
            </div>
            <div className="p-4">
              <p className="text-cyan-400 text-xl mb-4 uppercase font-terminal">
                [WARNING: NEURAL OVERRIDE DETECTED]
              </p>
              <MusicPlayer />
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
