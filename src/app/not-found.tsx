import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import ApexDevLogo from '@/components/brand/ApexDevLogo';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050811] text-white flex flex-col items-center justify-center p-6 text-center select-none font-sans relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-md">
        <ApexDevLogo width={160} height={70} className="mb-6" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-xs mb-4">
          <Compass className="w-3.5 h-3.5 animate-spin" />
          <span>ERROR 404 // ROUTE NOT FOUND</span>
        </div>

        <h1 className="text-3xl font-black tracking-tight text-white mb-2">
          Page Coordinates Lost
        </h1>
        <p className="text-zinc-400 text-xs leading-relaxed mb-6">
          The requested path could not be located on this ApexDev runtime node. Return to the main command deck.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs font-mono transition-all shadow-[0_0_20px_rgba(56,189,248,0.4)]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME</span>
        </Link>
      </div>
    </main>
  );
}
