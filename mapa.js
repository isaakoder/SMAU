// EN mapa.js
function initializeMap() {
  if (appState.leafletMap) return;
  
  try {
    // --- 1. Definir la capa base de OpenStreetMap ---
    const osmLayer = L.tileLayer(CONSTANTS.osm_tiles, {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    });

    // --- 2. Definir la capa NDVI con opacidad completa (para su vista individual) ---
    const nasaNdviLayer = L.tileLayer.wms(CONSTANTS.nasa_gibs_wms, {
      layers: CONSTANTS.ndvi_layer_name,
      format: 'image/jpeg',
      transparent: true,
      attribution: 'NASA GIBS'
    });
    
    // ▼▼▼ CAMBIO CLAVE ▼▼▼
    // --- 3. Crear una COPIA de la capa NDVI pero con opacidad reducida ---
    const nasaNdviLayerTransparent = L.tileLayer.wms(CONSTANTS.nasa_gibs_wms, {
      layers: CONSTANTS.ndvi_layer_name,
      format: 'image/jpeg',
      transparent: true,
      attribution: 'NASA GIBS',
      opacity: 0.6 // ¡Esta es la línea que lo hace semitransparente!
    });
    
    // --- 4. Crear la capa híbrida usando la versión TRANSPARENTE del NDVI ---
    const hybridLayer = L.layerGroup([osmLayer, nasaNdviLayerTransparent]);

    // --- 5. Organizar las tres opciones para el control ---
    const baseMaps = {
      "🗺️ OpenStreetMap": osmLayer,
      "🛰️ NASA NDVI": nasaNdviLayer, // Se usa la capa opaca original
      " layered view": hybridLayer // Se usa la capa híbrida
    };

    // --- 6. Crear el mapa y añadir la capa por defecto ---
    appState.leafletMap = L.map('leafletMap', {
      center: [CONSTANTS.centerCoords.lat, CONSTANTS.centerCoords.lng],
      zoom: 12,
      layers: [osmLayer] 
    });

    // --- 7. Añadir el control de capas con las tres opciones ---
    L.control.layers(baseMaps).addTo(appState.leafletMap);

    // --- 8. Mantener la funcionalidad de dibujo (sin cambios aquí) ---
    appState.drawnItems = new L.FeatureGroup();
    appState.leafletMap.addLayer(appState.drawnItems);

    const drawControl = new L.Control.Draw({
      edit: { featureGroup: appState.drawnItems, remove: true },
      draw: {
        polygon: {
          allowIntersection: false,
          shapeOptions: { color: '#B4413C' }
        },
        polyline: false, rectangle: false, circle: false, marker: false, circlemarker: false
      }
    });
    appState.leafletMap.addControl(drawControl);

    appState.leafletMap.on(L.Draw.Event.CREATED, function (event) {
      const layer = event.layer;
      appState.drawnItems.clearLayers();
      appState.drawnItems.addLayer(layer);
      console.log("Polígono creado (GeoJSON):", JSON.stringify(layer.toGeoJSON()));
      alert("¡Polígono creado! Revisa la consola (F12) para ver sus coordenadas.");
    });

    const drawZoneBtn = document.getElementById('drawZoneBtn');
    if(drawZoneBtn) {
      drawZoneBtn.addEventListener('click', () => new L.Draw.Polygon(appState.leafletMap, drawControl.options.draw.polygon).enable());
    }

    console.log('Mapa inicializado correctamente con capa híbrida semitransparente.');
  } catch (error) {
    console.error('Error al inicializar el mapa:', error);
  }
}