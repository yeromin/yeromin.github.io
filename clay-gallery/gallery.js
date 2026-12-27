const languages=['en','pl','uk']
const urlLanguage=new URLSearchParams(location.search).get('lang')
let savedLanguage
try{savedLanguage=localStorage.getItem('clay-language')}catch{}
const lang=[urlLanguage,savedLanguage,'en'].find(l=>languages.includes(l))
const translations={
"Plasticine and wood":["Plastelina i drewno","Пластилін і дерево"],
"Teal Basket":["Turkusowy koszyk","Бірюзовий кошик"],
"Purple and Green Landscape":["Fioletowo-zielony krajobraz","Фіолетово-зелений пейзаж"],
"Colourful Cat":["Kolorowy kotek","Кольоровий котик"],
"Stick Dancer":["Tancerz z patyczkami","Танцюрист із паличками"],
"Purple Garden":["Fioletowy ogród","Фіолетовий сад"],
"Green Dinosaur":["Zielony dinozaur","Зелений динозавр"],
"Tall Penguin":["Wysoki pingwin","Високий пінгвін"],
"Little Penguin":["Mały pingwin","Маленький пінгвін"],
"Penguin with Wings":["Pingwin ze skrzydłami","Пінгвін з крилами"],
"Tiny Penguin":["Malutki pingwin","Крихітний пінгвін"],
"Browse artworks":["Przeglądaj prace","Переглянути роботи"],
"Artwork index":["Spis prac","Каталог робіт"],
"Search artworks":["Szukaj prac","Пошук робіт"],
"Search by name":["Szukaj według nazwy","Пошук за назвою"],
"Close catalog":["Zamknij katalog","Закрити каталог"],
"No artworks found":["Nie znaleziono prac","Робіт не знайдено"],
"All artworks":["Wszystkie prace","Усі роботи"],
"Artworks found":["Znalezione prace","Знайдено робіт"],
"Page":["Strona","Сторінка"],
"Previous page":["Poprzednia strona","Попередня сторінка"],
"Next page":["Następna strona","Наступна сторінка"],
"Gallery pages":["Strony galerii","Сторінки галереї"],
"Yellow Twist":["Żółty skręt","Жовтий завиток"],
"Blue Infinity":["Niebieska ósemka","Синя вісімка"],
"Sun and Drawing":["Słońce i rysunek","Сонечко й малюнок"],
"Blue and Yellow":["Niebieski i żółty","Синій і жовтий"],
"Yellow Boat":["Żółta łódka","Жовтий човник"],
"Colourful Bowl":["Kolorowa miseczka","Кольорова мисочка"],
"Green Twist":["Zielony skręt","Зелений завиток"],
"Clay Collection":["Plastelinowa kolekcja","Пластилінова колекція"],
"Colourful Arch":["Kolorowy łuk","Кольорова арка"],
"Yellow Cup":["Żółty kubeczek","Жовта чашечка"],
"Blue Rabbit":["Niebieski królik","Синій зайчик"],
"Vegetable Basket":["Koszyk warzyw","Кошик з овочами"],
"Clay Picnic":["Plastelinowy piknik","Пластиліновий пікнік"],
"Rainbow Heart":["Tęczowe serce","Веселкове серце"],
"Colourful Decoration":["Kolorowa ozdoba","Кольорова прикраса"],
"Green Dancer":["Zielony tancerz","Зелений танцюрист"],
'Beads':['Koraliki','Намистини'],'Video':['Film','Відео'],'Photo':['Zdjęcie','Фото'],
'Fruit Basket':['Koszyk owoców','Кошик з фруктами'],
'Spots':['Łatka','Плямка'],'27 December 2026':['27 grudnia 2026','27 грудня 2026'],
'Mama':['Mama','Мама'],'Papa':['Tata','Тато'],'Two Handles':['Dwa uchwyty','Дві ручки'],'Alisa':['Alisa','Аліса'],
'Cardboard and plasticine':['Tektura i plastelina','Картон і пластилін'],
'white handle':['biały uchwyt','біла ручка'],'pink handle':['różowy uchwyt','рожева ручка'],
'Rotate':['Obracaj','Обертати'],'Pause':['Pauza','Пауза'],
'Start rotation':['Włącz obracanie','Почати обертання'],
'Pause rotation':['Wstrzymaj obracanie','Призупинити обертання'],
'Back to gallery':['Wróć do galerii','До галереї'],
'Alice’s Clay Gallery':['Figurki Alicji z plasteliny','Пластилінові фігурки Аліси'],
'Curly Tail':['Zakręcony Ogonek','Кучерявий Хвостик'],
'Red Bird':['Czerwony Ptaszek','Червона Пташка'],
'Blue Walker':['Niebieski Wędrowiec','Синій Мандрівник'],
'Figures':['Figurki','Фігурки'],'Language':['Język','Мова'],
'Gallery layout':['Układ galerii','Вигляд галереї'],
'List':['Lista','Список'],'Masonry':['Mozaika','Мозаїка'],
'Gallery mode':['Tryb wyświetlania','Режим перегляду'],
'Photos':['Zdjęcia','Фото'],
'Original photos':['Oryginalne zdjęcia','Оригінальні фото'],
'Previous photo':['Poprzednie zdjęcie','Попереднє фото'],
'Next photo':['Następne zdjęcie','Наступне фото'],
'Expand view':['Powiększ widok','Розгорнути'],'Close view':['Zamknij widok','Згорнути'],
'Reset view':['Przywróć widok','Скинути вигляд'],'Zoom in':['Przybliż','Наблизити'],'Zoom out':['Oddal','Віддалити'],
'Drag to rotate':['Przeciągnij, aby obrócić','Перетягніть, щоб обернути'],
'Drag or use arrow keys to rotate':['Przeciągnij lub użyj strzałek, aby obrócić','Перетягніть або обертайте стрілками'],
'Plasticine':['Plastelina','Пластилін'],'Recorded':['Data nagrania','Дата зйомки'],'Place':['Miejsce','Місце'],
'Home':['W domu','Вдома'],'Alice’s age':['Wiek Alicji','Вік Аліси'],'7 years old':['7 lat','7 років'],
'26 December 2026':['26 grudnia 2026','26 грудня 2026'],

'View details':['Zobacz szczegóły','Докладніше'],'View photo':['Zobacz zdjęcie','Переглянути фото'],
'three-quarter view':['widok w trzech czwartych','ракурс у три чверті'],
'front view':['widok z przodu','вигляд спереду'],'left side':['lewy bok','лівий бік'],
'rear view':['widok z tyłu','вигляд ззаду'],'right side':['prawy bok','правий бік'],
'side of the face':['profil','профіль'],'face detail':['zbliżenie twarzy','обличчя зблизька'],
'Three-quarter view':['Widok w trzech czwartych','Ракурс у три чверті'],'Front view':['Widok z przodu','Вигляд спереду'],
'Side view':['Widok z boku','Вигляд збоку'],'Back view':['Widok z tyłu','Вигляд ззаду'],

'Retry loading model':['Spróbuj ponownie','Спробувати ще раз'],
'Download interrupted':['Pobieranie przerwane','Завантаження перервано'],
'Choose a view below':['Wybierz widok poniżej','Виберіть ракурс нижче']
}
function t(key){return translations[key]?.[languages.indexOf(lang)-1]??key}
document.documentElement.lang=lang
document.title=t(document.title)
for(const btn of document.querySelectorAll('[data-lang]')){
 btn.setAttribute('aria-pressed',btn.dataset.lang===lang)
 btn.onclick=()=>{
  const url=new URL(location.href)
  url.searchParams.set('lang',btn.dataset.lang)
  try{localStorage.setItem('clay-language',btn.dataset.lang)}catch{}
  location.replace(url.href)
 }
}
function translateLabels(){
 if(lang==='en')return
 for(const el of document.querySelectorAll('header *,header,.languages,.layout,.layout *,article *')){
  for(const key of ['aria-label','title','alt'])if(el.hasAttribute(key))el.setAttribute(key,t(el.getAttribute(key)))
  for(const node of el.childNodes)if(node.nodeType===3&&node.data.trim()){
   const key=node.data.trim()
   if(t(key)!==key)node.data=node.data.replace(key,t(key))
  }
 }
}
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const button=(name,d,cls='')=>'<button class="'+cls+'" title="'+name+'" aria-label="'+name+'">'+icon(d)+'</button>'

const centers={"curly-tail":[[314.2,144.9],[313.8,144.7],[313.5,144.7],[313,145.1],[312.5,145.8],[311.8,146.5],[311.2,147.4],[310.7,147.9],[310.2,148],[309.8,148],[309.4,148],[309.1,148],[308.9,148],[308.8,148],[308.9,148],[309.2,148],[309.5,148],[310,148],[310.3,148],[310.5,148],[310.8,148],[311.3,148],[311.8,148],[312.7,147.9],[313.7,147.7],[314.5,147.3],[315.3,147],[316.4,146.7],[317.4,146.2],[318.3,145.7],[319.1,144.9],[320.2,143.7],[321.6,142.6],[322.9,141.5],[324.2,140.6],[325.5,140],[326.9,139.7],[328.2,139.7],[329.5,139.9],[330.8,140],[332.1,140.2],[333.6,140.4],[335.3,140.2],[336.7,140.1],[337.8,140],[338.8,140.1],[339.9,140.6],[340.9,141.1],[341.9,141.5],[343,141.7],[344.3,141.9],[345.7,142],[346.8,142],[347.8,142],[348.7,142],[349.3,142],[350.3,142.1],[351.5,142.3],[352.7,142.6],[353.7,142.6],[354.4,142.3],[355.3,142.1],[356.1,142],[357,142],[357.9,142],[358.8,142],[359.9,142],[361,142.1],[362.2,142.3],[363.3,142.8],[364.5,143.2],[365.4,143.1],[366.1,142.7],[366.1,142.3],[365.5,142.5],[364.7,143],[364.3,143.1],[364.4,142.9],[364.8,143],[365.2,143.5],[365.4,143.9],[365.5,144],[365.6,143.8],[365.8,143.7],[366.3,143.7],[366.5,143.8],[366.1,144],[365.5,144],[365.2,144],[365.6,144],[366.2,143.9],[366.4,143.4],[366.2,142.6],[365.8,142.1],[365.4,142],[365.3,142],[365.4,142],[365.4,142],[365.2,142],[364.9,142],[365,142],[366,142],[367.8,142],[369.6,142],[371.2,142],[372.4,142],[373.4,142],[374.2,141.9],[375,141.7],[375.6,141.3],[375.9,141.1],[376.2,141],[376.6,141],[377.3,141.1],[378,141.2],[378.6,141.1],[379.2,141],[379.9,141],[380.7,140.9],[381.5,140.7],[382.2,140.3],[382.6,140.1],[382.9,140],[383.1,140],[383.4,140],[383.7,140],[384.2,140],[384.8,140],[385.3,140.1],[385.5,140.5],[385.7,141.2],[385.9,141.7],[386.1,141.9],[386.3,141.7],[386.5,141.6],[386.5,141.5],[386.5,141.6],[386.5,141.8],[386.5,141.9],[386.7,142],[387,142],[387.3,142],[387.5,142],[387.5,142],[387.4,141.9],[387,141.5],[386.3,141],[385.9,140.6],[385.7,140.4],[385.3,140.2],[384.4,140],[382.9,140],[380.8,139.9],[378.3,139.4],[375.3,138.6],[372.2,138.1],[369,138],[365,138],[360.9,138],[357,138],[353.3,138],[350,138],[346.8,138],[343.8,138],[340.9,138.1],[337.9,138.5],[335.5,139.1],[333.7,139.5],[332.3,139.6],[330.8,139.7],[329,140.4],[327,141.3],[324.8,142],[322.7,142.6],[320.9,143.4],[319.2,143.9],[317.5,144],[316.1,144],[314.8,144],[313.6,144.1],[312.2,144.5],[310.8,145.2],[309.4,145.7],[308.2,146],[307.7,146.3],[307.7,146.7],[307.8,146.9],[307.9,147],[307.8,147.2],[307.5,147.5],[307,147.7],[306.7,147.8],[306.4,147.9],[306.2,147.9],[306.1,147.7],[306.2,147.2],[306.3,146.8],[306.5,146.7],[306.7,146.5],[307.2,146.2],[307.8,146.1],[308.4,146.2],[308.8,146.4],[308.8,146.6],[308.7,146.8],[308.7,146.9],[309.1,146.5],[310,146.1],[311,146],[311.9,146],[312.7,146],[313.6,146],[314.9,146.2],[316.6,146.5],[317.9,146.7],[318.8,146.6],[319.4,146.4],[319.7,146.3],[319.7,146.3],[319.7,146.4],[319.6,146.3],[319.5,145.9],[319.5,145.4],[319.3,145.2],[319,145.4],[318.5,145.5],[318.2,145.5],[318,145.7],[317.9,145.8],[317.7,146],[317.3,146],[317.2,146],[317.3,146],[317.3,146],[317.1,146],[316.7,146],[316.2,145.9],[315.7,145.7],[315.2,145.4],[314.7,145.1]],"red-bird":[[311.9,180.1],[309.7,179.5],[307.7,178.7],[305.9,178.2],[303.9,178.1],[301.5,178.2],[298.5,178.3],[295.5,178.5],[293,178.5],[291,178.7],[288.6,178.8],[286,179],[283.4,179],[280.8,179],[278.6,179.2],[276.7,179.6],[274.9,180],[273.1,180.3],[271.1,180.5],[269.2,180.8],[267.3,181],[265.4,181.2],[263.4,181.4],[262,181.6],[261.2,181.9],[260.7,182.2],[260.2,182.5],[259.7,182.8],[259.5,183.1],[259.5,183.3],[259.7,183.5],[259.8,183.5],[259.8,183.7],[259.3,183.9],[258.5,184.1],[257.1,184.5],[255.8,185],[254.7,185.4],[253.3,185.5],[251.8,185.7],[250.5,185.8],[249.2,186],[247.8,186],[246.4,186],[245.1,186.2],[243.8,186.4],[242.4,186.6],[241,186.8],[240,187],[239.2,187],[238.7,187],[238.4,187],[237.8,187],[236.7,187],[235.6,187],[234.6,187],[233.5,187],[232.3,187],[231.5,187],[231,187],[230.5,187],[230,186.9],[229.5,186.8],[229.2,186.9],[228.8,187],[228.5,187],[228.2,186.8],[228,186.7],[228,186.6],[228.1,186.7],[228.2,186.8],[228.3,187],[228.6,187],[229,187],[229.4,187.2],[229.8,187.6],[230.3,188.1],[230.9,188.7],[231.6,189.2],[232.2,189.7],[232.9,190],[233.5,190.2],[234.3,190.6],[235.1,191.1],[235.9,191.7],[236.8,192.1],[237.6,192.6],[238.6,193.2],[239.9,193.8],[241.5,194.5],[243.4,195.1],[245.2,195.7],[247.1,196.1],[249.1,196.5],[251.1,197],[252.9,197.3],[254.6,197.6],[256.2,197.8],[257.9,198],[259.5,198],[261.1,198.2],[262.7,198.5],[263.9,198.8],[265,199],[266,199],[267.1,199],[268.7,199],[270.6,199],[272.4,199.1],[274,199.2],[275.3,199.1],[276,199],[276.6,199],[277.3,199],[278.5,199],[280.2,198.8],[281.6,198.7],[282.8,198.5],[284,198.3],[285.3,198.1],[286.4,197.7],[287.3,197.3],[288.1,197.1],[289,197],[289.8,197],[290.6,197],[291.8,196.8],[293,196.6],[294.2,196.4],[295.4,196.1],[296.6,195.8],[297.9,195.5],[299.1,195.2],[300.3,195],[301.3,194.9],[302.3,194.7],[303.6,194.3],[305,194.1],[306.7,194],[308.4,193.9],[310.3,193.7],[312.5,193.3],[314.7,192.9],[316.8,192.5],[318.7,192.1],[320.2,191.8],[321.4,191.3],[322.6,190.8],[323.5,190.2],[324.1,189.7],[324.5,189.2],[324.8,188.9],[325.1,188.6],[325.3,188.3],[325.5,187.8],[325.5,187.2],[325.3,186.7],[325,186.4],[324.7,186.1],[324.5,185.9],[324.5,185.6],[324.4,185.2],[324.2,184.8],[323.8,184.6],[323.4,184.5],[323,184.3],[322.7,184],[322.4,183.5],[322.2,183.2],[322,183],[321.8,183],[321.7,182.8],[321.5,182.7],[321.3,182.5],[321.1,182.3],[320.5,182.1],[319.4,181.7],[317.5,181.2],[315.5,180.7],[313.8,180.5]],"mama":[[280.2,187.1],[278.8,187.4],[277.5,187.6],[276.1,187.8],[275,188],[274.2,188.2],[273.5,188.3],[272.6,188.5],[271.8,188.7],[271,188.9],[270,189.2],[269,189.5],[268.1,189.8],[267.4,190.2],[267.3,190.5],[267.5,190.8],[268,191],[268.3,191.2],[268.7,191.3],[269.2,191.5],[269.6,191.7],[269.9,191.8],[269.6,192],[268.9,192],[268,192],[267.2,192],[266.5,192],[265.8,192],[265,192],[264.1,192],[263.4,192],[263.1,192],[263,192],[263,192],[263.2,191.8],[263.3,191.7],[263.4,191.5],[263.4,191.5],[263.3,191.5],[263.4,191.5],[263.6,191.5],[263.8,191.5],[264,191.5],[264,191.3],[264.2,191.2],[264.5,191],[264.8,191],[265.1,191],[265.4,190.8],[265.6,190.7],[265.9,190.5],[266.1,190.5],[266.3,190.5],[266.5,190.5],[266.5,190.5],[266.5,190.5],[266.5,190.3],[266.5,190.2],[266.3,190],[266.1,190],[265.9,190],[265.6,189.8],[265.4,189.5],[265.2,189.2],[265,188.8],[265,188.5],[265,188.2],[265,187.9],[264.8,187.7],[264.7,187.7],[264.7,188],[264.8,188.5],[265,188.8],[265,189.1],[265.2,189.4],[265.3,189.6],[265.5,189.9],[265.5,190.2],[265.7,190.5],[266.1,191],[266.6,191.5],[267.2,191.9],[267.7,192.3],[268.4,192.9],[269.6,193.4],[271,193.8],[272.7,194.1],[274.5,194.3],[276.5,194.5],[278.4,194.7],[280.3,194.8],[282.2,195],[283.9,195],[285.5,195],[287.2,195],[288.8,195.2],[290.3,195.3],[291.5,195.5],[292.8,195.5],[294.4,195.7],[296,195.8],[297.4,196],[298.4,196],[298.9,196],[298.9,196],[298.8,196],[299.4,196],[300.8,196],[302.6,196],[304.3,195.8],[306,195.6],[307.5,195.4],[308.8,195.2],[310.1,195],[311.4,194.8],[312.6,194.7],[313.9,194.5],[315,194.3],[316,194],[316.4,193.5],[316.3,193.2],[316,192.8],[315.5,192.5],[315,192.2],[314.7,191.8],[314.3,191.5],[313.8,191],[313.2,190.7],[312.8,190.3],[312.7,190],[312.9,189.5],[313.1,189.2],[313.4,188.8],[313.6,188.5],[313.8,188.2],[314,187.8],[314,187.5],[314.2,187.2],[314.3,186.8],[314.3,186.4],[313.9,185.8],[313.3,185.2],[312.6,184.5],[311.7,183.9],[310.7,183.2],[309.7,182.3],[308.8,181.7],[307.8,181.4],[306.8,181],[305.9,180.7],[305.1,180.7],[304.3,180.9],[303.5,181.1],[302.6,181.4],[301.8,181.6],[301.2,181.8],[300.6,182],[300,182.2],[299.5,182.3],[298.8,182.5],[298.2,182.5],[297.7,182.7],[297.3,182.8],[296.9,183],[296,183.2],[294.8,183.5],[293.8,183.8],[293,184.1],[292.3,184.3],[291.6,184.5],[290.9,184.7],[290.3,184.9],[289.7,185.1],[288.8,185.3],[287.7,185.5],[286.7,185.7],[285.8,186],[284.7,186.3],[283.3,186.6],[281.7,186.9]],"tato":[[296.3,183.8],[294.4,183.5],[292.8,183.2],[291.3,183],[289.9,183],[288.7,183],[287.5,183],[286.5,182.8],[285.5,182.7],[284.3,182.7],[283,182.9],[281.7,183],[280.4,183.2],[279.2,183.5],[278.3,184],[277.7,184.5],[277.2,185],[276.7,185.5],[276.4,186],[276,186.5],[275.6,187],[275.2,187.5],[274.8,188],[274.6,188.5],[274.5,189],[274.5,189.5],[274.6,190.1],[274.8,190.9],[275.4,191.8],[275.8,192.4],[276.3,192.5],[277,192.5],[277.8,192.3],[279,192.2],[280.4,192],[282.5,192],[285.3,192],[288.5,192],[291.9,192],[295.2,192],[298.5,192],[301.6,192],[304.5,192],[307.5,192],[310.3,192],[313,192],[315.4,192],[317.5,192],[318.8,192],[319.3,192],[319.3,192],[319.2,192],[319.3,192],[319.7,192],[319.9,192],[319.8,191.9],[319.3,191.4],[318.5,190.6],[317.7,190.1],[317,189.8],[316.4,189.5],[315.7,189],[314.8,188.5],[314.1,188.2],[313.7,187.8],[313.5,187.5],[313.5,187.1],[313.5,186.8],[313.7,186.3],[314.2,185.7],[315,185],[315.7,184.5],[316.1,183.8],[316.5,183.2],[316.8,182.5],[317,181.8],[317.2,181.1],[317.3,180.4],[317.4,179.7],[317.3,179],[317.1,178.5],[316.9,178],[316.6,177.5],[316.4,177],[316.2,176.3],[316,175.6],[315.8,174.9],[315.5,174.2],[315.2,173.6],[314.8,173.2],[314.5,173.1],[314.2,173.2],[314,173.5],[314,173.8],[313.8,174.2],[313.5,174.5],[313.2,175],[313.2,175.3],[313.3,175.6],[313.4,175.9],[313.1,176.3],[312.4,176.8],[311.3,177.3],[310.2,177.7],[309.1,178],[308.1,178.5],[307.2,179],[306.1,179.3],[305.1,179.6],[304.3,179.9],[303.7,180.1],[303.2,180.4],[302.6,180.6],[302.1,180.8],[301.1,181],[299.7,181.2],[297.9,181.4],[295.7,181.7],[292.9,182],[290,182.3],[288,182.5],[287.2,182.5],[286.9,182.5],[286.8,182.7],[287.5,182.8],[289,183],[291.2,183],[293.7,183],[296.3,183],[299,183],[302.2,183],[305.4,183.2],[307.8,183.5],[309.4,183.8],[310.5,184],[311.5,184],[312.3,184],[313,184],[313.5,184],[314,184],[314.3,184],[314.7,184],[315.2,184],[316,184],[316.8,184],[317.7,184.2],[318.5,184.3],[319.3,184.5],[320.1,184.5],[320.6,184.5],[320.7,184.5],[320.5,184.5],[320,184.5],[319.5,184.5],[318.8,184.5],[318.1,184.5],[317.3,184.5],[316.3,184.5],[314.9,184.5],[313.3,184.5],[311.5,184.5],[309.7,184.5],[308,184.5],[306.2,184.5],[304.1,184.3],[302,184.2],[300,184],[298.1,184]],"alisa":[[313.1,181],[310.9,180.8],[308.4,180.3],[305.8,179.8],[303.2,179.4],[300.7,179.2],[298.4,179],[296.1,179],[293.8,179.2],[291.5,179.5],[289.3,179.8],[287.5,180],[286.5,180],[286.2,180.2],[286.2,180.4],[285.9,180.6],[285,180.9],[283.9,181.1],[282.7,181.3],[281.5,181.5],[280.4,181.5],[279.2,181.5],[278.2,181.5],[277.4,181.5],[276.6,181.5],[275.7,181.7],[274.6,181.8],[273.4,182],[272.2,182],[271,182],[269.9,182],[268.7,182],[267.4,182],[266.3,182],[265.5,182],[264.9,182],[264.4,182],[263.9,182],[263.3,181.8],[262.9,181.7],[262.5,181.5],[262.2,181.5],[262.3,181.5],[262.7,181.5],[263.4,181.5],[264,181.5],[264.7,181.5],[265.7,181.5],[267,181.5],[268.2,181.3],[269.5,181.2],[271.1,181],[272.5,181],[273.1,181],[272.8,181],[272.3,181],[271.8,181],[271.3,181],[270.9,180.8],[270.5,180.7],[270.2,180.5],[269.9,180.5],[269.6,180.5],[269.4,180.5],[269.1,180.3],[268.9,180.2],[268.7,180],[268.5,179.8],[268.3,179.7],[268,179.5],[267.7,179.5],[267.6,179.5],[267.7,179.3],[267.8,179.2],[268,179.2],[268,179.3],[268.2,179.5],[268.5,179.5],[268.9,179.3],[269.4,179.1],[270.1,178.9],[271.2,178.7],[272.4,178.5],[273.6,178.5],[274.9,178.5],[276.2,178.5],[277.5,178.3],[278.7,178.2],[279.8,178],[280.9,178],[281.9,178],[282.7,177.8],[283.5,177.7],[284.5,177.5],[285.7,177.5],[287.2,177.5],[289.3,177.3],[292.2,177.1],[295.5,176.9],[298.6,176.7],[301.7,176.7],[304.8,176.9],[307.9,177.1],[310.6,177.3],[313,177.5],[315.2,177.7],[317.2,177.8],[319.1,178],[321.1,178.2],[322.7,178.4],[323.8,178.6],[324.5,178.8],[325.1,179],[325.7,179.2],[326.3,179.5],[326.8,179.8],[327.3,180],[327.5,180],[327.7,180.2],[327.9,180.3],[328.1,180.5],[328.3,180.5],[328.5,180.5],[328.5,180.5],[328.7,180.5],[328.8,180.7],[329,180.8],[329.2,181],[329.3,181],[329.5,181],[329.5,181],[329.5,181],[329.7,181],[329.8,181.2],[329.8,181.3],[329.5,181.5],[329.2,181.5],[329,181.5],[329,181.5],[329,181.5],[328.8,181.5],[328.5,181.5],[328,181.5],[327.5,181.7],[327.2,181.8],[327.1,182],[327.5,182.2],[328.5,182.3],[330.1,182.5],[331.9,182.7],[333.6,183],[334.7,183.3],[335.5,183.5],[336,183.5],[336.3,183.5],[336.5,183.5],[336.5,183.5],[336.5,183.5],[336.5,183.5],[336.5,183.5],[336.5,183.5],[336.3,183.5],[336,183.5],[335.5,183.5],[335,183.5],[334.5,183.5],[334,183.3],[333.3,183.2],[332.7,183],[332.1,183],[331.5,183],[330.7,183],[329.5,182.8],[328,182.6],[326.3,182.4],[324.4,182.1],[322.2,181.9],[319.9,181.6],[317.6,181.4],[315.3,181.2]],"two-handles":[[336.3,162.8],[336.8,165],[337.7,166.1],[338.7,166.5],[339.6,166.5],[340.8,166.7],[342.4,166.8],[343.8,167],[345.1,167],[346.4,167],[347.5,167],[348.5,167],[349.7,167],[351.3,167],[353.2,166.8],[355.3,166.7],[357.5,166.5],[359.6,166.5],[361.3,166.3],[362.8,165.8],[364.2,165.3],[365.3,165],[366.1,164.9],[366.8,164.8],[367.5,164.9],[368,165.1],[368.5,165.3],[368.9,165.3],[369.3,165.1],[369.7,164.7],[369.9,164.2],[370,163.7],[370,163.3],[370,162.8],[370,162.1],[369.9,161.4],[369.6,160.8],[369,160.4],[368.3,160],[367.9,159.6],[367.6,159.2],[367.4,158.5],[367.2,157.7],[367.1,157.7],[367.6,159.1],[368.6,161.3],[369.9,162.6],[370.9,162.5],[371.4,160.9],[371.6,158.1],[371.8,156.3],[371.8,157],[371.5,159.3],[371,160.9],[370.3,161.3],[369,161.1],[367.3,161],[365.5,160.7],[363.4,160.3],[360.9,159.8],[357.6,158.7],[354,156.1],[351.1,152.8],[348.7,150.7],[345.9,150.4],[342.4,150.7],[339.3,150.8],[336.5,150.6],[333.1,150.5],[328.7,150.5],[323.9,150.7],[319.8,150.8],[317.5,150.7],[316.6,150.3],[316.1,149.7],[315.5,149.8],[315.3,151.8],[315.3,155.1],[315.2,157.1],[314.8,157.3],[314.6,157.4],[314.5,157.9],[314.6,158.3],[314.8,158.3],[315.2,157.4],[315.6,154],[316,148.8],[316.5,146],[316.9,146.4],[317.3,147.9],[317.9,149.4],[318.4,150.6],[318.8,151.6],[319.1,152.5],[319.3,153.2],[319.4,153.8],[319,154.4],[318.2,155.2],[317.5,156],[317.3,156.8],[317.8,157.3],[318.7,157.5],[320,157.7],[321.4,157.8],[322.6,158],[323.6,158.2],[324.4,158.5],[325.3,158.8],[326.5,159],[327.8,159],[328.9,158.8],[329.8,158.7],[330.7,158.5],[331.5,158.5],[332.5,158.5],[333.3,158.5],[334,158.5],[334.6,158.5],[335.2,158.9],[335.7,160.2]],"spots":[[183.6,293.5],[182,290],[181.6,288.7],[181.7,288.5],[182,288.5],[182.3,288.7],[182.4,289.1],[182.3,289.9],[182.2,291.7],[182,294.5],[182.1,297.1],[182.5,299],[183.2,300.2],[183.7,301],[183.4,301.7],[181.8,302.5],[179,303.3],[176.7,303.8],[175.7,304],[175.6,304.2],[175.8,304.5],[176,304.8],[175.6,305.1],[174.3,305.4],[172.8,305.6],[170.7,305.8],[167.9,306.1],[164.8,306.7],[162.4,307.6],[161,308.7],[160.6,309.6],[160.4,310.2],[160.2,310.8],[160,311.3],[159.9,311.9],[159.3,312.6],[158,313.5],[156.6,314.7],[155.3,317.3],[154.5,320.8],[154.8,323.7],[156.2,325.4],[158,326.4],[159.3,326.8],[160.4,327.1],[161.7,327.4],[163.1,327.8],[165.3,328.5],[167.9,329.3],[169.8,330],[170.5,330.5],[170.3,330.8],[169.6,331],[169.3,331.2],[169.5,331.4],[170.1,331.6],[171.1,331.8],[171.7,332],[171.5,332.2],[171,332.4],[170.3,332.7],[169.5,333],[168.7,333.5],[168.1,333.8],[167.8,334],[168.2,334],[169.3,334.2],[170.8,334.3],[172.4,334.5],[173.8,334.5],[174.8,334.5],[175,334.5],[174.6,334.6],[174.2,334.7],[174.1,334.3],[174.5,333.6],[175.2,333.1],[175.7,332.9],[176,332.6],[176.3,332.2],[176.8,331.7],[177.2,331.3],[177.8,330.8],[178.3,330.7],[178.8,331],[179.3,331.1],[179.5,330.6],[179.5,330.1],[179.5,329.9],[179.5,329.6],[179.5,329.4],[179.5,329.1],[179.5,328.8],[179.5,328.5],[179.5,328],[179.5,327.5],[179.5,326.8],[179.5,325.7],[179.6,325.2],[180.1,326.6],[181.2,329.6],[182.9,331.6],[184.5,332.3],[185.3,332.4],[185.6,332.3],[186.3,332],[187.7,331.6],[189.8,331.2],[192.5,330.9],[195.3,330.8],[197.8,331.1],[199.8,331.5],[200.9,331.8],[201.5,332.1],[201.5,332.2],[200,332.1],[198.1,332],[197.6,332.1],[199,332.3],[201.7,332.1],[204.6,331.6],[207,330.8],[208.9,329.6],[210.5,328.7],[211.7,327.9],[212.5,327.1],[212.8,326.5],[211.8,326.2],[210.5,325.9],[210.1,325.4],[210.6,324.5],[211.6,323.8],[212.5,323],[212.9,321.9],[212.9,320.8],[212.7,320],[212,319.9],[210.4,320.4],[208.4,320.5],[206.8,319.2],[206.2,316.6],[206.3,314.2],[207.5,313],[209.7,311.9],[211.7,310.5],[213.1,309.4],[213.7,308.5],[213.9,307.6],[213.6,306.9],[213,306.7],[212.1,306.8],[211.1,306.8],[210.3,306.7],[209.7,306.7],[208.8,306.8],[207.4,306.8],[205.7,306.6],[204.2,306.4],[203,306],[202,305.4],[200.9,304.8],[200,304.3],[199.4,304.1],[198.8,304],[197.9,303.8],[196.8,303.6],[195.7,303.3],[194.6,302.9],[193.7,302.3],[192.9,301.7],[192.2,301.2],[191.5,301],[190.9,301],[190.2,301],[189.7,301],[189.3,301],[188.8,301.2],[188.2,301.3],[187.3,300.7],[185.8,298.1]]}
centers['fruit-basket']=[[476.3, 220.0], [465.3, 220.0], [458.0, 220.0], [454.3, 220.0], [453.0, 220.0], [453.0, 220.0], [453.5, 220.0], [454.2, 220.0], [455.1, 220.0], [456.1, 220.0], [457.3, 220.0], [458.4, 220.0], [459.5, 220.0], [460.7, 220.0], [461.8, 220.0], [463.0, 220.0], [464.1, 220.0], [465.3, 220.0], [466.5, 220.0], [467.6, 220.0], [468.6, 220.0], [469.2, 220.0], [469.5, 220.0], [469.4, 220.0], [469.1, 220.0], [468.7, 220.0], [468.2, 220.0], [467.7, 220.0], [467.1, 220.0], [466.5, 220.0], [465.8, 220.0], [465.0, 220.0], [464.2, 220.2], [463.7, 220.9], [463.4, 221.6], [463.4, 222.3], [463.7, 222.9], [463.9, 223.4], [464.0, 223.9], [463.7, 224.3], [463.0, 224.7], [462.0, 225.1], [460.8, 225.5], [459.3, 226.1], [457.7, 226.8], [456.0, 227.6], [454.3, 228.4], [452.5, 229.2], [450.8, 229.9], [449.2, 230.4], [447.7, 230.9], [446.3, 231.2], [444.8, 231.4], [443.5, 231.5], [442.2, 231.5], [441.1, 231.4], [440.1, 231.3], [439.2, 231.2], [438.7, 231.0], [438.5, 230.8], [438.8, 230.5], [439.3, 230.3], [439.9, 230.1], [440.6, 230.0], [441.3, 229.9], [442.1, 229.8], [443.0, 229.6], [444.0, 229.5], [445.1, 229.4], [446.3, 229.4], [447.6, 229.5], [448.8, 229.6], [449.9, 229.7], [450.8, 229.8], [451.7, 229.9], [452.5, 230.0], [453.1, 230.0], [453.6, 230.0], [454.2, 230.1], [454.8, 230.1], [455.6, 230.1], [456.5, 230.0], [457.5, 229.8], [458.5, 229.6], [459.5, 229.6], [460.7, 229.7], [462.1, 230.0], [463.6, 230.6], [465.1, 231.2], [466.5, 232.0], [467.9, 232.8], [469.1, 233.5], [470.1, 234.0], [470.6, 234.4], [470.7, 234.6], [470.3, 234.6], [469.7, 234.5], [468.9, 234.3], [468.1, 234.0], [467.3, 233.7], [466.5, 233.5], [465.3, 233.3], [463.8, 233.3], [461.7, 233.4], [459.3, 233.6], [456.6, 233.7], [454.1, 233.7], [451.7, 233.5], [449.7, 233.3], [448.0, 233.0], [446.6, 232.8], [445.2, 232.7], [443.5, 232.6], [441.5, 232.7], [439.1, 232.8], [436.3, 232.9], [433.3, 232.9], [430.2, 232.7], [427.0, 232.5], [424.0, 232.2], [421.5, 231.8], [419.4, 231.4], [418.0, 231.0], [417.1, 230.8], [416.6, 230.6], [416.5, 230.4], [416.5, 230.3], [416.5, 230.1], [416.6, 229.9], [416.7, 229.6], [417.1, 229.3], [417.6, 229.0], [418.3, 228.6], [419.1, 228.1], [420.0, 227.6], [421.0, 227.0], [422.0, 226.6], [423.0, 226.2], [424.0, 225.9], [425.0, 225.6], [426.1, 225.4], [427.2, 225.1], [428.4, 224.8], [429.5, 224.4], [430.6, 224.0], [431.5, 223.6], [432.2, 223.2], [432.6, 222.8], [433.0, 222.4], [433.2, 221.9], [433.5, 221.3], [434.0, 220.7], [434.6, 220.1], [435.4, 220.0], [436.3, 220.0], [437.3, 220.0], [438.4, 220.0], [439.4, 220.0], [440.3, 220.0], [441.3, 220.0], [442.3, 220.0], [443.5, 220.0], [444.8, 220.0], [446.4, 220.0], [448.3, 220.0], [450.5, 220.0], [453.0, 220.0], [455.7, 220.0], [458.6, 220.0], [461.6, 220.0], [464.6, 220.0], [467.7, 220.0], [470.6, 220.0], [473.3, 220.0], [475.6, 220.0], [477.6, 220.0], [479.2, 220.0], [480.6, 220.0], [481.8, 220.0], [482.9, 220.0], [484.1, 220.0], [485.1, 220.0], [486.1, 220.0], [486.9, 220.0], [487.5, 220.0], [488.2, 220.0], [488.9, 220.0], [489.6, 220.0], [490.4, 220.0], [491.2, 220.0], [492.1, 220.0], [493.0, 220.0], [493.9, 220.0], [494.8, 220.0], [495.5, 220.0], [496.0, 220.0], [496.3, 220.0], [496.4, 222.9], [496.4, 226.0], [496.3, 227.5], [496.1, 227.9], [496.0, 227.9], [496.2, 227.7], [496.7, 227.4], [497.5, 227.2], [498.6, 226.9], [499.7, 226.4], [500.7, 225.9], [501.6, 225.3], [502.3, 224.8], [502.8, 224.5], [503.3, 224.3], [503.9, 224.0], [504.5, 223.6], [505.2, 223.1], [505.7, 222.7], [505.9, 222.2], [506.1, 221.8], [506.2, 221.4], [506.5, 221.0], [506.9, 220.5], [507.2, 220.1], [507.6, 220.0], [507.9, 220.0], [508.3, 220.0], [508.7, 220.0], [509.3, 220.0], [510.0, 220.0], [510.7, 220.0], [511.3, 220.0], [511.8, 220.0], [512.2, 220.0], [512.6, 220.0], [512.8, 220.0], [512.8, 220.0], [512.5, 220.0], [511.0, 220.0], [507.1, 220.0], [499.7, 220.0], [488.7, 220.0]]
const nextSpins={"colourful-arch":{"width":744,"height":512,"count":150,"columns":6,"perSheet":30,"duration":5000},"yellow-cup":{"width":472,"height":404,"count":240,"columns":6,"perSheet":30,"duration":8000},"blue-rabbit":{"width":360,"height":512,"count":210,"columns":6,"perSheet":30,"duration":7000},"vegetable-basket":{"width":616,"height":334,"count":150,"columns":6,"perSheet":30,"duration":5000},"green-dancer":{"width":390,"height":512,"count":120,"columns":6,"perSheet":30,"duration":4000},"yellow-twist":{"width":672,"height":512,"count":120,"columns":6,"perSheet":30,"duration":4000},"blue-infinity":{"width":640,"height":360,"count":150,"columns":6,"perSheet":30,"duration":5000},"yellow-boat":{"width":778,"height":444,"count":120,"columns":6,"perSheet":30,"duration":4000},"colourful-bowl":{"width":530,"height":316,"count":150,"columns":6,"perSheet":30,"duration":5000},"green-twist":{"width":512,"height":910,"count":120,"columns":6,"perSheet":30,"duration":4000},"teal-basket":{"width":592,"height":440,"count":150,"columns":6,"perSheet":30,"duration":5000},"purple-green-landscape":{"width":910,"height":512,"count":180,"columns":6,"perSheet":30,"duration":6000,"material":"Cardboard and plasticine"},"colourful-cat":{"width":746,"height":512,"count":180,"columns":6,"perSheet":30,"duration":6000},"stick-dancer":{"width":512,"height":910,"count":180,"columns":6,"perSheet":30,"duration":6000,"material":"Plasticine and wood"},"purple-garden":{"width":512,"height":910,"count":180,"columns":6,"perSheet":30,"duration":6000,"material":"Cardboard and plasticine"},"green-dinosaur":{"width":530,"height":512,"count":180,"columns":6,"perSheet":30,"duration":6000},"tall-penguin":{"width":426,"height":512,"count":180,"columns":6,"perSheet":30,"duration":6000},"little-penguin":{"width":420,"height":362,"count":180,"columns":6,"perSheet":30,"duration":6000},"penguin-with-wings":{"width":420,"height":420,"count":180,"columns":6,"perSheet":30,"duration":6000},"tiny-penguin":{"width":420,"height":360,"count":180,"columns":6,"perSheet":30,"duration":6000}}
const staticMedia={"clay-picnic":{"photos":["media/clay-picnic.webp"],"video":"media/clay-picnic.mp4","shape":0.5625,"material":"Cardboard and plasticine"},"rainbow-heart":{"photos":["media/rainbow-heart-1.jpg","media/rainbow-heart-2.jpg"],"shape":0.75,"material":"Beads"},"colourful-decoration":{"photos":["media/colourful-decoration.jpg"],"shape":0.75,"material":"Cardboard and plasticine"},"sun-and-drawing":{"photos":["media/sun-and-drawing.jpg"],"shape":0.75,"material":"Cardboard and plasticine"},"blue-yellow":{"photos":["media/blue-yellow-1.jpg","media/blue-yellow-2.jpg"],"shape":0.75,"material":"Plasticine"},"clay-collection":{"photos":["media/clay-collection-1.jpg","media/clay-collection-2.jpg"],"shape":0.75,"material":"Plasticine"}}
const gallery=[['curly-tail','Curly Tail'],['red-bird','Red Bird'],['mama','Mama'],['tato','Papa'],['alisa','Alisa'],['two-handles','Two Handles'],['spots','Spots'],['fruit-basket','Fruit Basket'],["colourful-arch","Colourful Arch"],["yellow-cup","Yellow Cup"],["blue-rabbit","Blue Rabbit"],["vegetable-basket","Vegetable Basket"],["clay-picnic","Clay Picnic"],["rainbow-heart","Rainbow Heart"],["colourful-decoration","Colourful Decoration"],["green-dancer","Green Dancer"],["yellow-twist","Yellow Twist"],["blue-infinity","Blue Infinity"],["sun-and-drawing","Sun and Drawing"],["blue-yellow","Blue and Yellow"],["yellow-boat","Yellow Boat"],["colourful-bowl","Colourful Bowl"],["green-twist","Green Twist"],["clay-collection","Clay Collection"],["teal-basket","Teal Basket"],["purple-green-landscape","Purple and Green Landscape"],["colourful-cat","Colourful Cat"],["stick-dancer","Stick Dancer"],["purple-garden","Purple Garden"],["green-dinosaur","Green Dinosaur"],["tall-penguin","Tall Penguin"],["little-penguin","Little Penguin"],["penguin-with-wings","Penguin with Wings"],["tiny-penguin","Tiny Penguin"]].map(([id,title])=>({id,title,age:7,place:'Home',date:(nextSpins[id]||staticMedia[id]||['spots','fruit-basket'].includes(id))?'27 December 2026':'26 December 2026',material:staticMedia[id]?.material||nextSpins[id]?.material||(id==='two-handles'?'Cardboard and plasticine':'Plasticine')}))
const main=document.querySelector('main'),layouts=[...document.querySelectorAll('.layout button')]
const params=new URLSearchParams(location.search)
if(params.get('item')==='blue-walker')params.set('item','mama')
const selected=gallery.find(item=>item.id===params.get('item'))
function pageLink(id){
 const url=new URL(location.href)
 url.hash=''
 url.searchParams.delete('pose')
 url.searchParams.set('lang',lang)
 if(id)url.searchParams.set('item',id)
 else url.searchParams.delete('item')
 return url.href
}
function refreshLinks(){
 for(const link of document.querySelectorAll('a[data-item]'))link.href=pageLink(link.dataset.item)
}
// The gallery data is the single source of truth for the artwork picker.
const catalog=document.querySelector('#artwork-catalog')
const catalogButton=document.querySelector('#catalog-button')
const catalogSearch=catalog.querySelector('input')
const catalogResults=catalog.querySelector('.catalog-results')
const resultCount=catalog.querySelector('.catalog-count')
const catalogClose=catalog.querySelector('.catalog-close')
catalogButton.querySelector('.catalog-total').textContent=gallery.length
catalogButton.setAttribute('aria-label',t('Browse artworks')+' · '+gallery.length)
catalog.setAttribute('aria-label',t('Artwork index'))
catalogSearch.placeholder=t('Search by name')
catalogSearch.setAttribute('aria-label',t('Search artworks'))
catalogClose.setAttribute('aria-label',t('Close catalog'))
catalogClose.title=t('Close catalog')
catalog.querySelector('.catalog-title').textContent=t('Artwork index')
const normalizeSearch=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ł/g,'l').trim()
const catalogItems=gallery.slice().reverse().sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0))
function renderCatalog(){
 const words=normalizeSearch(catalogSearch.value).split(/\s+/).filter(Boolean)
 const matches=catalogItems.filter(item=>{
  const haystack=normalizeSearch([item.title,item.id,t(item.title),...(translations[item.title]||[]),item.date,t(item.date)].join(' '))
  return words.every(word=>haystack.includes(word))
 })
 resultCount.textContent=t(words.length?'Artworks found':'All artworks')+': '+matches.length
 catalogResults.replaceChildren()
 if(!matches.length){
  const empty=document.createElement('p');empty.className='catalog-empty';empty.textContent=t('No artworks found');catalogResults.append(empty);return
 }
 const groups=new Map()
 for(const item of matches){if(!groups.has(item.date))groups.set(item.date,[]);groups.get(item.date).push(item)}
 for(const [date,items] of groups){
  const section=document.createElement('section');section.className='catalog-group'
  const heading=document.createElement('h3');heading.textContent=t(date);section.append(heading)
  const list=document.createElement('ul')
  for(const item of items){
   const li=document.createElement('li'),link=document.createElement('a'),name=document.createElement('span')
   link.href=pageLink(item.id);name.textContent=t(item.title);link.append(name)
   const indicator=document.createElement('span');indicator.className='catalog-kind'
   indicator.textContent=staticMedia[item.id]?t(staticMedia[item.id].video?'Video':'Photo'):'360°'
   link.append(indicator)
   if(item.id===selected?.id)link.setAttribute('aria-current','page')
   li.append(link);list.append(li)
  }
  section.append(list);catalogResults.append(section)
 }
}
catalogButton.addEventListener('click',()=>{
 catalogSearch.value='';renderCatalog();catalog.showModal();document.body.classList.add('catalog-open');catalogSearch.focus({preventScroll:true})
})
catalogClose.addEventListener('click',()=>catalog.close())
catalog.addEventListener('click',e=>{if(e.target===catalog){const rect=catalog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)catalog.close()}})
catalog.addEventListener('close',()=>{document.body.classList.remove('catalog-open');catalogButton.focus({preventScroll:true})})
catalogSearch.addEventListener('input',renderCatalog)
const PAGE_SIZE=36
const pages=Math.max(1,Math.ceil(gallery.length/PAGE_SIZE))
const anchorIndex=gallery.findIndex(item=>item.id===location.hash.slice(1))
const requestedPage=Number.parseInt(params.get('page'),10)||1
const currentPage=anchorIndex>=0?Math.floor(anchorIndex/PAGE_SIZE)+1:Math.min(pages,Math.max(1,requestedPage))
function renderPagination(){
 if(pages<=1)return
 const pagination=document.createElement('nav');pagination.className='gallery-pagination';pagination.setAttribute('aria-label',t('Gallery pages'))
 function paginationLink(page,label,arrow){
  const element=document.createElement(page<1||page>pages?'span':'a');element.className='pagination-step'
  element.textContent=label;element.setAttribute('aria-label',label)
  if(element.tagName==='A'){const url=new URL(location.href);url.hash='';url.searchParams.delete('item');if(page===1)url.searchParams.delete('page');else url.searchParams.set('page',page);element.href=url.href}
  else element.setAttribute('aria-disabled','true')
  element.insertAdjacentHTML(arrow==='left'?'afterbegin':'beforeend',icon(arrow==='left'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'))
  return element
 }
 const status=document.createElement('span');status.textContent=t('Page')+' '+currentPage+' / '+pages
 pagination.append(paginationLink(currentPage-1,t('Previous page'),'left'),status,paginationLink(currentPage+1,t('Next page'),'right'))
 main.after(pagination)
}
if(selected){
 document.title=t(selected.title)+' · '+document.title
 const back=document.createElement('a')
 back.className='return-link'
 back.href=pageLink()+'#'+selected.id
 back.innerHTML=icon('M20 12H4m6-6-6 6 6 6')+t('Back to gallery')
 document.querySelector('.layout').replaceWith(back)
 mount(selected)
}else{for(const item of gallery.slice((currentPage-1)*PAGE_SIZE,currentPage*PAGE_SIZE))mount(item);renderPagination()}
refreshLinks()
translateLabels()
function measure(){
 if(!main.classList.contains('grid'))return
 for(const card of main.children)card.style.gridRowEnd='span '+Math.ceil(card.getBoundingClientRect().height+24)
}
function layout(view,focus){
 main.classList.toggle('grid',view==='grid')
 layouts.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.view===view))
 const url=new URL(location.href)
 if(view==='grid')url.searchParams.set('view','grid')
 else url.searchParams.delete('view')
 url.searchParams.delete('pose')
 if(focus?.matches('article'))url.hash=focus.id
 else url.hash=''
 history.replaceState(null,'',url)
 refreshLinks()
 document.querySelectorAll('.gallery-pagination a').forEach(link=>{const target=new URL(link.href);if(view==='grid')target.searchParams.set('view','grid');else target.searchParams.delete('view');link.href=target.href})
 measure()
 if(focus?.matches('article')){focus.scrollIntoView();focus.querySelector('.photos,.static-visual')?.focus({preventScroll:true})}
}
layouts.forEach(btn=>btn.onclick=()=>layout(btn.dataset.view))
if(!selected&&params.get('view')==='grid')layout('grid',document.getElementById(location.hash.slice(1)))
const observer=new ResizeObserver(measure)
for(const card of main.children)observer.observe(card)

function mount(item){
if(staticMedia[item.id])return mountStatic(item)
const cfg=nextSpins[item.id],portrait=item.id==='spots'||!!(cfg&&cfg.height>cfg.width),points=cfg?Array.from({length:cfg.count},()=>[cfg.width/2,cfg.height/2]):centers[item.id],frameCount=points.length
const columns=cfg?.columns??(portrait?10:frameCount===168?7:6), perSheet=cfg?.perSheet??(frameCount===168?56:60)
const hd=item.id==='fruit-basket',fw=cfg?.width??(hd?910:portrait?360:640),fh=cfg?.height??(hd?512:portrait?640:360)
const [baseWidth,baseHeight]=cfg?[cfg.width/1.2,cfg.height/1.2]:{'curly-tail':[450,318],'red-bird':[390,250],mama:[434,314],tato:[490,358],alisa:[440,336],'two-handles':[430,322],spots:[322,402],'fruit-basket':[650,367]}[item.id]
// Give each turn a fixed viewing area, 20% wider and taller than before.
const vw=Math.round(baseWidth*1.2),vh=Math.round(baseHeight*1.2)
const el=document.createElement('article')
el.className='showPhotos arched'+(portrait?' portrait':'')
el.id=item.id
el.style.setProperty("--shape",vw/vh)
el.innerHTML=`<section><div class="stage"><div class="photos" tabindex="0" role="region" aria-label="Original photos">
<canvas width="${vw}" height="${vh}" class="spin" role="img" aria-label="${t(item.title)} · ${t('Drag to rotate')}"></canvas>
${button('Previous photo','M15 5l-7 7 7 7','back')}
${button('Next photo','M9 5l7 7-7 7','next')}
<span class="count" aria-live="polite"></span></div>
<button type="button" class="play-spin"></button>
${button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')}
</div><div class="views film"></div></section>
<aside><span class="tag">${item.material||"Plasticine"}</span><h2>${item.title}<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 15Q129 6 223 13"/></svg></h2>
<dl><div><dt>${icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')}Recorded</dt><dd>${item.date}</dd></div>
<div><dt>${icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')}Place</dt><dd>${item.place}</dd></div>
<div><dt>${icon('M4 21V11h16v10M2 21h20M4 15q2 3 4 0 2 3 4 0 2 3 4 0 2 3 4 0M12 11V7m0-3v-2')}Alice’s age</dt><dd>${item.age} years old</dd></div></dl>
</aside>`
main.append(el)
if(!selected){
const heading=el.querySelector('h2')
const titleLink=document.createElement('a')
titleLink.dataset.item=item.id
titleLink.className='item-title'
titleLink.append(heading.firstChild)
heading.prepend(titleLink)
const details=document.createElement('a')
details.dataset.item=item.id
details.className='detail'
details.innerHTML='View details '+icon('M4 12h16m-6-6 6 6-6 6')
details.setAttribute('aria-label',t('View details')+' · '+t(item.title))
el.querySelector('section').append(details)
}

const $=s=>el.querySelector(s),stage=$('.stage'),strip=$('.film'),photos=$('.photos'),spin=$('.spin')
const wrap=n=>(Math.round(n)%frameCount+frameCount)%frameCount
let position=0,drag=null
const cache=new Map()
const startFrames=Array.from({length:6},(_,i)=>i*frameCount/6)
const thumbs=[]
function drawFrame(target,i,src){
 const [cx,cy]=points[i],x=Math.round(cx-vw/2),y=Math.round(cy-vh/2)
 const left=Math.max(x,0),top=Math.max(y,0)
 const w=Math.min(fw,x+vw)-left,h=Math.min(fh,y+vh)-top
 const idx=i%perSheet
 const ctx=target.getContext('2d')
 ctx.clearRect(0,0,vw,vh)
 ctx.drawImage(src,(idx%columns)*fw+left,Math.floor(idx/columns)*fh+top,w,h,left-x,top-y,w,h)
}
function sheet(k){
 if(!cache.has(k)){
  const src=new Image()
  cache.set(k,src)
  src.onload=()=>{
   if(cache.get(k)!==src)return
   if(Math.floor(position/perSheet)===k)drawFrame(spin,position,src)
   startFrames.forEach((f,i)=>{if(Math.floor(f/perSheet)===k)drawFrame(thumbs[i],f,src)})
  }
  src.onerror=()=>cache.delete(k)
  src.src='smooth/'+(item.id==='two-handles'?'handles-half':item.id)+k+'.webp'
 }
 return cache.get(k)
}
function warm(){for(let k=0;k<frameCount/perSheet;k++)sheet(k)}
function setFrame(target,i){
 const src=sheet(Math.floor(i/perSheet))
 if(src.complete&&src.naturalWidth)drawFrame(target,i,src)
}
for(const [n,i] of startFrames.entries()){
 const btn=document.createElement('button')
 btn.setAttribute('aria-label',t('View photo')+' '+(n+1))
 const thumb=document.createElement('canvas')
 thumb.width=vw;thumb.height=vh;thumbs.push(thumb)
 btn.append(thumb)
 btn.onclick=()=>{pauseSpin();turn(i)}
 strip.append(btn)
}
if(cfg){
 const preview=new Image()
 preview.onload=()=>{const w=preview.naturalWidth/6,h=preview.naturalHeight;thumbs.forEach((canvas,i)=>{const ctx=canvas.getContext('2d');ctx.clearRect(0,0,vw,vh);ctx.drawImage(preview,i*w,0,w,h,0,0,vw,vh)})}
 preview.src='smooth/'+item.id+'-thumbs.webp'
}
let recycle
function releaseLater(){
 clearTimeout(recycle)
 recycle=setTimeout(()=>{if(timer===null&&!drag)cache.clear()},12000)
}
photos.addEventListener('pointerenter',warm)
photos.addEventListener('pointerdown',warm)
photos.addEventListener('pointerup',releaseLater)
const visibility=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){sheet(Math.floor(position/perSheet));if(!cfg||selected)warm();releaseLater()}
 else{pauseSpin();cache.clear()}
},{rootMargin:'120px'})
visibility.observe(stage)
const playback=$('.play-spin')
let timer=null
function playbackLabel(){
 const playing=timer!==null
 const label=t(playing?'Pause rotation':'Start rotation')
 playback.title=label
 playback.setAttribute('aria-label',label+' · '+t(item.title))
 playback.innerHTML=icon(playing?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 4l13 8-13 8z')+t(playing?'Pause':'Rotate')
}
function pauseSpin(){
 if(timer===null)return
 cancelAnimationFrame(timer)
 timer=null
 releaseLater()
 playbackLabel()
}
playback.onclick=()=>{
 if(timer!==null)return pauseSpin()
 warm()
 let last=0
 const tick=now=>{
  const step=(cfg?.duration??(hd?8000:6600))/frameCount
  if(!last)last=now
  if(now-last>=step){
   const next=wrap(position+1),src=sheet(Math.floor(next/perSheet))
   if(src.complete&&src.naturalWidth){turn(next);last=Math.max(last+step,now-step+.1)}
   else last=now
  }
  timer=requestAnimationFrame(tick)
 }
 timer=requestAnimationFrame(tick)
 playbackLabel()
}
playbackLabel()
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseSpin()})
window.addEventListener('pagehide',pauseSpin)
function turn(n){
 position=wrap(n)

 spin.hidden=false
 setFrame(spin,position)
 const hint='360° · '+t('Drag to rotate')
 if($('.count').textContent!==hint)$('.count').textContent=hint
 Array.from(strip.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',startFrames.indexOf(position)===k))
}
photos.onpointerdown=e=>{
 if(e.target.closest('button')||e.button!==0)return
 pauseSpin()
 drag={x:e.clientX,y:e.clientY,idx:position,id:e.pointerId}
 photos.setPointerCapture(e.pointerId)
}
photos.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>4)drag.moved=true
 const d=Math.round((e.clientX-drag.x)*frameCount/Math.max(300,photos.clientWidth*.85))
 if(wrap(d+drag.idx)!==position)turn(d+drag.idx)
}
photos.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<=4&&main.classList.contains('grid')&&!stage.classList.contains('large'))el.querySelector('.detail').click()
 drag=null
}
photos.onlostpointercapture=()=>drag=null
$('.back').onclick=()=>{pauseSpin();turn(position-frameCount/12)}
$('.next').onclick=()=>{pauseSpin();turn(position+frameCount/12)}
photos.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();pauseSpin();turn(position+(e.key==='ArrowRight'?1:-1))}
}
$('.count').textContent='360° · '+t('Drag to rotate')
$('.expand').onclick=function(){const open=stage.classList.toggle('large');this.title=t(open?'Close view':'Expand view');this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))$('.expand').click()})
}


function mountStatic(item){
 const media=staticMedia[item.id],el=document.createElement('article')
 el.className='static-card showPhotos arched';el.id=item.id;el.style.setProperty('--shape',media.shape)
 el.innerHTML='<section><div class="stage static-stage"><'+(selected?'div':'a')+' class="static-visual" '+(selected?'tabindex="0"':'data-item="'+item.id+'" aria-label="'+t(item.title)+'"')+'><img alt="'+t(item.title)+'" src="'+media.photos[0]+'" loading="'+(selected?'eager':'lazy')+'"></'+(selected?'div':'a')+'>'+button('Expand view','M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5','expand')+'</div><div class="static-switch"></div></section><aside><span class="tag">'+item.material+'</span><h2>'+item.title+'<svg class="line" viewBox="0 0 260 19" preserveAspectRatio="none"><path d="M4 13Q106 -2 256 9M41 9Q129 6 223 13"/></svg></h2><dl><div><dt>'+icon('M4 6h16v15H4zM8 3v5m8-5v5M4 11h16')+'Recorded</dt><dd>'+item.date+'</dd></div><div><dt>'+icon('M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0')+'Place</dt><dd>'+item.place+'</dd></div><div><dt>'+icon('M4 21V11h16v10M2 21h20M4 15q2 3 4 0 2 3 4 0 2 3 4 0 2 3 4 0M12 11V7m0-3v-2')+'Alice’s age</dt><dd>'+item.age+' years old</dd></div></dl></aside>'
 main.append(el)
 const stage=el.querySelector('.stage'),visual=el.querySelector('.static-visual'),img=visual.querySelector('img'),strip=el.querySelector('.static-switch')
 const expand=el.querySelector('.expand')
 expand.onclick=function(){const open=stage.classList.toggle('large');this.title=t(open?'Close view':'Expand view');this.setAttribute('aria-label',this.title);this.innerHTML=icon(open?'M5 5l14 14M19 5L5 19':'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5')}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('large'))expand.click()})
 if(!selected){
  const heading=el.querySelector('h2'),titleLink=document.createElement('a')
  titleLink.dataset.item=item.id;titleLink.className='item-title';titleLink.append(heading.firstChild);heading.prepend(titleLink)
  const details=document.createElement('a');details.dataset.item=item.id;details.className='detail';details.innerHTML='View details '+icon('M4 12h16m-6-6 6 6-6 6');details.setAttribute('aria-label',t('View details')+' · '+t(item.title));el.querySelector('section').append(details)
  return
 }
 if(media.photos.length===1&&!media.video)return
 let video=null,current=0;const controls=[]
 function select(index){
  current=index;const isVideo=index===media.photos.length
  if(isVideo){
   if(!video){video=document.createElement('video');video.controls=true;video.playsInline=true;video.muted=true;video.preload='metadata';video.poster=media.photos[0];video.src=media.video;video.setAttribute('aria-label',t('Video')+' · '+t(item.title));visual.append(video)}
   img.hidden=true;video.hidden=false
  }else{if(video){video.pause();video.hidden=true}img.src=media.photos[index];img.hidden=false}
  controls.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===current)))
 }
 media.photos.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t('View photo')+' '+(i+1));const thumb=document.createElement('img');thumb.src=src;thumb.alt='';b.append(thumb);b.onclick=()=>select(i);controls.push(b);strip.append(b)})
 if(media.video){const b=document.createElement('button');b.type='button';b.className='static-video-choice';b.innerHTML=icon('M6 4l13 8-13 8z')+t('Video');b.onclick=()=>select(media.photos.length);controls.push(b);strip.append(b)}
 select(0)
}
