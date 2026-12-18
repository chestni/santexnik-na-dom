const phone='+7 (901) 620-64-58'

document.querySelectorAll('.call').forEach(a=>{
 a.href='tel:'+phone.replace(/[^+0-9]/g,'')
 a.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 4q0-2 5-1l2 5-2 3 5 5 3-2 5 2q1 6-3 5Q5 18 3 4Z"/></svg>'+(a.textContent||phone)
})
document.querySelector('.signature').href=document.querySelector('.phone').href
document.querySelector('.ring').append(document.querySelector('.phone svg').cloneNode(true))
const regionId=new URLSearchParams(window.location.search).get('region_id')
const pageTitle='Сантехник на дом'
const brandTitle=' — МастерВоды'
document.title=pageTitle+brandTitle
if(Object.hasOwn(cities,regionId)){
 const [name,locationText]=cities[regionId]
 document.querySelector('#town').textContent=name
 document.querySelector('#geo').hidden=false
 document.querySelector('#place').textContent=locationText
 document.title=pageTitle+' '+locationText+brandTitle
}
const services=[
['toilet','Унитазы','Установка унитаза','Замена унитаза','Ремонт и демонтаж'],
['bath','Ванны','Установка ванны','Монтаж экрана под ванну','Демонтаж чугунной ванны'],
['shower','Душевые кабины','Установка душевой кабины','Сборка кабины','Замена кабины'],
['shower-rack','Душевые стойки','Установка стойки','Монтаж тропического душа','Ремонт стойки'],
['hygienic-shower','Гигиенический душ','Установка душа','Замена душа','Ремонт душа'],
['sink','Раковины','Установка раковины','Замена раковины','Врезка в столешницу'],
['mixer','Смесители','Установка смесителя','Замена смесителя','Ремонт смесителя'],
['kitchen-sink','Кухонные мойки','Установка мойки','Замена мойки','Врезка в столешницу'],
['washer','Стиральные машины','Установка машины','Подключение машины','Установка сушильной машины'],
['dishwasher','Посудомоечные машины','Установка машины','Подключение машины','Демонтаж машины'],
['water-heater','Водонагреватели','Установка водонагревателя','Подключение бойлера','Демонтаж водонагревателя'],
['filter','Фильтры для воды','Установка фильтра под мойку','Замена фильтров','Ремонт фильтра'],
['pipes','Трубы','Разводка труб','Замена труб водоснабжения','Замена труб отопления'],
['pipe-pressing','Опрессовка','Опрессовка отопления','Опрессовка водоснабжения','Опрессовка тёплого пола'],
['leaks','Протечки','Устранение течи трубы','Ремонт течи батареи и унитаза','Устранение течи тёплого пола'],
['radiator','Радиаторы отопления','Установка радиаторов','Замена радиаторов','Ремонт и демонтаж'],
['heated-floor','Тёплый пол','Монтаж водяного пола','Электрический тёплый пол','Инфракрасный тёплый пол']
]
for(const [i,label] of ['Все услуги','Ванная и туалет','Кухня и техника','Трубы и отопление'].entries()){
 const btn=document.createElement('button')
 btn.textContent=label
 tabs.append(btn)
 btn.onclick=()=>{
 for(const el of tabs.children)el.setAttribute('aria-pressed',el===btn)
 grid.innerHTML=(i?services.slice((i-1)*6,i*6):services).map(([img,title,...items])=>'<div class="card"><h3><img src="services/'+img+'.webp" alt="">'+title+'</h3><ul><li>'+items.join('</li><li>')+'</li></ul></div>').join('')
 if(!i||i===3)grid.innerHTML+='<a class="card ask" href="'+document.querySelector('.phone').href+'"><h3>Не нашли свою услугу?</h3>Опишите задачу по телефону, и я подскажу, чем могу помочь.<strong>Позвонить ↗</strong></a>'
 }
}
tabs.firstChild.click()



