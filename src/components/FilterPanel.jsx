const FilterPanel = ({ search, setSearch, rarity, setRarity, brawlerClass, setBrawlerClass }) => {
  return (
    <div className="max-w-6xl mx-auto my-8 px-4">
      <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-blue-500/20 shadow-[0_0_30px_rgba(30,58,138,0.2)] grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Buscar */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-brawl-clean text-slate-300 uppercase tracking-wider flex items-center gap-1">
            🔍 Buscar Brawler:
          </label>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Escribe el nombre del brawler..."
            className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
          />
        </div>

        {/* Rareza */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-brawl-clean text-slate-300 uppercase tracking-wider flex items-center gap-1">
            ✨ Rareza:
          </label>
          <select
            value={rarity}
            onChange={(e) => setRarity(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-all"
          >
            <option value="">Todas las rarezas</option>
            <option value="Common">Common</option>
            <option value="Rare">Rare</option>
            <option value="Super Rare">Super Rare</option>
            <option value="Epic">Epic</option>
            <option value="Mythic">Mythic</option>
            <option value="Legendary">Legendary</option>
          </select>
        </div>

        {/* Clase */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-brawl-clean text-slate-300 uppercase tracking-wider flex items-center gap-1">
            ⚔️ Clase/Rol:
          </label>
          <select
            value={brawlerClass}
            onChange={(e) => setBrawlerClass(e.target.value)}
            className="w-full bg-slate-950/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-blue-500 transition-all"
          >
            <option value="">Todas las clases</option>
            <option value="Damage Dealer">Damage Dealer</option>
            <option value="Tank">Tank</option>
            <option value="Assassin">Assassin</option>
            <option value="Support">Support</option>
            <option value="Controller">Controller</option>
            <option value="Marksman">Marksman</option>
          </select>
        </div>

      </div>
    </div>
  );
};

export default FilterPanel;