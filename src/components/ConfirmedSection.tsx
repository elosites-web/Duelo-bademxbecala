import React from 'react';
import { CheckCircle2, Beer, Siren, Calendar, MapPin, Clock } from 'lucide-react';
import { CONFIRMED_PLAYERS, CONFIRMED_REFEREE, CONFIRMED_RESENHA } from '../data/mockData';

export const ConfirmedSection: React.FC = () => {
  return (
    <section
      id="confirmados"
      className="py-14 sm:py-20 bg-slate-950 border-t border-slate-800 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Lista Oficial
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            Confirmados <span className="text-emerald-400">12/12/2026</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-300">
            Quem já garantiu presença no clássico e na resenha.
          </p>
        </div>

        {/* Info strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 text-left">
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Data e Horário</p>
              <p className="text-sm font-bold text-white mt-0.5">Sábado, 12/12/2026 às 12h</p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Local do Jogo</p>
              <p className="text-sm font-bold text-white mt-0.5">Centro Esportivo Aramis Polli</p>
              <p className="text-xs text-slate-400">Vila Hortolândia</p>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
            <Beer className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Resenha e Churrasco</p>
              <p className="text-sm font-bold text-white mt-0.5">Bar do Alex</p>
              <p className="text-xs text-slate-400">Vila Hortolândia, depois do jogo</p>
            </div>
          </div>
        </div>

        {/* Players */}
        <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-2xl mb-4">
          <h3 className="font-display text-lg sm:text-xl font-black uppercase text-white mb-1">
            ⚽ Jogadores — jogo e churrasco{' '}
            <span className="text-emerald-400">({CONFIRMED_PLAYERS.length})</span>
          </h3>
          <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Chegar com antecedência no Aramis Polli — bola rolando às 12h.
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {CONFIRMED_PLAYERS.map((name, i) => (
              <li
                key={name}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-950/70 border border-slate-800 text-sm text-slate-100"
              >
                <span className="text-[11px] font-black text-emerald-400 w-6 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-semibold">{name}</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto shrink-0" />
              </li>
            ))}
          </ol>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Referee */}
          <div className="bg-slate-900/90 rounded-2xl border border-amber-500/30 p-5 sm:p-6 shadow-2xl">
            <h3 className="font-display text-lg font-black uppercase text-white mb-3 flex items-center gap-2">
              <Siren className="w-5 h-5 text-amber-400" /> Arbitragem
            </h3>
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-950/70 border border-slate-800 text-sm text-slate-100">
              <span className="font-semibold">{CONFIRMED_REFEREE}</span>
              <span className="text-xs text-slate-400">apita no lugar do Tico + churrasco</span>
              <CheckCircle2 className="w-4 h-4 text-amber-400 ml-auto shrink-0" />
            </div>
          </div>

          {/* Resenha only */}
          <div className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 sm:p-6 shadow-2xl">
            <h3 className="font-display text-lg font-black uppercase text-white mb-3 flex items-center gap-2">
              <Beer className="w-5 h-5 text-amber-400" /> Só Resenha{' '}
              <span className="text-amber-400">({CONFIRMED_RESENHA.length})</span>
            </h3>
            <ul className="space-y-2">
              {CONFIRMED_RESENHA.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-slate-950/70 border border-slate-800 text-sm text-slate-100"
                >
                  <span className="font-semibold">{name}</span>
                  <span className="text-xs text-slate-400">assistir + churrasco no Bar do Alex</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto shrink-0" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
