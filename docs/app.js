const $=s=>document.querySelector(s), dialog=$('dialog'), menu=$('#menu')
function toggleMenu(show){
  menu.setAttribute('aria-expanded',show)
  menu.textContent=show?'×':'☰'
  $('nav').classList.toggle('open',show)
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false')
$('nav').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
const categories=['Все',...new Set(cakes.map(c=>c[1]))]
for(const cat of categories){
 const button=document.createElement('button')
 button.textContent=cat
 button.onclick=()=>{
  for(const b of $('#filters').children)b.setAttribute('aria-pressed',b===button)
  $('#grid').replaceChildren()
  cakes.forEach(c=>{
   if(cat!=='Все'&&c[1]!==cat)return
   const card=document.createElement('article')
   card.innerHTML='<img loading="lazy" alt=""><h3></h3><p></p><button class="outline">Выбрать <span>↗</span></button>'
   card.querySelector('img').src=c[3]
   card.querySelector('img').alt='Пример торта «'+c[0]+'»'
   card.querySelector('h3').textContent=c[0]
   card.querySelector('p').textContent=c[2]
   card.querySelector('button').setAttribute('aria-label','Выбрать '+c[0])
   card.onclick=()=>openCake(c)
   $('#grid').append(card)
  })
 }
 $('#filters').append(button)
}
$('#filters button').click()
const custom=['Свой торт','','Опишите, какой торт вы хотите. Можно указать форму, цвета и любимые вкусы.']
document.querySelectorAll('[data-custom]').forEach(b=>b.onclick=()=>openCake(custom))
const featured=cakes.find(c=>c[3]==='hero.webp')
$('#heroCake').firstChild.textContent=featured[0]+' '
$('#heroCake').onclick=()=>openCake(featured)
let cake
const dateField=$('#date'),people=$('#people'),notes=$('#notes')
function step(review){
 $('#heading').textContent=review?'Ваш черновик':cake[0]
 $('#done').hidden=!review
 $('#edit').hidden=review
 dialog.scrollTop=0
 if(dialog.open)$(review?'#back':'#date').focus({preventScroll:true})
}
function openCake(c){
 toggleMenu(false)
 if(cake!==c)notes.value=''
 cake=c
 $('#info').textContent=c[2]
 const now=new Date()
 dateField.min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10)
 step(false)
 dialog.showModal()
}
$('#close').onclick=()=>dialog.close()
$('#back').onclick=()=>step(false)
$('#finish').onclick=()=>dialog.close()
$('#check').onclick=()=>{
 if(!dateField.reportValidity()||!people.reportValidity())return
 $('#summary').textContent=[cake[0],dateField.value.split('-').reverse().join('.'),'Гостей — '+people.value,notes.value.trim()].join('\n')
 step(true)
}
