// ===================================
// MÓDULO DE GESTIÓN DE IMÁGENES SIN FIREBASE
// ===================================

// Inicialización del módulo de imágenes
function initializeImageModule() {
  setupImageHandlers();
}

// Configurar manejadores de eventos para las imágenes
function setupImageHandlers() {
  const file1Input = document.getElementById('file1');
  const file2Input = document.getElementById('file2');

  if (file1Input) {
    file1Input.addEventListener('change', function(e) {
      handleImageUpload(e, 'image1', 'upload1', 'preview1', null, 'date1');
    });
  }

  if (file2Input) {
    file2Input.addEventListener('change', function(e) {
      handleImageUpload(e, 'image2', 'upload2', 'preview2', null, 'date2');
    });
  }
}

// Manejar carga de imágenes
function handleImageUpload(event, imageKey, uploadAreaId, previewId, uploadBtnId, dateInputId) {
  const file = event.target.files[0];
  if (!file) return;

  const uploadArea = document.getElementById(uploadAreaId);
  const preview = document.getElementById(previewId);
  const dateInput = document.getElementById(dateInputId);

  // Validar tipo de archivo
  if (!file.type.startsWith('image/')) {
    showError(uploadAreaId, 'Por favor selecciona un archivo de imagen válido.');
    return;
  }

  // Guardar archivo en estado global
  if (window.appState) {
    window.appState.uploadedFiles[imageKey === 'image1' ? 'file1' : 'file2'] = file;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    // Guardar imagen en estado global
    if (window.appState) {
      window.appState.uploadedImages[imageKey] = e.target.result;
    }

    // Mostrar preview
    showImagePreview(preview, uploadArea, e.target.result);

    // Extraer fecha del nombre del archivo
    extractDateFromFilename(file.name, dateInput);

    // Nota: No se habilita botón de subida pues ya no hay subida Firebase
  };

  reader.onerror = function() {
    showError(uploadAreaId, 'Error al leer el archivo.');
  };

  reader.readAsDataURL(file);
}

// Mostrar preview de imagen
function showImagePreview(preview, uploadArea, imageSrc) {
  if (preview) {
    preview.src = imageSrc;
    preview.style.display = 'block';

    // Ocultar placeholder
    const placeholder = uploadArea.querySelector('.upload-placeholder');
    if (placeholder) {
      placeholder.style.display = 'none';
    }

    uploadArea.classList.add('has-image');
  }
}

// Extraer fecha del nombre del archivo
function extractDateFromFilename(filename, dateInput) {
  const regex = /(\d{4})[-_]?(\d{2})[-_]?(\d{2})/;
  const match = filename.match(regex);

  if (match && dateInput) {
    dateInput.value = `${match[1]}-${match[2]}-${match[3]}`;
  } else if (dateInput) {
    dateInput.value = 'undefined';
  }
}

// Mostrar mensaje de error
function showError(elementId, message) {
  const errorElem = document.getElementById(elementId);
  if (errorElem) {
    errorElem.textContent = message;
    errorElem.className = 'error-message show';

    // Ocultar error después de 5 segundos
    setTimeout(() => {
      errorElem.textContent = '';
      errorElem.className = 'error-message';
    }, 5000);
  }
  console.error(message);
}

// Limpiar preview de imagen
function clearImagePreview(previewId, uploadAreaId) {
  const preview = document.getElementById(previewId);
  const uploadArea = document.getElementById(uploadAreaId);

  if (preview) {
    preview.style.display = 'none';
    preview.src = '';
  }

  if (uploadArea) {
    uploadArea.classList.remove('has-image');
    const placeholder = uploadArea.querySelector('.upload-placeholder');
    if (placeholder) {
      placeholder.style.display = 'block';
    }
  }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Esperar un poco para que otros scripts se carguen primero
  setTimeout(initializeImageModule, 100);
});

// Exponer funciones necesarias
window.ImageModule = {
  initializeImageModule,
  handleImageUpload,
  clearImagePreview,
  extractDateFromFilename,
  showError,
  showImagePreview
};