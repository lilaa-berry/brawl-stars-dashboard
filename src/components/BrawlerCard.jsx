

const BrawlerCard = ({ brawler }) => {
  if (!brawler) return null;

  // Evaluamos de forma segura las propiedades que vienen de la API
  const name = brawler.name || 'Unknown';
  const rarity = brawler.rarity?.name || 'Common';
  const brawlerClass = brawler.class?.name || brawler.role || 'Unknown';
  const hp = brawler.hp || brawler.health || 0;
  const imageUrl = brawler.imageUrl || 'https://via.placeholder.com/150';

  return (
    <div className="bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-4 flex gap-4 relative overflow-hidden hover:border-purple-500/50 transition-all duration-300 group">
      
      {/* Mini-badge de Rareza en la esquina superior derecha */}
      <span className="absolute top-3 right-3 bg-purple-600 text-[10px] font-brawl-clean uppercase px-2.5 py-1 rounded-full text-white tracking-wider shadow-lg">
        {rarity}
      </span>

      {/* Contenedor de la Imagen del Brawler */}
      <div className="w-24 h-24 bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex-shrink-0 relative group-hover:border-purple-500/30 transition-colors">
        <img 
          src={imageUrl} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Contenedor de la Información */}
      <div className="flex flex-col justify-center flex-1 min-w-0">
        {/* Nombre del Brawler (Usa la fuente con borde intermedio) */}
        <h3 className="text-xl font-brawl-sub text-white uppercase tracking-wide truncate mb-2">
          {name}
        </h3>

        {/* Rejilla de Atributos */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
          <div>
            <p className="text-slate-400 font-medium uppercase text-[10px] tracking-wider">Clase</p>
            {/* Texto limpio y legible sin bordes negros que lo manchen */}
            <p className="text-slate-200 font-brawl-clean uppercase text-sm flex items-center gap-1">
              🛡️ {brawlerClass}
            </p>
          </div>

          <div>
            <p className="text-slate-400 font-medium uppercase text-[10px] tracking-wider">Vida Base</p>
            {/* El número ahora se leerá perfecto */}
            <p className="text-red-400 font-brawl-clean text-sm flex items-center gap-1">
              ❤️ {hp}
            </p>
          </div>

          <div>
            <p className="text-slate-400 font-medium uppercase text-[10px] tracking-wider">Rango</p>
            <p className="text-amber-400 font-brawl-clean text-xs uppercase tracking-wide">
              ⭐ MAX
            </p>
          </div>

          <div>
            <p className="text-slate-400 font-medium uppercase text-[10px] tracking-wider">Fuerza</p>
            <p className="text-cyan-400 font-brawl-clean text-xs uppercase tracking-wide">
              ⚡ MAX
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrawlerCard;