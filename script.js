// ...existing code...
document.addEventListener("DOMContentLoaded", () => {

  // Debug: comprobar carga de QUESTIONS
  console.log("DOM cargado. QUESTIONS existe?", typeof QUESTIONS !== "undefined", "len:", (typeof QUESTIONS !== "undefined" ? QUESTIONS.length : "N/A"));

  let currentQuestionIndex = parseInt(localStorage.getItem("currentQuestionIndex")) || 0;
  let score = parseInt(localStorage.getItem("score")) || 0;

  const questionContainer = document.getElementById("question-container");
  const questionNumber = document.getElementById("question-number");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const explanationContainer = document.getElementById("explanation-container");
  const nextButton = document.getElementById("next-button");
  const progressBar = document.getElementById("progress-bar");
  const resetButton = document.getElementById("reset-button");

  function loadQuestion(index) {
      if (typeof QUESTIONS === "undefined") {
          if (questionContainer) questionContainer.innerHTML = '<p style="color:red;padding:1rem">ERROR: QUESTIONS no está definido. Revisa que el script con las preguntas se cargue antes de script.js</p>';
          return;
      }

      // Asegurar que el índice actual coincide
      currentQuestionIndex = index;

      const q = QUESTIONS[index];
      questionNumber.textContent = `Pregunta ${index + 1} / ${QUESTIONS.length} - Dificultad: ${q.difficulty}`;
      questionText.textContent = q.question;
      optionsContainer.innerHTML = "";
      explanationContainer.innerHTML = "";

      q.options.forEach((option, i) => {
          const btn = document.createElement("button");
          // Forzar color de texto visible en móvil (si hay problema de contraste)
          btn.className = "option-btn w-full text-left px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-sm md:text-base text-white";
          btn.textContent = option;
          btn.onclick = () => checkAnswer(i);
          optionsContainer.appendChild(btn);
      });

      // Mostrar progreso (incluye la pregunta actual)
      progressBar.style.width = `${((index + 1) / QUESTIONS.length) * 100}%`;

      localStorage.setItem("currentQuestionIndex", currentQuestionIndex);
      localStorage.setItem("score", score);
  }

  function checkAnswer(selectedIndex) {
      const q = QUESTIONS[currentQuestionIndex];
      Array.from(optionsContainer.children).forEach(btn => btn.disabled = true);

      explanationContainer.innerHTML = `
      <p class="mt-2 p-2 rounded ${selectedIndex === q.correct ? 'bg-green-400 text-black' : 'bg-red-500 text-white'} text-center text-sm md:text-base">
        ${selectedIndex === q.correct ? '✔ Correcto! ' : '❌ Incorrecto. '}
        ${q.explanation}
      </p>
    `;

      if (selectedIndex === q.correct) score += q.score;
      localStorage.setItem("score", score);
  }

  function nextQuestion() {
      const optionsDisabled = Array.from(optionsContainer.children).every(btn => btn.disabled);
      if (!optionsDisabled) return alert("Selecciona una opción antes de continuar");

      if (currentQuestionIndex < QUESTIONS.length - 1) {
          currentQuestionIndex++;
          loadQuestion(currentQuestionIndex);
      } else showScore();
  }

  function showScore() {
      progressBar.style.width = `100%`;
      // Usar ID para el botón de reinicio y enlazar evento en JS (evita problemas de scope con onclick inline)
      questionContainer.innerHTML = `
      <div class="text-center p-4">
        <h2 class="text-xl md:text-2xl font-bold mb-2">¡Quiz terminado! 🎉</h2>
        <p class="text-lg md:text-xl">Tu puntaje total es: <span class="font-bold">${score}</span> / ${QUESTIONS.reduce((acc, q) => acc + q.score, 0)}</p>
        <button id="restart-button" class="mt-3 px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-300">Reiniciar 🔄</button>
      </div>
    `;
      // Quitar datos guardados
      localStorage.removeItem("currentQuestionIndex");
      localStorage.removeItem("score");

      // Enlazar reinicio
      const restartBtn = document.getElementById("restart-button");
      if (restartBtn) restartBtn.addEventListener("click", restartQuiz);
  }

  function restartQuiz() {
      currentQuestionIndex = 0;
      score = 0;
      loadQuestion(currentQuestionIndex);
  }

  nextButton.addEventListener("click", nextQuestion);
  resetButton.addEventListener("click", () => {
      if (confirm("¿Seguro que quieres resetear tu progreso?")) {
          localStorage.removeItem("currentQuestionIndex");
          localStorage.removeItem("score");
          currentQuestionIndex = 0;
          score = 0;
          loadQuestion(currentQuestionIndex);
      }
  });

  // Carga inicial de la pregunta (solo si QUESTIONS está definido)
  if (typeof QUESTIONS === "undefined") {
      if (questionContainer) questionContainer.innerHTML = '<p style="color:red;padding:1rem">ERROR: QUESTIONS no está definido. Revisa que el script con las preguntas se cargue antes de script.js</p>';
      return;
  }
  loadQuestion(currentQuestionIndex);

});
// ...existing code...