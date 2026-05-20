const Navbar = () => {
  return (
    <nav className="w-full text-center py-6 px-4 bg-slate-950/40 backdrop-blur-md border-b border-slate-800/60 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-2">
        {/* Icono de corona o logo similar al de Brawl */}
        <div className="text-5xl drop-shadow-[0_0_15px_rgba(234,179,8,0.5)] animate-bounce duration-1000">
          👑
        </div>
        <h1 className="text-4xl md:text-5xl font-brawl text-amber-400 uppercase tracking-wider">
          BRAWL STARS API
        </h1>
        <p className="text-sm font-brawl text-slate-300 uppercase tracking-widest mt-1">
          Proyecto Fiverr 2027 🚀
        </p>
      </div>
    </nav>
  );
};

export default Navbar;