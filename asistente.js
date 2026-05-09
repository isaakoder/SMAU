function initializeAIAssistant() {
  const assistantToggle = document.getElementById('assistantToggle');
  const assistantPanel = document.getElementById('assistantPanel');
  const assistantClose = document.getElementById('assistantClose');
  const assistantForm = document.getElementById('assistantForm');
  const assistantInput = document.getElementById('assistantInput');
  
  if (assistantToggle) {
    assistantToggle.addEventListener('click', toggleAssistant);
  }
  
  if (assistantClose) {
    assistantClose.addEventListener('click', closeAssistant);
  }
  
  if (assistantForm) {
    assistantForm.addEventListener('submit', handleAssistantMessage);
  }
  
  // Cerrar con Escape
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && appState.assistantOpen) {
      closeAssistant();
    }
  });
}

function toggleAssistant() {
  const assistantPanel = document.getElementById('assistantPanel');
  if (!assistantPanel) return;
  
  if (appState.assistantOpen) {
    closeAssistant();
  } else {
    openAssistant();
  }
}

function openAssistant() {
  const assistantPanel = document.getElementById('assistantPanel');
  const assistantInput = document.getElementById('assistantInput');
  
  if (assistantPanel) {
    assistantPanel.classList.remove('hidden');
    appState.assistantOpen = true;
    
    if (assistantInput) {
      setTimeout(() => assistantInput.focus(), 100);
    }
  }
}

function closeAssistant() {
  const assistantPanel = document.getElementById('assistantPanel');
  
  if (assistantPanel) {
    assistantPanel.classList.add('hidden');
    appState.assistantOpen = false;
  }
}

function handleAssistantMessage(event) {
  event.preventDefault();
  
  const assistantInput = document.getElementById('assistantInput');
  if (!assistantInput) return;
  
  const message = assistantInput.value.trim();
  if (!message) return;
  
  // Agregar mensaje del usuario
  addMessageToChat(message, 'user');
  
  // Limpiar input
  assistantInput.value = '';
  
  // Simular respuesta del asistente
  setTimeout(() => {
    const response = generateAIResponse(message);
    addMessageToChat(response, 'bot');
  }, 1000);
}

function addMessageToChat(message, sender) {
  const messagesContainer = document.getElementById('assistantMessages');
  if (!messagesContainer) return;
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `ai-message ai-message--${sender}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'ai-message__content';
  contentDiv.textContent = message;
  
  messageDiv.appendChild(contentDiv);
  messagesContainer.appendChild(messageDiv);
  
  // Scroll al final
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function generateAIResponse(userMessage) {
  // TODO: Conectar con API de OpenAI en el futuro
  // const response = await fetch('/api/chat', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ message: userMessage })
  // });
  
  const responses = [
    '[En desarrollo ⚙️] Esta función estará disponible próximamente. Actualmente estoy siendo configurado para ayudarte con análisis ambientales.',
    '[En desarrollo ⚙️] Pronto podré ayudarte con interpretación de datos NDVI, análisis de temperatura y generación de reportes.',
    '[En desarrollo ⚙️] Mi conexión con servicios de IA está siendo implementada. ¡Regresa pronto para obtener respuestas inteligentes!',
    '[En desarrollo ⚙️] Estoy aprendiendo sobre León, Guanajuato y sus datos ambientales. La funcionalidad completa estará lista pronto.'
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}

// TODO: Función para conectar con OpenAI API (implementar en el futuro)
async function sendToAI(message) {
  // Esta función se implementará cuando se conecte con el backend
  // return await fetch('/api/openai', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     'Authorization': `Bearer ${API_KEY}`
  //   },
  //   body: JSON.stringify({
  //     model: 'gpt-3.5-turbo',
  //     messages: [
  //       {
  //         role: 'system',
  //         content: 'Eres un asistente experto en monitoreo ambiental urbano especializado en León, Guanajuato.'
  //       },
  //       {
  //         role: 'user',
  //         content: message
  //       }
  //     ]
  //   })
  // });
  
  console.log('TODO: Implementar conexión con OpenAI API');
}