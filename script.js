document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
  
    burger && burger.addEventListener('click', () => {
      const visible = nav.style.display === 'block';
      nav.style.display = visible ? '' : 'block';
    });
  
    // Квиз-модал
    const openQuiz = document.getElementById('openQuiz');
    const quizModal = document.getElementById('quizModal');
    const closeQuiz = document.getElementById('closeQuiz');
    const quizCancel = document.getElementById('quizCancel');
    const quizForm = document.getElementById('quizForm');
    const quizResult = document.getElementById('quizResult');
  
    function showModal() {
      quizModal.setAttribute('aria-hidden','false');
    }
    function hideModal() {
      quizModal.setAttribute('aria-hidden','true');
      quizResult.hidden = true;
      quizForm.style.display = '';
    }
  
    openQuiz && openQuiz.addEventListener('click', showModal);
    closeQuiz && closeQuiz.addEventListener('click', hideModal);
    quizCancel && quizCancel.addEventListener('click', hideModal);
  
    quizForm && quizForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(quizForm);
      const q1 = data.get('q1');
      const q2 = data.get('q2');
  
      // Простая логика совета
      let advice = 'Рекомендуем начать вести учёт расходов и поставить короткую цель на 1–3 месяца.';
      if (q1 === 'always' && q2 !== 'no') {
        advice = 'Отлично! У вас хорошие привычки — попробуйте автоматизировать сбережения и инвестирование.';
      } else if (q1 === 'sometimes' && q2 === 'saving') {
        advice = 'Хорошее начало: регулярно переводите фиксированную сумму в цель и отслеживайте прогресс.';
      }
  
      quizResult.textContent = advice;
      quizResult.hidden = false;
      quizForm.style.display = 'none';
    });
  
    // Простой submit формы регистрации (локально)
    const signupForm = document.getElementById('signupForm');
    signupForm && signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Спасибо! Мы свяжемся с вами для демо.');
      signupForm.reset();
    });
  
    // Скачать гайд (создаём простой txt-файл)
    const downloadGuide = document.getElementById('downloadGuide');
    downloadGuide && downloadGuide.addEventListener('click', () => {
      const content = [
        'FinGram — краткий гайд',
        '',
        '— Включите трекинг расходов',
        '— Настройте цель и регулярные переводы',
        '— Используйте наши учебные модули',
        '',
        'Спасибо!'
      ].join('\n');
      const blob = new Blob([content], {type: 'text/plain;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'FinGram_guide.txt';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  });

  quizForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const q1 = quizForm.q1.value;
  const q2 = quizForm.q2.value;
  const q3 = quizForm.q3.value;
  const q4 = quizForm.q4.value;
  const q5 = quizForm.q5.value;

  let score = 0;

  if (q1 === 'always') score++;
  if (q2 !== 'no') score++;
  if (q3 === 'regularly') score++;
  if (q4 === 'yes') score++;
  if (q5 === 'yes' || q5 === 'soon') score++;

  let resultText = '';

  if (score <= 1) {
    resultText = 'Вы только начинаете — попробуйте вести учёт расходов и поставить финансовую цель.';
  } else if (score === 2) {
    resultText = 'Хорошее начало! У вас уже есть понимание финансов, но стоит больше внимания уделить накоплениям.';
  } else if (score === 3) {
    resultText = 'Вы на верном пути! Подумайте о создании резервного фонда и регулярных инвестициях.';
  } else if (score === 4) {
    resultText = 'Отлично! Вы уверенно управляете финансами, осталось закрепить привычки.';
  } else {
    resultText = 'Превосходно! Вы финансово грамотны и двигаетесь к полной независимости!';
  }

  quizResult.textContent = resultText;
  quizResult.hidden = false;
  quizForm.hidden = true;
}); 