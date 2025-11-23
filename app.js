const steps = Array.from(document.querySelectorAll('.step'));
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const progressText = document.getElementById('progressText');
const startQuiz = document.getElementById('startQuiz');
const summaryText = document.getElementById('summaryText');
let index = 0;
const state = {};
function show(i){steps.forEach(s=>s.classList.remove('active'));steps[i].classList.add('active');progressText.textContent=`Шаг ${i+1} из ${steps.length}`;prevBtn.style.visibility=i? 'visible':'hidden';nextBtn.textContent=(i===steps.length-1)?'Далее':'Далее';if(i===steps.length-1) nextBtn.style.display='none'}
function collect(){const area=document.querySelector('input[name=area]:checked');if(area) state.area=area.value;const style=document.querySelector('input[name=style]:checked');if(style) state.style=style.value;state.materials=Array.from(document.querySelectorAll('input[name=materials]:checked')).map(i=>i.value);state.features=Array.from(document.querySelectorAll('input[name=features]:checked')).map(i=>i.value);const budget=document.querySelector('input[name=budget]:checked');if(budget) state.budget=budget.value;state.name=document.getElementById('clientName').value;state.contact=document.getElementById('clientPhone').value}
function renderSummary(){collect();let t='';t+=state.area?`Площадь: ${state.area}.\n`:'';t+=state.style?`Стиль: ${state.style}.\n`:'';if(state.materials && state.materials.length) t+=`Материалы: ${state.materials.join(', ')}.\n`;if(state.features && state.features.length) t+=`Особенности: ${state.features.join(', ')}.\n`;t+=state.budget?`Бюджет: ${state.budget}.\n`:'';if(state.name) t+=`Имя: ${state.name}.\n`;if(state.contact) t+=`Контакт: ${state.contact}.\n`;summaryText.textContent=t.replace(/\n/g,'\n')}
nextBtn.addEventListener('click',()=>{if(index<steps.length-1){collect();index++;if(index===steps.length-1){renderSummary();}show(index)}})
prevBtn.addEventListener('click',()=>{if(index>0){index--;show(index)}})
startQuiz.addEventListener('click',()=>{location.hash='#quiz';index=0;show(index)})
document.getElementById('restart').addEventListener('click',()=>{document.querySelectorAll('input').forEach(i=>{if(i.type==='checkbox' || i.type==='radio') i.checked=false; else i.value=''});for(let k in state) delete state[k];index=0;show(index)})
document.getElementById('submitQuiz').addEventListener('click',()=>{renderSummary();alert('Заявка отправлена. Мы свяжемся с вами для уточнения деталей.');document.getElementById('restart').click()})
document.querySelectorAll('.card-actions button').forEach(b=>b.addEventListener('click',e=>{const p=e.target.getAttribute('data-product');alert(p+' — для расчёта пройдите квиз или оставьте контакт.' )}))
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();alert('Сообщение отправлено');e.target.reset()})
show(0)