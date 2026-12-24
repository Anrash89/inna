const tour=[
['Смоленск','20','01','КДЦ «Губернский»','https://iframeab-pre11381.intickets.ru/seance/73267174/'],
['Гомель','21','01','ОКЦ «Гомель»','https://ticketpro.by/ru/event/koncert-inny-valter-21-yanvarya-2027'],
['Минск','22','01','Центральный дом офицеров','https://ticketpro.by/ru/event/bilety-na-inna-valter-22-yanvarya-2027'],
['Гродно','23','01','Гродненская областная филармония','https://ticketpro.by/ru/event/inna-valter-23-yanvarya-2027'],
['Благовещенск','11','02','ОКЦ','https://quicktickets.ru/blagoveschensk-ka-nastroenie/s488'],
['Владивосток','13','02','Концерт холл','https://www.vl.ru/afisha/vladivostok/event/255703'],
['Хабаровск','14','02','Городской дворец культуры','https://www.dvhab.ru/afisha/khabarovsk/event/255822'],
['Комсомольск-на-Амуре','15','02','ДК','https://www.dvhab.ru/afisha/komsomolsk/event/255823'],
['Северодвинск','05','03','ЦКиОМ','https://afisha29.intickets.ru/seance/78736426/'],
['Архангельск','06','03','АГКЦ','https://afisha29.intickets.ru/seance/78736436'],
['Обнинск','20','03','Городской дворец культуры','https://iframeab-pre11381.intickets.ru/seance/73266108/']
];
const monthNames={'01':'января','02':'февраля','03':'марта'},list=document.querySelector('#tour-list'),show=document.querySelector('#show-all'),city=document.querySelector('#city');
let selected='all',expanded=false;
function render(){const q=city.value.toLocaleLowerCase('ru').trim();const found=tour.filter(a=>(selected==='all'||a[2]===selected)&&a[0].toLocaleLowerCase('ru').includes(q));const limited=selected==='all'&&!q&&!expanded;const visible=limited?found.slice(0,5):found;list.innerHTML=visible.length?visible.map(([name,day,month,venue,url])=>`<article class="tour-row"><div class="date"><strong>${Number(day)}</strong><span>${monthNames[month]}<br>2027</span></div><div class="city">${name}</div><div class="venue">${venue}</div><a class="ticket" href="${url}" target="_blank" rel="noopener" aria-label="Купить билет: ${name}, ${day} ${monthNames[month]}">Билеты <span>+</span></a></article>`).join(''):'<p class="empty">Город не найден. Попробуйте изменить запрос.</p>';show.hidden=selected!=='all'||Boolean(q)||found.length<=5;show.style.display=show.hidden?'none':'';show.innerHTML=expanded?'Свернуть список <span>−</span>':'Показать все концерты <span>+</span>';show.setAttribute('aria-expanded',String(expanded))}
document.querySelectorAll('.month').forEach(btn=>{btn.addEventListener('click',()=>{selected=btn.dataset.month;expanded=false;document.querySelectorAll('.month').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn))});render()});btn.setAttribute('aria-pressed',String(btn.dataset.month===selected))});
city.addEventListener('input',render);show.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)document.querySelector('#tour').scrollIntoView({behavior:'smooth'})});render();
const toggle=document.querySelector('.menu-toggle'),links=document.querySelector('.links');toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню')});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Открыть меню')}));
