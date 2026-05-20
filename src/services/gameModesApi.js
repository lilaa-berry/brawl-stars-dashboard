const MAPS_API_URL = 'https://api.brawlapi.com/v1/maps';

export const getGameModes = async () => {
  try {
    const response = await fetch(MAPS_API_URL);
    if (!response.ok) throw new Error('Error al conectar con la API de Mapas');
    const data = await response.json();
    return data.list; // Nos devuelve los modos y mapas activos
  } catch (error) {
    console.error("Error en getGameModes:", error);
    return [];
  }
};