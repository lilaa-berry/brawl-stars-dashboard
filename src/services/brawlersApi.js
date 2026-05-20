const BRAWL_API_URL = 'https://api.brawlapi.com/v1/brawlers';

export const getBrawlers = async () => {
  try {
    const response = await fetch(BRAWL_API_URL);
    if (!response.ok) throw new Error('Error al conectar con la API de Brawlers');
    const data = await response.json();
    return data.list; // Nos devuelve el array con todos los personajes
  } catch (error) {
    console.error("Error en getBrawlers:", error);
    return [];
  }
};