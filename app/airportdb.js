// airportdb.js - Integration with airportdb.io API
// API Key for airportdb.io
const AIRPORTDB_API_KEY = '88cf7e802442f5442101fa3bcba1aa983996c46aed4502b57350c24515da2382c39cb3f3ae8a19a4f4e50480f3ca5387';
const AIRPORTDB_BASE_URL = 'https://api.airportdb.io/v1';

// Fetch runway data from airportdb.io
// Accepts both ICAO (4 letters) and IATA (3 letters)
async function fetchRunwaysFromAirportDB(code) {
  try {
    code = (code || '').trim().toUpperCase();
    if (!code) return null;
    
    // Try ICAO first (4 letters)
    let url = `${AIRPORTDB_BASE_URL}/airports?icao=${code}&apiToken=${AIRPORTDB_API_KEY}`;
    
    console.log('Fetching from AirportDB with URL:', url);
    let response = await fetch(url);
    
    if (response.ok) {
      const data = await response.json();
      if (data && data.length > 0 && data[0].runways && data[0].runways.length > 0) {
        console.log('AirportDB Data:', data[0]);
        return formatAirportDBResponse(data[0]);
      }
    }
    
    // If ICAO didn't work or had no runways, try IATA (3 letters)
    if (code.length === 4) {
      const iataCode = code.substring(1); // Extract last 3 letters
      url = `${AIRPORTDB_BASE_URL}/airports?iata=${iataCode}&apiToken=${AIRPORTDB_API_KEY}`;
      
      console.log('Trying IATA fallback:', url);
      response = await fetch(url);
      
      if (response.ok) {
        const data = await response.json();
        if (data && data.length > 0 && data[0].runways && data[0].runways.length > 0) {
          console.log('AirportDB Data (IATA):', data[0]);
          return formatAirportDBResponse(data[0]);
        }
      }
    }
    
    console.log('No runway data from AirportDB for', code);
    return null;
  } catch (err) {
    console.error('Error fetching from AirportDB:', err);
    return null;
  }
}

// Format response from AirportDB
function formatAirportDBResponse(airport) {
  return {
    id: airport.id,
    icao: airport.icao,
    iata: airport.iata,
    name: airport.name,
    elevation_ft: airport.elevation_ft,
    latitude: airport.latitude,
    longitude: airport.longitude,
    runways: airport.runways || []
  };
}

// Format runway data from AirportDB
function formatAirportDBRunways(airport) {
  if (!airport || !airport.runways) return [];
  
  return airport.runways.map(rwy => ({
    id: rwy.id,
    ident: rwy.ident,
    length_ft: rwy.length_ft,
    width_ft: rwy.width_ft,
    surface: rwy.surface,
    le_ident: rwy.le_ident,
    le_heading: rwy.le_heading_degT || 0,
    he_ident: rwy.he_ident,
    he_heading: rwy.he_heading_degT || 0,
    lighted: rwy.lighted,
    closed: rwy.closed
  }));
}

// Export functions
window.AirportDB = {
  fetchRunwaysFromAirportDB,
  formatAirportDBRunways,
  API_KEY: AIRPORTDB_API_KEY
};
