import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import BookAtmosphere from './components/BookAtmosphere';
import { useLibraryAudio } from './components/useLibraryAudio';

const links = ['HOME', 'INVENTORY', 'PROJECTS', 'RESEARCH'];
const verticalPositions = ['12.6%', '37.5%', '61.9%', '86.2%'];
const horizontalPositions = ['32.7%', '71.4%'];
const connectors = [
  ['38%', '14%', '52%', '14%', 1200], ['52%', '14%', '60%', '27%', 1400],
  ['32%', '58%', '20%', '74%', 1500], ['20%', '74%', '6%', '74%', 1700],
  ['78%', '53%', '63%', '53%', 1800], ['63%', '53%', '50%', '63%', 2000],
] as const;
const ui = 'font-manrope text-white text-[13px] leading-[15.6px]';
const transition = 'transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { soundOn, toggleSound, audioError } = useLibraryAudio();

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black" aria-label="TCET // WIZARDING ARCHIVES" onKeyDown={(event) => {
      if (event.key === 'Escape') { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); }
    }}>
      <BookAtmosphere />
      <div className="book-vignette" aria-hidden="true" />
      <div className="relative z-10 w-full h-full">
        <nav className="absolute top-0 left-0 w-full flex items-center px-5 md:px-[35px] py-5 md:py-[27px]" aria-label="Main navigation">
          <div className="flex items-center gap-[40px]">
            <span className="font-graphik text-[#f1d48b] text-[18px] md:text-[21px] leading-[21px] whitespace-nowrap anim-fade-up" style={{ animationDelay: '200ms' }}>TCET // WIZARDING ARCHIVES</span>
            <div className="hidden lg:flex items-center gap-[40px]">
              {links.map((label, i) => <a href={`/component-management.html#${['home', 'inventory', 'rdcell', 'login'][i]}`} key={label} className="flex items-center gap-[3px] anim-fade-up" style={{ animationDelay: `${350 + i * 100}ms` }}>
                <span className="font-manrope text-[#d6a84f]/80 text-[13px] leading-[15.6px]">0{i + 1}.</span>
                <span className="font-manrope text-[#f7e8c4] text-[13px] leading-[15.6px] cursor-pointer hover:text-[#d6a84f] transition-colors">{label}</span>
              </a>)}
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-[12px] ml-auto anim-slide-right" style={{ animationDelay: '600ms' }}>
          </div>
          <button id="menu-toggle" type="button" className="lg:hidden ml-auto relative w-[40px] h-[40px] flex items-center justify-center anim-fade-in" style={{ animationDelay: '400ms' }} aria-label="Toggle menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`absolute transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${menuOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`}><Menu className="w-[22px] h-[22px] text-white" strokeWidth={1.5} /></span>
            <span className={`absolute transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${menuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`}><X className="w-[22px] h-[22px] text-white" strokeWidth={1.5} /></span>
          </button>
        </nav>

        <div id="mobile-menu" className={`fixed inset-0 z-50 lg:hidden ${transition} ${menuOpen ? 'visible' : 'invisible'}`} aria-hidden={!menuOpen}>
          <div className={`absolute inset-0 bg-black/90 backdrop-blur-md transition-opacity duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${menuOpen ? 'opacity-100' : 'opacity-0'}`} onClick={() => setMenuOpen(false)} />
          <div className={`relative h-full flex flex-col px-5 pt-24 pb-10 pointer-events-none ${transition} ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            <button type="button" className="absolute top-5 right-5 w-[40px] h-[40px] flex items-center justify-center pointer-events-auto" aria-label="Close menu" onClick={() => { setMenuOpen(false); document.getElementById('menu-toggle')?.focus(); }}><X className="w-[22px] h-[22px] text-white" strokeWidth={1.5} /></button>
            <div className="flex flex-col gap-8">
              {links.map((label, i) => <div key={label} className={`${transition} ${menuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`} style={{ transitionDelay: menuOpen ? `${150 + i * 75}ms` : '0ms' }}>
                <a className="flex items-center gap-3 pointer-events-auto" href={`/component-management.html#${['home', 'inventory', 'rdcell', 'login'][i]}`} onClick={() => setMenuOpen(false)}><span className="font-manrope text-[#AFDDFF]/80 text-[14px] leading-[1]">0{i + 1}.</span><span className="font-manrope text-white text-[28px] leading-[1.2] tracking-tight">{label}</span></a>
              </div>)}
            </div>
            <div className={`mt-auto pt-10 border-t border-white/10 ${transition} ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: menuOpen ? '450ms' : '0ms' }}>
            </div>
          </div>
        </div>

        <h1 className="font-graphik text-[#f7e8c4] font-normal leading-[1em] absolute anim-fade-up text-[32px] sm:text-[48px] md:text-[68px] top-[140px] sm:top-[160px] md:top-[178px] left-5 md:left-[35px] max-w-[300px] sm:max-w-[420px] md:max-w-[554px]" style={{ animationDelay: '400ms' }}>The Magic of Making.</h1>

        {verticalPositions.map((left, i) => <div key={left} aria-hidden="true" className="absolute top-0 h-full w-px bg-white/[0.04] anim-grid-v pointer-events-none" style={{ left, animationDelay: `${600 + i * 100}ms` }} />)}
        {horizontalPositions.map((top, i) => <div key={top} aria-hidden="true" className="absolute left-0 w-full h-px bg-white/[0.04] anim-grid-h pointer-events-none" style={{ top, animationDelay: `${800 + i * 150}ms` }} />)}
        {horizontalPositions.flatMap((top, hi) => verticalPositions.map((left, vi) => <div key={`${top}-${left}`} aria-hidden="true" className="absolute anim-scale-in pointer-events-none" style={{ top, left, animationDelay: `${1000 + (hi * 4 + vi) * 80}ms` }}><div className="absolute w-[10px] h-px bg-white/70 -translate-x-1/2 -translate-y-1/2" /><div className="absolute w-px h-[10px] bg-white/70 -translate-x-1/2 -translate-y-1/2" /></div>))}

        <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden="true">
          {['top-[27%] left-[60%]', 'top-[58%] left-[32%]', 'top-[63%] left-[50%]'].map((position, i) => <div key={position} className={`absolute w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] border border-white/80 anim-scale-in ${position}`} style={{ animationDelay: `${1500 + i * 300}ms` }} />)}
          <div className="absolute top-[11%] left-[26%] anim-slide-left" style={{ animationDelay: '1100ms' }}><span className={`${ui} whitespace-nowrap`}>[ HARDWARE_VAULT ]</span><p className="font-manrope text-white/50 text-[11px] leading-[14px] mt-[4px] max-w-[160px]">Centralized inventory for microcontrollers and sensors.</p></div>
          <div className="absolute top-[76%] left-[3%] anim-slide-left" style={{ animationDelay: '1400ms' }}><span className={`${ui} whitespace-nowrap`}>[ AI_COMPUTE ]</span><p className="font-manrope text-white/50 text-[11px] leading-[14px] mt-[4px] max-w-[160px]">High-performance compute nodes for deep learning.</p></div>
          <div className="absolute top-[50%] left-[78%] anim-slide-right" style={{ animationDelay: '1700ms' }}><span className={`${ui} whitespace-nowrap`}>[ IOT_NETWORK ]</span><p className="font-manrope text-white/50 text-[11px] leading-[14px] mt-[4px] max-w-[180px]">Campus-wide connectivity for embedded devices.</p></div>
          {connectors.map(([x1, y1, x2, y2, delay]) => <svg key={delay} className="absolute inset-0 w-full h-full pointer-events-none anim-fade-in" style={{ animationDelay: `${delay}ms` }}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.25)" strokeWidth="1" vectorEffect="non-scaling-stroke" /></svg>)}
        </div>

        <div className="absolute bottom-5 md:bottom-[35px] left-5 md:left-[35px] right-5 md:right-[35px] flex flex-col md:flex-row items-start md:items-end justify-between gap-5 md:gap-0">
          <button type="button" className="bg-[#d6a84f] px-[16px] md:px-[20px] py-[10px] md:py-[12px] flex items-center gap-[10px] hover:bg-[#f1d48b] transition-colors anim-fade-up" style={{ animationDelay: '900ms' }} onClick={() => { window.location.href = '/component-management.html#login'; }}><span className="text-[#1b1022] text-[16px] leading-none">✦</span><span className="font-manrope text-[#1b1022] text-[12px] md:text-[13px] leading-[15.6px] uppercase tracking-wide">Enter Archives</span></button>
          <div className="relative max-w-[280px] hidden sm:block anim-slide-right" style={{ animationDelay: '1100ms' }}>
            <span className="font-manrope text-[#1b1022] text-[13px] leading-[15.6px] bg-[#d6a84f] px-[6px] py-[2px] inline-block mb-[10px]">THE RESTRICTED SECTION — AN INVENTION HUB</span>
            <div className="relative p-[20px]">
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 280 168" preserveAspectRatio="none" aria-hidden="true"><polygon points="0.5,0.5 279.5,0.5 279.5,167.5 30,167.5 0.5,137.5" fill="none" stroke="#d6a84f" strokeWidth="1" vectorEffect="non-scaling-stroke" /></svg>
              <p className="relative font-manrope text-white text-[13px] leading-[18px] mb-[18px]">Providing students and faculty with the resources, components, and mentorship needed for cutting-edge projects.</p>
            </div>
          </div>
        </div>
        <button type="button" className="sound-toggle" aria-label={soundOn ? "Mute library ambience" : "Enable library ambience"} onClick={toggleSound} aria-pressed={soundOn}>{soundOn ? 'SOUND ON' : 'ENABLE AMBIENCE'} <span>{soundOn ? '◉' : '○'}</span></button>
        {audioError && <p className="sound-error" role="status">{audioError}</p>}
      </div>
    </section>
  );
}
