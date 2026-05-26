// Definición de los 25 ítems del ISS con indicación de inversión
const itemsISS = [
  { texto: "Creo que mi pareja disfruta de nuestra vida sexual", invertido: false },
  { texto: "Mi vida sexual es muy excitante", invertido: false },
  { texto: "El sexo es divertido para mi pareja y para mí", invertido: false },
  { texto: "Creo que mi pareja se fija poco en mí salvo por el sexo que puedo dar", invertido: true },
  { texto: "Creo que el sexo es algo sucio y repugnante", invertido: true },
  { texto: "Mi vida sexual es monótona", invertido: true },
  { texto: "Cuando tenemos sexo, es demasiado apresurado y terminamos muy rápido", invertido: true },
  { texto: "Creo que a mi vida sexual le falta calidad", invertido: true },
  { texto: "Mi pareja es sexualmente muy excitante", invertido: false },
  { texto: "Disfruto de las técnicas sexuales que le gustan o utiliza mi pareja", invertido: false },
  { texto: "Creo que mi pareja exige demasiado sexo de mi parte", invertido: true },
  { texto: "Creo que el sexo es maravilloso", invertido: false },
  { texto: "Mi pareja insiste demasiado en el sexo", invertido: true },
  { texto: "Trato de evitar el contacto sexual con mi pareja", invertido: true },
  { texto: "Mi pareja es muy brusca o torpe cuando tenemos sexo", invertido: true },
  { texto: "Mi pareja es sexualmente maravillosa", invertido: false },
  { texto: "Creo que el sexo es una función normal de nuestra relación", invertido: false },
  { texto: "Mi pareja no quiere sexo cuando yo lo deseo", invertido: true },
  { texto: "Creo que nuestra vida sexual realmente aporta mucho a nuestra relación", invertido: false },
  { texto: "Mi pareja parece evitar el contacto sexual conmigo", invertido: true },
  { texto: "Para mí es sencillo excitarme sexualmente con mi pareja", invertido: false },
  { texto: "Creo que a mi pareja la complazco sexualmente", invertido: false },
  { texto: "Mi pareja es muy sensible a mis necesidades y deseos sexuales", invertido: false },
  { texto: "Mi pareja no me satisface sexualmente", invertido: true },
  { texto: "Creo que mi vida sexual es aburrida", invertido: true }
];

const opcionesISS = [
  "0 = Nunca",
  "1 = Muy pocas veces",
  "2 = Algunas veces",
  "3 = Casi siempre",
  "4 = Siempre"
];

// Construir todas las preguntas dinámicamente
function buildQuestions() {
  const container = document.getElementById('questions-container');
  container.innerHTML = '';
  
  itemsISS.forEach((item, idx) => {
    const numero = idx + 1;
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question';
    
    const textoConBadge = item.invertido 
      ? `${numero}. ${item.texto} <span class="inverted-badge">(I) Invertido</span>`
      : `${numero}. ${item.texto}`;
    
    questionDiv.innerHTML = `<h4>${textoConBadge}</h4>`;
    
    // Crear opciones 0-4
    for (let val = 0; val <= 4; val++) {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `q${numero}`;
      radio.value = val;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${opcionesISS[val]}`));
      questionDiv.appendChild(label);
    }
    
    container.appendChild(questionDiv);
  });
}

// Calcular puntuación total con inversión de ítems
function calcularPuntuacionTotal(formData) {
  let total = 0;
  const respuestas = [];
  
  for (let i = 1; i <= 25; i++) {
    const answer = formData.get(`q${i}`);
    if (!answer) return null;
    
    let valor = parseInt(answer);
    const item = itemsISS[i-1];
    
    // Invertir si es necesario (0→4, 1→3, 2→2, 3→1, 4→0)
    if (item.invertido) {
      valor = 4 - valor;
    }
    
    total += valor;
    respuestas.push({
      numero: i,
      texto: item.texto,
      original: parseInt(answer),
      invertido: item.invertido,
      puntajeFinal: valor,
      respuestaTexto: opcionesISS[parseInt(answer)]
    });
  }
  
  return { total, respuestas };
}

// Obtener nivel de satisfacción
function getNivelSatisfaccion(puntaje) {
  if (puntaje >= 80) return "Muy Alta Satisfacción Sexual";
  if (puntaje >= 65) return "Alta Satisfacción Sexual";
  if (puntaje >= 50) return "Satisfacción Sexual Moderada";
  if (puntaje >= 35) return "Baja Satisfacción Sexual";
  return "Muy Baja Satisfacción Sexual - Área de mejora prioritaria";
}

function getColorNivel(puntaje) {
  if (puntaje >= 80) return "#1b8c6b";
  if (puntaje >= 65) return "#2d6a4f";
  if (puntaje >= 50) return "#f4a261";
  if (puntaje >= 35) return "#e76f51";
  return "#e63946";
}

function getInterpretacion(puntaje, nivel) {
  let interpretacion = `📊 Puntuación total: ${puntaje} / 100\n`;
  interpretacion += `🎯 Nivel: ${nivel}\n\n`;
  
  if (puntaje >= 65) {
    interpretacion += "✅ Excelente nivel de satisfacción sexual. Disfrutas de una vida sexual plena y satisfactoria con tu pareja. Sigue fortaleciendo la comunicación y la intimidad.\n\n";
  } else if (puntaje >= 50) {
    interpretacion += "📈 Satisfacción sexual moderada. Hay aspectos positivos, pero también áreas que podrían mejorarse. Te recomendamos abrir espacios de diálogo con tu pareja sobre deseos y necesidades.\n\n";
  } else if (puntaje >= 35) {
    interpretacion += "⚠️ Nivel bajo de satisfacción sexual. Es importante identificar las causas: falta de comunicación, rutina, diferencias en el deseo o problemas emocionales. Considera buscar orientación profesional.\n\n";
  } else {
    interpretacion += "❗ Nivel muy bajo de satisfacción sexual. Esto puede afectar otros aspectos de la relación. Te recomendamos encarecidamente buscar terapia de pareja o sexológica para trabajar estos aspectos.\n\n";
  }
  
  interpretacion += "💡 Recuerda: La satisfacción sexual es un componente importante del bienestar de la pareja. La comunicación abierta y respetuosa es clave para mejorarla.";
  
  return interpretacion;
}

// Evento principal
document.getElementById('submit-btn').addEventListener('click', function () {
  const form = document.getElementById('iss-test');
  const formData = new FormData(form);
  
  // Validar nombre
  const userName = document.getElementById('user-name').value.trim();
  if (!userName) {
    alert('⚠️ Por favor, introduce tu nombre completo.');
    return;
  }
  
  // Validar que todas las preguntas estén respondidas
  let allAnswered = true;
  for (let i = 1; i <= 25; i++) {
    if (!formData.get(`q${i}`)) {
      allAnswered = false;
      break;
    }
  }
  
  if (!allAnswered) {
    alert('⚠️ Por favor, responde todas las 25 preguntas.');
    return;
  }
  
  // Calcular puntuación
  const resultado = calcularPuntuacionTotal(formData);
  if (!resultado) return;
  
  const puntajeTotal = resultado.total;
  const nivel = getNivelSatisfaccion(puntajeTotal);
  const interpretacion = getInterpretacion(puntajeTotal, nivel);
  const colorNivel = getColorNivel(puntajeTotal);
  
  // Fecha y hora
  const now = new Date();
  const formattedDate = `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;
  
  // Generar PDF
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  // Título y datos del paciente
  doc.setFontSize(18);
  doc.setTextColor(27, 78, 63);
  doc.text('Índice de Satisfacción Sexual (ISS)', 10, 15);
  doc.setFontSize(11);
  doc.setTextColor(80, 80, 80);
  doc.text('Hudson, Harrison & Crosscup (1981) · Versión española validada', 10, 23);
  doc.text(`Psicologuiando RD`, 10, 30);
  doc.text(`Nombre: ${userName}`, 10, 40);
  doc.text(`Fecha: ${formattedDate}`, 10, 47);
  
  // Resultado principal destacado
  doc.setFontSize(14);
  doc.setTextColor(27, 78, 63);
  doc.text(`Puntuación total: ${puntajeTotal} / 100`, 10, 58);
  doc.setFontSize(12);
  doc.setTextColor(parseInt(colorNivel.slice(1,3),16), parseInt(colorNivel.slice(3,5),16), parseInt(colorNivel.slice(5,7),16));
  doc.text(`Nivel: ${nivel}`, 10, 67);
  
  // Interpretación
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  let yOffset = 80;
  const lineasInterpretacion = interpretacion.split('\n');
  for (const linea of lineasInterpretacion) {
    if (yOffset > 270) {
      doc.addPage();
      yOffset = 20;
    }
    doc.text(linea, 10, yOffset);
    yOffset += 6;
  }
  
  yOffset += 5;
  
  // Detalle de respuestas por ítem
  doc.setFontSize(10);
  doc.setTextColor(27, 78, 63);
  doc.text('📋 Detalle de respuestas:', 10, yOffset);
  yOffset += 7;
  
  for (const r of resultado.respuestas) {
    if (yOffset > 280) {
      doc.addPage();
      yOffset = 20;
    }
    const indicadorInvertido = r.invertido ? ' (invertido)' : '';
    const textoItem = `${r.numero}. ${r.texto.substring(0, 55)} → ${r.respuestaTexto} → Puntaje final: ${r.puntajeFinal}${indicadorInvertido}`;
    doc.text(textoItem, 12, yOffset);
    yOffset += 5;
  }
  
  // Guardar PDF
  const pdfBlob = doc.output('blob');
  const pdfUrl = URL.createObjectURL(pdfBlob);
  
  // Crear botones de acción
  const downloadButton = document.createElement('button');
  downloadButton.textContent = '📥 Descargar PDF';
  downloadButton.style.marginTop = '10px';
  downloadButton.style.marginLeft = '30px';
  downloadButton.style.width = 'calc(100% - 60px)';
  downloadButton.style.backgroundColor = '#2d6a4f';
  
  const emailButton = document.createElement('button');
  emailButton.textContent = '📧 Enviar por Correo Electrónico';
  emailButton.style.marginTop = '10px';
  emailButton.style.marginBottom = '30px';
  emailButton.style.marginLeft = '30px';
  emailButton.style.width = 'calc(100% - 60px)';
  
  // Remover botones anteriores
  const existingDownload = document.querySelector('.download-btn-custom');
  const existingEmail = document.querySelector('.email-btn-custom');
  if (existingDownload) existingDownload.remove();
  if (existingEmail) existingEmail.remove();
  
  downloadButton.classList.add('download-btn-custom');
  emailButton.classList.add('email-btn-custom');
  
  const originalButton = document.getElementById('submit-btn');
  originalButton.insertAdjacentElement('afterend', downloadButton);
  downloadButton.insertAdjacentElement('afterend', emailButton);
  originalButton.style.display = 'none';
  
  // Descargar PDF
  downloadButton.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = pdfUrl;
    a.download = `ISS_Satisfaccion_Sexual_${userName.replace(/\s+/g, '_')}.pdf`;
    a.click();
    alert('✅ PDF descargado correctamente.');
  });
  
  // Enviar por correo
  emailButton.addEventListener('click', () => {
    const subject = encodeURIComponent(`Resultado Índice de Satisfacción Sexual (ISS) - ${userName}`);
    const body = encodeURIComponent(
      `Hola,\n\nAdjunto encontrarás los resultados del Índice de Satisfacción Sexual (ISS).\n\n` +
      `Nombre: ${userName}\n` +
      `Fecha: ${formattedDate}\n\n` +
      `Puntuación total: ${puntajeTotal} / 100\n` +
      `Nivel: ${nivel}\n\n` +
      `${interpretacion}\n\n` +
      `El PDF con el informe completo ha sido generado. Por favor, adjúntalo a este correo.\n\n` +
      `Saludos cordiales,\n${userName}`
    );
    window.location.href = `mailto:psicologuiandord@gmail.com?subject=${subject}&body=${body}`;
    alert('📧 Se abrirá tu cliente de correo. Adjunta el PDF descargado manualmente.');
  });
  
  alert(`✅ Test completado.\n\nPuntuación: ${puntajeTotal}/100\n${nivel}`);
});

// Inicializar
window.addEventListener('DOMContentLoaded', () => {
  buildQuestions();
});