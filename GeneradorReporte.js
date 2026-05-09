// --- SCRIPT PARA MOSTRAR UN PDF EXISTENTE ---

document.addEventListener('DOMContentLoaded', function() {
  
  // Elementos principales
  const showReportBtn = document.getElementById('generatePdfBtn');
  const modal = document.getElementById('pdf-modal');
  const closeBtn = document.getElementById('pdf-close-btn');
  const pdfViewer = document.getElementById('pdf-viewer');

  // 1. Cuando el usuario hace clic en el botón principal...
  if (showReportBtn) {
    showReportBtn.addEventListener('click', function() {
      // ...le decimos al visor del modal que cargue tu archivo PDF.
      pdfViewer.src = '/vista.pdf';
      
      // ...y mostramos el modal.
      modal.classList.remove('hidden');
    });
  }

  // 2. Cuando el usuario hace clic en el botón de cerrar...
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      // ...ocultamos el modal.
      modal.classList.add('hidden');
    });
  }
});