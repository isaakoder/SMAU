function initializeFileUpload() {
  const fileInput = document.getElementById('kml-upload');
  if (!fileInput) return;

  fileInput.addEventListener('change', function(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {
      const kmlText = e.target.result;
      
      try {
        if (!appState.drawnItems) {
          throw new Error("La capa de dibujo no está inicializada.");
        }
        
        appState.drawnItems.clearLayers();

        // ▼▼▼ PASO INTERMEDIO CRÍTICO AÑADIDO ▼▼▼
        // Convertimos el texto plano en un objeto XML que el plugin puede leer.
        const kml = new DOMParser().parseFromString(kmlText, 'text/xml');

        // 1. Crear la capa KML pasándole el OBJETO XML, no el texto plano.
        const kmlLayer = new L.KML(kml);
        
        // 2. Añadir la nueva capa al grupo de dibujos.
        appState.drawnItems.addLayer(kmlLayer);
        
        // 3. Centrar el mapa en el polígono cargado.
        appState.leafletMap.fitBounds(kmlLayer.getBounds());
        
        alert('✅ ¡Archivo KML cargado exitosamente!');

      } catch (error) {
        console.error('Error al procesar el archivo KML con el plugin:', error);
        alert('Hubo un error al procesar el archivo. Asegúrate de que sea un KML válido.');
      } finally {
        fileInput.value = '';
      }
    };

    reader.readAsText(file);
  });
}