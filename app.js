// Constantes de la aplicación
const CONSTANTS = {
   centerCoords: { lat: 21.12908, lng: -101.67374 },
  ndvi_demo_url: "https://eoimages.gsfc.nasa.gov/images/imagerecords/148000/148417/s2_ndvi_leon_mexico_20250710_lrg.jpg",
  themeDefault: "system",
  sentinel_wms: "https://services.sentinel-hub.com/ogc/wms/f9d11e93-31f7-4e3d-9c80-2b04d15d7c2f",
  osm_tiles: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  limit_temp: 29.5,

  // ▼▼▼ LÍNEAS AÑADIDAS ▼▼▼
  nasa_gibs_wms: "https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi",
  ndvi_layer_name: "MODIS_Terra_NDVI_8Day" // Capa de ejemplo popular de NDVI
};

// Datos de la aplicación
const appData = {
  temperaturas_historicas: [
    {"mes": "Ene 2024", "temp": 18.2, "maxima": 25.1, "minima": 12.3},
    {"mes": "Feb 2024", "temp": 20.5, "maxima": 27.8, "minima": 14.2},
    {"mes": "Mar 2024", "temp": 23.1, "maxima": 29.4, "minima": 16.8},
    {"mes": "Abr 2024", "temp": 25.8, "maxima": 31.2, "minima": 19.4},
    {"mes": "May 2024", "temp": 27.3, "maxima": 32.8, "minima": 21.7},
    {"mes": "Jun 2024", "temp": 28.9, "maxima": 34.5, "minima": 23.2},
    {"mes": "Jul 2024", "temp": 29.8, "maxima": 35.1, "minima": 24.4},
    {"mes": "Ago 2024", "temp": 30.2, "maxima": 35.6, "minima": 24.8},
    {"mes": "Sep 2024", "temp": 28.7, "maxima": 34.2, "minima": 23.1},
    {"mes": "Oct 2024", "temp": 26.4, "maxima": 31.8, "minima": 20.9},
    {"mes": "Nov 2024", "temp": 23.1, "maxima": 28.5, "minima": 17.6},
    {"mes": "Dic 2024", "temp": 19.8, "maxima": 26.2, "minima": 13.4}
  ],
  imagenes_carrusel: [
    {"fecha": "Enero 2020", "descripcion": "Estado inicial de la zona urbana de León", "imagen": "/img/imagen1.jpg"},
    {"fecha": "Enero 2021", "descripcion": "Desarrollo de áreas verdes", "imagen": "/img/imagen2.jpg"},
    {"fecha": "Enero 2022", "descripcion": "Expansión urbana moderada", "imagen": "/img/imagen3.jpg"},
    {"fecha": "Enero 2023", "descripcion": "Incremento de vegetación urbana", "imagen": "/img/imagen4.jpg"},
    {"fecha": "Enero 2024", "descripcion": "Estado actual optimizado", "imagen": "/img/imagen5.jpg"},
    {"fecha": "Proyección 2025", "descripcion": "Desarrollo urbano sostenible planificado", "imagen": "/img/imagen6.jpg"}
  ]
};

// CÓDIGO CORREGIDO
const appState = {
  currentTab: 'ndvi',
  currentTheme: 'system',
  currentCarouselIndex: 0,
  carouselAutoPlay: false,
  carouselInterval: null,
  temperatureChart: null,
  leafletMap: null,
  drawnItems: null, // <--- ¡ESTA ES LA LÍNEA QUE ARREGLA TODO!
  uploadedImages: {
    image1: null,
    image2: null
  },
  googleDriveAuth: false,
  driveUploadedFiles: { initial: null, final: null }, 
  ndviResults: {
    gain: 12.3,
    loss: 8.7,
    ndviInitial: 0.45,
    ndviFinal: 0.52
  },
  assistantOpen: false
};

// Inicialización de la aplicación
document.addEventListener('DOMContentLoaded', function() {
  initializeTheme();
  initializeTabs();
  //initializeTemperatureChart();
  //initializeNDVI();
  //initializeCarousel();
  initializeAIAssistant();
  initializeFileUpload(); 
  //initializeMap();        
});


let mapInitialized = false;
let chartInitialized = false;     // <--- AÑADE ESTA LÍNEA
let carouselInitialized = false; 
// EN app.js - REEMPLAZA TU FUNCIÓN initializeTabs POR ESTA

function initializeTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');

      contents.forEach(content => {
        content.classList.remove('active');
        if (content.id === targetTab) {
          content.classList.add('active');
        }
      });

      appState.currentTab = targetTab;

      // --- LÓGICA DE INICIALIZACIÓN DIFERIDA ---

      // Lógica para el MAPA
      if (targetTab === 'mapa') {
        if (!mapInitialized) {
          initializeMap();
          mapInitialized = true;
        } else {
          setTimeout(() => appState.leafletMap.invalidateSize(), 100);
        }
      }

      // Lógica para la GRÁFICA DE TEMPERATURA
      if (targetTab === 'temperatura') {
        if (!chartInitialized) {
          initializeTemperatureChart();
          chartInitialized = true;
        } else {
          setTimeout(() => appState.temperatureChart.resize(), 100);
        }
      }

      // Lógica para el CARRUSEL
      if (targetTab === 'carrusel' && !carouselInitialized) {
        initializeCarousel();
        carouselInitialized = true;
      }
    });
  });
}

// EN app.js - REEMPLAZA LA FUNCIÓN ANTERIOR CON ESTA

function initializeNDVI() {
  // Función auxiliar para configurar cada área de carga
  const setupUploadArea = (inputId, previewId, dateId, uploadBtnId, carpeta, imageKey) => {
    const fileInput = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    const dateField = document.getElementById(dateId);
    const uploadBtn = document.getElementById(uploadBtnId);
    const uploadArea = fileInput.closest('.upload-area');
    let selectedFile = null;

    fileInput.addEventListener('change', (event) => {
      if (!event.target.files || !event.target.files[0]) return;

      selectedFile = event.target.files[0];

      // 1. Mostrar vista previa de la imagen (usa la función de index.html)
      const imageURL = URL.createObjectURL(selectedFile);
      showImagePreview(preview, uploadArea, imageURL);

      // 2. Extraer fecha del nombre del archivo (usa la función de index.html)
      dateField.value = extractDateFromFilename(selectedFile.name);

      // 3. Guardar imagen para el análisis NDVI (lógica de app.js)
      appState.uploadedImages[imageKey] = imageURL;

      // 4. Habilitar el botón de "Subir a Firebase"
      uploadBtn.disabled = false;
    });

    uploadBtn.addEventListener('click', () => {
      if (!selectedFile) {
        alert('Por favor, selecciona una imagen primero.');
        return;
      }
      // 5. Subir a Firebase al hacer clic (usa la función de index.html)
      subirAFirebase(inputId, selectedFile, carpeta);
    });
  };

  // Configurar las dos áreas de carga
  setupUploadArea('file1', 'preview1', 'date1', 'uploadToFirebase1', 'a', 'image1');
  setupUploadArea('file2', 'preview2', 'date2', 'uploadToFirebase2', 'b', 'image2');
}

function handleImageUpload(event, imageKey, uploadArea) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      appState.uploadedImages[imageKey] = e.target.result;
      
      // Actualizar UI
      uploadArea.innerHTML = `
        <div class="upload-success">
          <span class="upload-icon">✅</span>
          <p>Imagen cargada: ${file.name}</p>
        </div>
      `;
      uploadArea.classList.add('has-image');
      
      // Activar botón si ambas imágenes están cargadas
      checkProcessButton();
    };
    reader.readAsDataURL(file);
  }
}

function checkProcessButton() {
  const processBtn = document.getElementById('processBtn');
  const hasImage1 = appState.uploadedImages.image1 !== null;
  const hasImage2 = appState.uploadedImages.image2 !== null;
  
  processBtn.disabled = !(hasImage1 && hasImage2);
}

function processNDVI() {
  const processBtn = document.getElementById('processBtn');
  const processText = document.getElementById('processText');
  const loadingSpinner = document.getElementById('loadingSpinner');
  const resultsSection = document.getElementById('ndviResults');

  // Mostrar estado de carga
  processBtn.disabled = true;
  processText.textContent = 'Procesando análisis NDVI...';
  loadingSpinner.classList.remove('hidden');

  // Simular procesamiento
  setTimeout(() => {
    // Generar resultados aleatorios
    appState.ndviResults = {
      gain: (Math.random() * 20 + 5).toFixed(1),
      loss: (Math.random() * 15 + 3).toFixed(1),
      ndviInitial: (Math.random() * 0.3 + 0.3).toFixed(2),
      ndviFinal: (Math.random() * 0.3 + 0.4).toFixed(2)
    };

    // Actualizar UI con resultados
    document.getElementById('gainPercentage').textContent = `+${appState.ndviResults.gain}%`;
    document.getElementById('lossPercentage').textContent = `-${appState.ndviResults.loss}%`;
    document.getElementById('ndviInitial').textContent = appState.ndviResults.ndviInitial;
    document.getElementById('ndviFinal').textContent = appState.ndviResults.ndviFinal;

    // Mostrar resultados
    resultsSection.classList.remove('hidden');

    // Restaurar botón
    processBtn.disabled = false;
    processText.textContent = 'Analizar Cambios NDVI';
    loadingSpinner.classList.add('hidden');

    // Scroll a resultados
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    // Actualizar datos del reporte
    updateReportData();
  }, 3000);
}