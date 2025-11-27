// Preguntas por grupo de edad basadas en habilidades motoras clave
const questions = {
    '0-2': [
        '¿El bebé se sienta sin apoyo de las manos?',
        '¿El bebé se arrastra sobre manos y rodillas?',
        '¿El bebé se pone de pie sujetándose a los muebles?',
        '¿El bebé camina sin dispositivos de ayuda?',
        '¿El bebé mantiene la posición sedente de forma estable?',
        '¿El bebé rueda de posición supina a prona?',
        '¿El bebé tiene control adecuado de la cabeza?',
        '¿El bebé puede mantener posiciones antigravitacionales?'
    ],
    '2-4': [
        '¿El niño se sienta en el suelo con ambas manos libres?',
        '¿El niño realiza transiciones desde sedente sin ayuda?',
        '¿El niño camina como método preferido de movilidad?',
        '¿El niño camina sin dispositivos de ayuda para distancias cortas?',
        '¿El niño se arrastra o gatea de forma coordinada?',
        '¿El niño se pone de pie desde el suelo sin ayuda?',
        '¿El niño mantiene el equilibrio al caminar en superficies planas?',
        '¿El niño puede caminar distancias largas sin cansarse excesivamente?'
    ],
    '4-6': [
        '¿El niño se sienta y se levanta de la silla sin apoyo de las manos?',
        '¿El niño se mueve del suelo a bipedestación sin objetos de apoyo?',
        '¿El niño camina en espacios interiores y exteriores sin dificultad?',
        '¿El niño sube escaleras de forma independiente?',
        '¿El niño puede correr o saltar?',
        '¿El niño camina sin dispositivos de ayuda en superficies planas?',
        '¿El niño mantiene el equilibrio en superficies irregulares?',
        '¿El niño realiza actividades motoras complejas (bicicleta, deportes)?'
    ],
    '6-12': [
        '¿El niño camina en casa, escuela y comunidad sin limitaciones?',
        '¿El niño sube bordillos sin ayuda física?',
        '¿El niño sube y baja escaleras sin usar pasamanos?',
        '¿El niño corre y salta con coordinación normal?',
        '¿El niño camina distancias largas sin fatiga excesiva?',
        '¿El niño mantiene equilibrio en terrenos desiguales?',
        '¿El niño participa en actividades físicas y deportes?',
        '¿El niño camina a velocidad normal para su edad?'
    ],
    '12-18': [
        '¿El joven camina en todos los entornos sin restricciones?',
        '¿El joven sube bordillos y escaleras sin ayuda?',
        '¿El joven realiza actividades motoras gruesas (correr, saltar) sin limitaciones significativas?',
        '¿El joven participa en deportes y actividades físicas?',
        '¿El joven camina distancias largas sin requerir descansos frecuentes?',
        '¿El joven mantiene velocidad y coordinación apropiadas para su edad?',
        '¿El joven se desplaza independientemente en la comunidad?',
        '¿El joven realiza actividades que requieren equilibrio dinámico?'
    ]
};

let selectedAge = '';

function selectAge(age) {
    selectedAge = age;
    
    // Ocultar selección de edad
    document.querySelector('.age-selection').style.display = 'none';
    
    // Mostrar cuestionario
    document.getElementById('questionnaire').style.display = 'block';
    
    // Generar preguntas
    generateQuestions(age);
}

function generateQuestions(age) {
    const questionsContainer = document.getElementById('questions');
    const ageQuestions = questions[age];
    
    questionsContainer.innerHTML = '';
    
    ageQuestions.forEach((question, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        questionDiv.innerHTML = `
            <p><strong>Pregunta ${index + 1}:</strong> ${question}</p>
            <div class="radio-group">
                <div class="radio-option">
                    <input type="radio" id="q${index}_yes" name="q${index}" value="yes" required>
                    <label for="q${index}_yes">Sí</label>
                </div>
                <div class="radio-option">
                    <input type="radio" id="q${index}_no" name="q${index}" value="no" required>
                    <label for="q${index}_no">No</label>
                </div>
                <div class="radio-option">
                    <input type="radio" id="q${index}_partial" name="q${index}" value="partial" required>
                    <label for="q${index}_partial">Parcialmente</label>
                </div>
            </div>
        `;
        questionsContainer.appendChild(questionDiv);
    });
}

document.getElementById('gmfcsForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const answers = {};
    
    // Recopilar respuestas
    for (let [key, value] of formData.entries()) {
        answers[key] = value;
    }
    
    try {
        const response = await fetch('/evaluate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                ageGroup: selectedAge,
                answers: answers
            })
        });
        
        const result = await response.json();
        showResults(result);
        
    } catch (error) {
        alert('Error al procesar la evaluación. Por favor, inténtalo de nuevo.');
        console.error('Error:', error);
    }
});

function showResults(result) {
    // Ocultar cuestionario
    document.getElementById('questionnaire').style.display = 'none';
    
    // Mostrar resultados
    const resultsDiv = document.getElementById('results');
    const resultContent = document.getElementById('resultContent');
    
    // Determinar si hay ilustración disponible
    let illustrationHtml = '';
    if (selectedAge === '4-6' || selectedAge === '6-12' || selectedAge === '12-18') {
        illustrationHtml = `
            <div class="result-illustration">
                <img src="/images/gmfcs-1.png" alt="Ilustraciones GMFCS Nivel ${result.level}" />
                <div class="illustration-caption">
                    Ilustraciones representativas del Nivel ${result.level} GMFCS-ER
                </div>
            </div>
        `;
    }
    
    resultContent.innerHTML = `
        <div class="result-age-group">${result.ageGroup}</div>
        <div class="result-level">Nivel ${result.level}</div>
        ${illustrationHtml}
        <div class="result-description">
            <h4>Descripción del Nivel ${result.level}:</h4>
            <p>${result.description}</p>
        </div>
    `;
    
    resultsDiv.style.display = 'block';
}

function restart() {
    // Ocultar resultados
    document.getElementById('results').style.display = 'none';
    
    // Mostrar selección de edad
    document.querySelector('.age-selection').style.display = 'block';
    
    // Limpiar formulario
    document.getElementById('gmfcsForm').reset();
    document.getElementById('questions').innerHTML = '';
    
    selectedAge = '';
}