import { Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-purple-500/20 bg-[#030208] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2.5">
          <Cpu className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs tracking-wider text-slate-300">
            {PERSONAL_INFO.name} // {PERSONAL_INFO.department}
          </span>
        </div>
        <p className="font-mono text-xs text-slate-500">
          KPR Institute of Engineering and Technology &bull; {PERSONAL_INFO.academicYear}
        </p>
      </div>
    </footer>
  );
}
