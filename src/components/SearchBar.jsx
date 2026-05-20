const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="w-full max-w-xl mx-auto mb-2">
      <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Buscar Brawler 🔍</label>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Escribe el nombre de un brawler (ej. Shelly, Leon)..."
        className="w-full px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100 transition-all shadow-sm"
      />
    </div>
  );
};

export default SearchBar;