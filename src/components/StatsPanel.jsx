const StatsPanel = ({ brawlers, maps }) => {
  if (!brawlers || brawlers.length === 0) return null;

  const validBrawlers = brawlers.filter(b => b && typeof b.hp === 'number' && !isNaN(b.hp));
  const totalBrawlers = validBrawlers.length;
  const averageHp = totalBrawlers > 0 ? Math.round(validBrawlers.reduce((acc, b) => acc + b.hp, 0) / totalBrawlers) : 0;
  const tankiest = totalBrawlers > 0 ? [...validBrawlers].sort((a, b) => b.hp - a.hp)[0] : null;
  const uniqueModes = maps && Array.isArray(maps) ? [...new Set(maps.map(m => m.gameMode?.name))].filter(Boolean) : [];

  return (
    <div className="bg-slate-900/40 backdrop-blur-xl p-6 rounded-2xl border border-slate-800/60 shadow-2xl mb-10 max-w-6xl mx-auto">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-3">
        <span className="text-lg">📊</span>
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-cyan-400">
          Métricas Globales de las APIs
        </h3>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 hover:border-emerald-500/30 transition-all">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Brawlers Totales</p>
          <p className="text-3xl font-black mt-1 text-emerald-400">{totalBrawlers}</p>
        </div>

        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 hover:border-cyan-500/30 transition-all">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Salud Promedio</p>
          <p className="text-3xl font-black mt-1 text-cyan-400">{averageHp} <span className="text-xs font-normal text-slate-500">HP</span></p>
        </div>

        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 hover:border-amber-500/30 transition-all">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Mayor Tanque</p>
          <p className="text-sm font-extrabold mt-3 text-amber-400 truncate uppercase">
            {tankiest ? `${tankiest.name} (${tankiest.hp})` : 'N/A'}
          </p>
        </div>

        <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80 hover:border-purple-500/30 transition-all">
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">Modos Activos (API 2)</p>
          <p className="text-3xl font-black mt-1 text-purple-400">{uniqueModes.length}</p>
        </div>

      </div>
    </div>
  );
};

export default StatsPanel;