const steps = Array.from(document.querySelectorAll('.step'));
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const progressText = document.getElementById('progressText');
const startQuiz = document.getElementById('startQuiz');
const summaryText = document.getElementById('summaryText');

let index = 0;
const state = {};

function show(stepIndex) {
  // Скрываем все шаги
  steps.forEach(step => step.classList.remove('active'));
  
  // Показываем текущий шаг
  steps[stepIndex].classList.add('active');
  
  // Обновляем текст прогресса
  progressText.textContent = `Шаг ${stepIndex + 1} из ${steps.length}`;
  
  // Управляем видимостью кнопки "Назад"
  prevBtn.style.visibility = stepIndex ? 'visible' : 'hidden';
  
  // Управляем текстом и видимостью кнопки "Далее"
  if (stepIndex === steps.length - 1) {
    nextBtn.style.display = 'none';
  } else {
    nextBtn.style.display = 'block';
    nextBtn.textContent = 'Далее';
  }
}

function collectData() {
  // Собираем данные формы
  const area = document.querySelector('input[name="area"]:checked');
  if (area) state.area = area.value;
  
  const style = document.querySelector('input[name="style"]:checked');
  if (style) state.style = style.value;
  
  state.materials = Array.from(document.querySelectorAll('input[name="materials"]:checked'))
    .map(input => input.value);
  
  state.features = Array.from(document.querySelectorAll('input[name="features"]:checked'))
    .map(input => input.value);
  
  const budget = document.querySelector('input[name="budget"]:checked');
  if (budget) state.budget = budget.value;
  
  state.name = document.getElementById('clientName').value;
  state.contact = document.getElementById('clientPhone').value;
}

function renderSummary() {
  collectData();
  
  let text = '';
  if (state.area) text += `Площадь: ${state.area}.\n`;
  if (state.style) text += `Стиль: ${state.style}.\n`;
  if (state.materials && state.materials.length) text += `Материалы: ${state.materials.join(', ')}.\n`;
  if (state.features && state.features.length) text += `Особенности: ${state.features.join(', ')}.\n`;
  if (state.budget) text += `Бюджет: ${state.budget}.\n`;
  if (state.name) text += `Имя: ${state.name}.\n`;
  if (state.contact) text += `Контакт: ${state.contact}.\n`;
  
  summaryText.textContent = text;
}

// Обработчики событий
nextBtn.addEventListener('click', () => {
  if (index < steps.length - 1) {
    collectData();
    index++;
    
    if (index === steps.length - 1) {
      renderSummary();
    }
    
    show(index);
  }
});

prevBtn.addEventListener('click', () => {
  if (index > 0) {
    index--;
    show(index);
  }
});

startQuiz.addEventListener('click', () => {
  location.hash = '#quiz';
  index = 0;
  show(index);
});

document.getElementById('restart').addEventListener('click', () => {
  // Сбрасываем все поля формы
  document.querySelectorAll('input').forEach(input => {
    if (input.type === 'checkbox' || input.type === 'radio') {
      input.checked = false;
    } else {
      input.value = '';
    }
  });
  
  // Очищаем состояние
  for (let key in state) {
    delete state[key];
  }
  
  index = 0;
  show(index);
});

document.getElementById('submitQuiz').addEventListener('click', () => {
  renderSummary();
  alert('Заявка отправлена. Мы свяжемся с вами для уточнения деталей.');
  document.getElementById('restart').click();
});

document.querySelectorAll('.card-actions button').forEach(button => {
  button.addEventListener('click', (event) => {
    const product = event.target.getAttribute('data-product');
    alert(product + ' — для расчёта пройдите квиз или оставьте контакт.');
  });
});

document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  alert('Сообщение отправлено');
  event.target.reset();
});

// Инициализация
show(0);