import { useState, useEffect } from 'react';
import { getBrawlers } from '../services/brawlersApi';
import { getGameModes } from '../services/gameModesApi';
import Navbar from '../components/Navbar';
import FilterPanel from '../components/FilterPanel';
import BrawlerCard from '../components/BrawlerCard';
import StatsPanel from '../components/StatsPanel';

const Home = () => {
  // Estados para almacenar los datos de las APIs
  const [brawlers, setBrawlers] = useState([]);
  const [maps, setMaps] = useState([]);
  const [loading, setLoading] = useState(true);

  // Estados para los filtros
  const [search, setSearch] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('');
  const [selectedClass, setSelectedClass] = useState('');

  // Llamada a las APIs al cargar el componente
  useEffect(() => {
    const fetchData = async () => {
      try {
        const brawlersData = await getBrawlers();
        const mapsData = await getGameModes();
        
        // Guardamos los datos si vienen en una propiedad 'data' o directamente como array
        setBrawlers(Array.isArray(brawlersData) ? brawlersData : brawlersData.data || []);
        setMaps(Array.isArray(mapsData) ? mapsData : mapsData.data || []);
      } catch (error) {
        console.error("Error al traer los datos de las APIs de Brawl Stars:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Lógica de Filtrado en tiempo real
  // Lógica de Filtrado robusta y adaptada a la API
  const filteredBrawlers = brawlers.filter((brawler) => {
    if (!brawler) return false;
    
    // 1. Filtrar por Nombre
    const matchesSearch = brawler.name?.toLowerCase().includes(search.toLowerCase());
    
    // 2. Filtrar por Rareza de manera segura
    const brawlerRarity = brawler.rarity?.name || '';
    const matchesRarity = selectedRarity === '' || 
      brawlerRarity.toLowerCase() === selectedRarity.toLowerCase();
    
    // 3. Filtrar por Clase/Rol de manera segura (Normalizado)
    const brawlerClass = brawler.class?.name || brawler.role || '';
    const matchesClass = selectedClass === '' || 
      brawlerClass.toLowerCase() === selectedClass.toLowerCase();

    return matchesSearch && matchesRarity && matchesClass;
  });

  return (
    <div className="min-h-screen pb-12">
      <Navbar />
      
      {/* Panel de estadísticas superiores */}
      <StatsPanel brawlers={brawlers} maps={maps} />
      
      {/* Control de Filtros */}
      <FilterPanel 
        search={search} 
        setSearch={setSearch}
        rarity={selectedRarity} 
        setRarity={setSelectedRarity}
        brawlerClass={selectedClass} 
        setBrawlerClass={setSelectedClass}
      />

      <main className="max-w-6xl mx-auto px-4">
        {/* Título de la sección con el conteo real */}
        <h2 className="text-2xl font-brawl text-white uppercase tracking-wide mb-6 flex items-center gap-2">
          ⚔️ Brawlers Encontrados ({filteredBrawlers.length})
        </h2>

        {/* Estado de carga */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-xl font-brawl text-amber-400 animate-pulse">CARGANDO DATOS DEL SERVIDOR...</p>
          </div>
        ) : (
          /* CUADRÍCULA ESTILO COMPETICIÓN */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBrawlers.map((brawler) => (
              <BrawlerCard key={brawler.id || brawler.name} brawler={brawler} />
            ))}
          </div>
        )}

        {/* Mensaje si no hay resultados */}
        {!loading && filteredBrawlers.length === 0 && (
          <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-dashed border-slate-800">
            <p className="text-slate-400 font-brawl uppercase">No se encontraron Brawlers con esos filtros 👾</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;