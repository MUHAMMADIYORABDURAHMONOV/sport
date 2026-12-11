$(function(){
// Tarjimalar [uz,en,ru]
const D={home:['Bosh sahifa','Home','Главная'],all:['Barcha mahsulotlar','All products','Все товары'],clothes:['Sport kiyimlari','Sportswear','Одежда'],shoes:['Oyoq kiyimlari','Footwear','Обувь'],equipment:['Sport anjomlari','Equipment','Инвентарь'],accessories:['Aksessuarlar','Accessories','Аксессуары'],sale:['Chegirmalar','Sale','Скидки'],fav:['Sevimlilar','Favorites','Избранное'],cart:['Savat','Cart','Корзина'],about:['Biz haqimizda','About us','О нас'],contact:['Aloqa','Contact','Контакты'],login:['Kirish','Log in','Войти'],register:['Ro‘yxatdan o‘tish','Sign up','Регистрация'],profile:['Profil','Profile','Профиль'],logout:['Chiqish','Log out','Выйти'],
hero:['Harakatni bugun boshlang','Start moving today','Начните двигаться сегодня'],shop:['Xarid qilish','Shop now','За покупками'],seeSale:['Aksiya mahsulotlarini ko‘rish','View sale items','Смотреть акции'],saleT:['40% gacha chegirma','Up to 40% off','Скидки до 40%'],popular:['Ko‘p sotilganlar','Best sellers','Хиты продаж'],
q:['Mahsulot nomi yoki brend','Product or brand','Товар или бренд'],cat:['Kategoriya','Category','Категория'],brand:['Brend','Brand','Бренд'],min:['Narx dan','Min price','Цена от'],max:['Narx gacha','Max price','Цена до'],size:['O‘lcham','Size','Размер'],color:['Rang','Color','Цвет'],sort:['Saralash','Sort','Сортировка'],cheap:['Eng arzon','Cheapest','Дешевле'],exp:['Eng qimmat','Most expensive','Дороже'],new:['Eng yangi','Newest','Новинки'],sold:['Eng ko‘p sotilgan','Best selling','Популярные'],rating:['Reytingi yuqori','Top rated','По рейтингу'],reset:['Tozalash','Clear','Сбросить'],found:['Topildi','Found','Найдено'],none:['Hech narsa topilmadi','Nothing here yet','Ничего не найдено'],
add:['Savatga','Add to cart','В корзину'],details:['Batafsil','Details','Подробнее'],added:['Savatga qo‘shildi','Added to cart','Добавлено'],empty:['Savat bo‘sh','Your cart is empty','Корзина пуста'],sub:['Mahsulotlar','Subtotal','Товары'],disc:['Chegirma','Discount','Скидка'],ship:['Yetkazib berish','Delivery','Доставка'],total:['Jami','Total','Итого'],order:['Buyurtma berish','Checkout','Оформить заказ'],remove:['O‘chirish','Remove','Удалить'],
fname:['Ism','First name','Имя'],lname:['Familiya','Last name','Фамилия'],phone:['Telefon','Phone','Телефон'],email:['Email','Email','Эл. почта'],pass:['Parol','Password','Пароль'],pass2:['Parolni tasdiqlang','Confirm password','Повторите пароль'],id:['Email yoki telefon','Email or phone','Email или телефон'],region:['Viloyat','Region','Область'],city:['Shahar yoki tuman','City or district','Город или район'],address:['Manzil','Address','Адрес'],pay:['To‘lov turi','Payment','Оплата'],cash:['Naqd','Cash','Наличные'],card:['Karta (yetkazilganda)','Card on delivery','Картой при получении'],note:['Izoh','Comment','Комментарий'],msg:['Xabar','Message','Сообщение'],send:['Yuborish','Send','Отправить'],
ok:['Muvaffaqiyatli','Success','Успешно'],eAll:['Maydonlarni to‘g‘ri to‘ldiring','Fill in the fields correctly','Заполните поля правильно'],ePass:['Parol kamida 6 belgi va bir xil bo‘lsin','Passwords must match, 6+ characters','Пароли должны совпадать, от 6 знаков'],eExists:['Email yoki telefon band','Email or phone already used','Email или телефон занят'],eLogin:['Login yoki parol xato','Wrong login or password','Неверные данные'],done:['Buyurtmangiz qabul qilindi (demo)','Your order is accepted (demo)','Заказ принят (демо)'],num:['Buyurtma raqami','Order number','Номер заказа'],orders:['Buyurtmalarim','My orders','Мои заказы'],
black:['Qora','Black','Чёрный'],white:['Oq','White','Белый'],red:['Qizil','Red','Красный'],blue:['Ko‘k','Blue','Синий'],
desc:['mashg‘ulot va kundalik foydalanish uchun qulay model.','a comfortable choice for training and everyday use.','удобная модель для тренировок и каждого дня.'],
aboutT:['SPORT MAGAZIN — sport mahsulotlari do‘koni. Maqsadimiz sportni hamma uchun qulay qilish. Mahsulot sifati buyurtmadan oldin tekshiriladi. Yetkazib berish $5, $100 dan yuqori xaridga bepul.','SPORT MAGAZIN is a sports goods store. Our goal is to make sport accessible to everyone. Items are quality checked before dispatch. Delivery is $5, free over $100.','SPORT MAGAZIN — магазин спорттоваров. Наша цель — сделать спорт доступным. Качество проверяется перед отправкой. Доставка $5, бесплатно от $100.'],iDel:['Yetkazib berish', 'Delivery', 'Доставка'],iDelT:['Narxi $5, $100 dan yuqori xaridga bepul. Taxminiy muddat 1–5 kun.', '$5, free over $100. Estimated 1–5 days.', '$5, бесплатно от $100. Срок 1–5 дней.'],iPay:['To‘lov', 'Payment', 'Оплата'],iPayT:['Mahsulotni olganda naqd yoki karta bilan to‘lanadi.', 'Pay by cash or card when you receive the order.', 'Наличными или картой при получении.'],iRet:['Qaytarish va almashtirish', 'Returns and exchange', 'Возврат и обмен'],iRetT:['Ishlatilmagan mahsulotni 10 kun ichida almashtirish mumkin.', 'Unused items can be exchanged within 10 days.', 'Неиспользованный товар можно обменять за 10 дней.'],iSize:['O‘lchamlar jadvali', 'Size guide', 'Таблица размеров'],iSizeT:['S: 44–46, M: 46–48, L: 48–50, XL: 50–52. Oyoq: 40 = 25,5 sm, 41 = 26 sm, 42 = 27 sm, 43 = 27,5 sm.', 'S: 44–46, M: 46–48, L: 48–50, XL: 50–52. Feet: 40 = 25.5 cm, 41 = 26 cm, 42 = 27 cm, 43 = 27.5 cm.', 'S: 44–46, M: 46–48, L: 48–50, XL: 50–52. Обувь: 40 = 25,5 см, 41 = 26 см, 42 = 27 см, 43 = 27,5 см.'],iFaq:['Ko‘p so‘raladigan savollar', 'FAQ', 'Частые вопросы'],iFaqT:['Buyurtma qanday beriladi? Mahsulotni savatga qo‘shing va formani to‘ldiring.', 'How do I order? Add items to the cart and fill in the form.', 'Как заказать? Добавьте товар в корзину и заполните форму.'],buyers:['Xaridorlarga', 'For customers', 'Покупателям'],hours:['Har kuni 09:00–20:00', 'Daily 09:00–20:00', 'Ежедневно 09:00–20:00'],sample:['Shartlar va aloqa ma’lumotlari namunaviy.', 'Terms and contact details are samples.', 'Условия и контакты приведены для примера.'],addr:['Toshkent (namuna manzil)','Tashkent (sample address)','Ташкент (пример адреса)']};
// kalit|bo'lim|brendlar|narx|belgi|foto qidiruvi|uz|en|ru
const TYPES=`nike|shoes|Nike|90|👟|Nike sneakers|Krossovka|Sneakers|Кроссовки
adidas|shoes|Adidas|85|👟|Adidas sneakers|Krossovka|Sneakers|Кроссовки
puma|shoes|Puma|75|👟|Puma sneakers|Krossovka|Sneakers|Кроссовки
run|shoes|Asics,Nike,Adidas|95|👟|running shoes|Yugurish krossovkasi|Running shoes|Беговые кроссовки
boots|shoes|Nike,Adidas,Puma|80|👟|football boots|Futbol butsasi|Football boots|Бутсы
bshoe|shoes|Nike,Adidas,Puma|110|👟|basketball shoes|Basketbol krossovkasi|Basketball shoes|Баскетбольные кроссовки
kit|clothes|Adidas,Nike,Puma|45|👕|football jersey|Futbol formasi|Football kit|Футбольная форма
suit|clothes|Puma,Adidas,Nike|70|🧥|tracksuit|Sport kostyumi|Tracksuit|Спортивный костюм
tee|clothes|Nike,Puma,Reebok|22|👕|sports t-shirt|Futbolka|T-shirt|Футболка
short|clothes|Adidas,Nike,Reebok|25|🩳|sport shorts|Shortik|Shorts|Шорты
pants|clothes|Puma,Nike,Adidas|38|👖|sweatpants|Sport shimi|Track pants|Спортивные брюки
hoodie|clothes|Nike,Adidas,Reebok|55|🧥|hoodie|Hoodie|Hoodie|Худи
jacket|clothes|Puma,Adidas,Nike|75|🧥|sports jacket|Kurtka|Jacket|Куртка
fball|equipment|Adidas,Select,Nike|30|⚽|association football ball|Futbol to‘pi|Football|Футбольный мяч
bball|equipment|Spalding,Wilson,Molten|35|🏀|basketball ball|Basketbol to‘pi|Basketball|Баскетбольный мяч
vball|equipment|Mikasa,Molten,Wilson|32|🏐|volleyball ball|Voleybol to‘pi|Volleyball|Волейбольный мяч
racket|equipment|Wilson,Head,Babolat|120|🎾|tennis racket|Tennis raketkasi|Tennis racket|Теннисная ракетка
dumb|equipment|Domyos,York,Reebok|40|🏋️|dumbbell|Gantel|Dumbbell|Гантель
bar|equipment|York,Domyos,Eleiko|150|🏋️|barbell|Shtanga|Barbell|Штанга
pull|equipment|Domyos,York,Kettler|45|🤸|pull-up bar|Turnik|Pull-up bar|Турник
mat|equipment|Reebok,Domyos,Manduka|20|🧘|yoga mat|Yoga gilamchasi|Yoga mat|Коврик для йоги
gym|equipment|Kettler,Domyos,York|320|🚴|exercise machine gym|Trenajyor|Exercise machine|Тренажёр
bike|equipment|Giant,Trek,Merida|450|🚲|mountain bicycle|Velosiped|Bicycle|Велосипед
bag|accessories|Nike,Adidas,Puma|35|🎒|sports bag|Sport sumkasi|Sports bag|Спортивная сумка
bottle|accessories|Nike,Puma,Reebok|12|🍼|sports water bottle|Suv idishi|Water bottle|Бутылка
glove|accessories|Reebok,Adidas,Nike|18|🧤|sports gloves|Qo‘lqop|Gloves|Перчатки
watch|accessories|Garmin,Polar,Suunto|180|⌚|sports watch|Sport soati|Sports watch|Спортивные часы
guard|accessories|Nike,Adidas,Puma|20|🛡️|shin guard|Himoya vositasi|Protective gear|Защита
knee|accessories|Domyos,Reebok,McDavid|15|🦵|knee brace|Tizza bog‘lami|Knee support|Наколенник`.split('\n').map(l=>l.split('|'));
const COL={black:'#111',white:'#fff',red:'#e5342a',blue:'#2563eb'},CK=Object.keys(COL);
const P=[];TYPES.forEach(([key,cat,brands,price,icon,query,...name],i)=>{D[key]=name;[0,1,2,3,4,5].forEach(j=>{const n=P.length+1,br=brands.split(','),off=n%3==0?[15,25,40][i%3]:0,old=+price+j*8;
P.push({n,key,cat,query,j,icon,brand:br[j%br.length],model:['Active','Pro','Elite','Max','Air','Core'][j],old,off,price:Math.round(old*(1-off/100)),rate:(3.8+(n*7%13)/10).toFixed(1),sold:n*37%500,colors:[CK[n%4],CK[(n+1)%4],CK[(n+2)%4]],sizes:cat=='shoes'?['40','41','42','43']:cat=='clothes'?['S','M','L','XL']:key=='dumb'?['5 kg','10 kg','20 kg']:['STD'],img:`images/${cat}/${n}.svg`})})});
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('sm_'+k))??d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem('sm_'+k,JSON.stringify(v))}catch(e){}};
let L=load('lang',0),theme=load('theme','light'),cart=load('cart6',[]),favs=load('fav6',[]),users=load('users',[]),me=load('me',null),F={},PH=load('photos10',{});
const t=k=>D[k]?D[k][L]:k,esc=s=>$('<i>').text(s??'').html().replace(/"/g,'&quot;'),get=n=>P[n-1],name=p=>`${p.brand} ${t(p.key)} ${p.model}`,money=v=>'$'+v.toLocaleString('en-US');
const toast=m=>$('#toast').text(m).stop(true,true).fadeIn(100).delay(1800).fadeOut();
const local=(p,i)=>i?p.img.replace('.svg',`-${i+1}.svg`):p.img;
// Har mahsulotga 5 ta rasm: tur bo'yicha topilgan 15 ta fotodan
const pic=(p,i=0)=>{const l=PH[p.key];return l&&l.length?l[(p.j+i*6)%l.length]:local(p,i)};
const thumbs=p=>`<div class="thumbs">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<img class="th" src="${esc(pic(p,i))}" data-fb="${p.img}" alt="${esc(name(p))} ${i+1}" loading="lazy">`).join('')}</div>`;
const img=(p,c='zoom')=>`<img class="${c}" src="${esc(pic(p))}" data-fb="${p.img}" alt="${esc(name(p))}" loading="lazy">`;
document.addEventListener('error',e=>{const i=e.target;if(i.tagName=='IMG'&&i.dataset.fb&&i.getAttribute('src')!=i.dataset.fb)i.src=i.dataset.fb},true);
const card=(p,full)=>`<article class="p" data-n="${p.n}">${img(p,'zoom main')}${thumbs(p)}<div class="info"><div class="d-flex justify-content-between gap-2"><h3 class="h6 mb-0">${name(p)}</h3><button class="btn btn-sm fav" aria-label="${t('fav')}">${favs.includes(p.n)?'❤️':'🤍'}</button></div>
<div><span class="price">${money(p.price)}</span> ${p.off?`<s>${money(p.old)}</s> <span class="badge bg-danger">-${p.off}%</span>`:''}</div><small>⭐ ${p.rate}</small><small class="text-secondary">${t(p.key)}: ${t('desc')}</small>
<select class="form-select form-select-sm sz" aria-label="${t('size')}">${p.sizes.map(s=>`<option>${s}</option>`).join('')}</select>
<div class="d-flex gap-2">${p.colors.map((c,i)=>`<button class="dot ${i?'':'on'}" data-c="${c}" style="background:${COL[c]}" aria-label="${t(c)}" title="${t(c)}"></button>`).join('')}</div>
<div class="d-flex flex-wrap gap-2 mt-auto"><button class="btn btn-sm lime add">${t('add')}</button>${full?'':`<button class="btn btn-sm btn-outline-secondary view">${t('details')}</button>`}</div></div></article>`;
const grid=l=>l.length?`<div class="row g-3">${l.map(p=>`<div class="col-12 col-sm-6 col-lg-3">${card(p)}</div>`).join('')}</div>`:`<p class="text-center py-5">${t('none')}</p>`;
const CATS=['shoes','clothes','equipment','accessories'],page=()=>location.hash.slice(1)||'home';
const sel=(k,a,fn=t)=>`<div class="col-6 col-md-3"><select class="form-select" name="${k}" aria-label="${t(k)}"><option value="">${t(k)}</option>${a.map(x=>`<option value="${x}" ${F[k]==x?'selected':''}>${fn(x)}</option>`).join('')}</select></div>`;
const inp=(k,type='text')=>`<div class="col-6 col-md-3"><input class="form-control" name="${k}" type="${type}" min="0" placeholder="${t(k)}" value="${esc(F[k])}"></div>`;
function results(){const pg=page();let l=P.filter(p=>(!CATS.includes(pg)||p.cat==pg)&&(pg!='sale'||p.off)&&(!F.q||(name(p)+' '+p.query).toLowerCase().includes(F.q.toLowerCase().trim()))&&(!F.cat||p.cat==F.cat)&&(!F.brand||p.brand==F.brand)&&(!F.min||p.price>=+F.min)&&(!F.max||p.price<=+F.max)&&(!F.size||p.sizes.includes(F.size))&&(!F.color||p.colors.includes(F.color)));
const s={cheap:(a,b)=>a.price-b.price,exp:(a,b)=>b.price-a.price,new:(a,b)=>b.n-a.n,sold:(a,b)=>b.sold-a.sold,rating:(a,b)=>b.rate-a.rate}[F.sort];if(s)l.sort(s);$('#results').html(`<p>${t('found')}: ${l.length}</p>`+grid(l))}
const field=(k,type='text',req='required')=>`<div class="col-md-6"><label class="w-100">${t(k)}<input class="form-control" name="${k}" type="${type}" ${req} ${type=='tel'?'pattern="\\+?[0-9 ]{9,17}"':''}></label></div>`;
const form=(id,body,btn)=>`<form id="${id}" class="row g-2" novalidate>${body}<div class="col-12"><button class="btn lime w-100">${t(btn)}</button></div></form>`;
const note=k=>`<div class="col-12"><label class="w-100">${t(k)}<textarea class="form-control" name="${k}" ${k=='msg'?'required':''}></textarea></label></div>`;
const modal=()=>bootstrap.Modal.getOrCreateInstance('#modal'),side=()=>bootstrap.Offcanvas.getOrCreateInstance('#cart');
const open=(h,b)=>{$('#mTitle').text(h);$('#mBody').html(b);modal().show()};
const sums=()=>{const sub=cart.reduce((a,i)=>a+get(i.n).old*i.q,0),pay=cart.reduce((a,i)=>a+get(i.n).price*i.q,0),ship=pay&&pay<100?5:0;return{sub,disc:sub-pay,ship,total:pay+ship}};
const totals=s=>['sub','disc','ship','total'].map(k=>`<div class="d-flex justify-content-between"><span>${t(k)}</span><b>${k=='disc'?'−':''}${money(s[k])}</b></div>`).join('');
function drawCart(){save('cart6',cart);$('#count').text(cart.reduce((a,i)=>a+i.q,0));$('#cTitle').text(t('cart'));
$('#cBody').html(cart.length?cart.map((i,x)=>{const p=get(i.n);return `<div class="d-flex gap-2 border-bottom py-2" data-x="${x}"><img src="${esc(pic(p))}" data-fb="${p.img}" width="64" height="64" alt=""><div class="flex-grow-1"><b>${name(p)}</b><br><small>${i.size}, ${t(i.color)}, ${money(p.price)}</small><div><button class="btn btn-sm btn-outline-secondary qty" data-d="-1">−</button> ${i.q} <button class="btn btn-sm btn-outline-secondary qty" data-d="1">+</button> <button class="btn btn-sm btn-link text-danger del">${t('remove')}</button></div></div></div>`}).join('')+totals(sums())+`<button id="checkout" class="btn lime w-100 mt-3">${t('order')}</button>`:`<p>${t('empty')}</p>`)}
function render(){const pg=page();let h='';const title=`<h1 class="h2 mb-3">${t(pg)}</h1>`;
const banner=`<div class="sale my-4"><div class="art" data-art="sale" data-key="fball"></div><h2 class="fw-bold">${t('saleT')}</h2><a class="btn btn-light" href="#sale">${t('seeSale')}</a></div>`;
if(pg=='home')h=`<section class="hero"><div class="art" data-art="hero" data-key="run"></div><h1>${t('hero')}</h1><a class="btn lime btn-lg" href="#all">${t('shop')}</a></section><div class="row g-3 mt-1">${CATS.map(c=>`<div class="col-6 col-md-3"><a class="tile" href="#${c}">${img(P.find(p=>p.cat==c),'tile-img')}<b>${t(c)}</b></a></div>`).join('')}</div>${banner}<h2 class="h3 mb-3">${t('popular')}</h2>${grid([...P].sort((a,b)=>b.sold-a.sold).slice(0,16))}<div class="row g-3 mt-4">${['iDel','iPay','iRet','iSize'].map(k=>`<div class="col-md-6 col-lg-3"><div class="border rounded-3 p-3 h-100"><h3 class="h6 fw-bold">${t(k)}</h3><p class="mb-0 small">${t(k+'T')}</p></div></div>`).join('')}</div>`;
else if(pg=='fav')h=title+grid(P.filter(p=>favs.includes(p.n)));
else if(pg=='about')h=title+`<p class="lead">${t('aboutT')}</p>`;
else if(pg=='contact')h=title+`<p>📞 <a href="tel:+998000000000">+998 00 000 00 00</a><br>✉️ <a href="mailto:info@example.com">info@example.com</a><br><a href="https://t.me/" target="_blank" rel="noopener">Telegram</a> | <a href="https://instagram.com/" target="_blank" rel="noopener">Instagram</a><br>📍 ${t('addr')}</p>${form('fMsg',field('fname')+field('email','email')+note('msg'),'send')}`;
else h=title+(pg=='sale'?`<div class="sale mb-3"><h2>${t('saleT')}</h2></div>`:'')+`<form id="filters" class="row g-2 mb-3">${inp('q')}${sel('cat',CATS)}${sel('brand',[...new Set(P.map(p=>p.brand))],x=>x)}${sel('size',[...new Set(P.flatMap(p=>p.sizes))],x=>x)}${inp('min','number')}${inp('max','number')}${sel('color',CK)}${sel('sort',['cheap','exp','new','sold','rating'])}<div class="col-12"><button type="button" id="reset" class="btn btn-outline-secondary">${t('reset')}</button></div></form><div id="results"></div>`;
$('#app').html(h);
// O'z rasmingiz: images/banners/hero.jpg va sale.jpg
$('.art').each(function(){const k=this.dataset.art,web=(PH[this.dataset.key]||[])[0];$(this).css('background-image',`url("images/banners/${k}.jpg"),url("${web||'images/banners/'+k+'.svg'}")`)});if($('#results').length)results();
const li=(k,body)=>`<li class="nav-item">${body}</li>`,a=k=>li(k,`<a class="nav-link ${pg==k?'active fw-bold':''}" href="#${k}">${t(k)}</a>`),b=k=>li(k,`<button class="nav-link btn btn-link" data-dlg="${k}">${t(k)}</button>`);
$('#nav').html(['home','all',...['clothes','shoes','equipment','accessories'],'sale','fav'].map(a).join('')+b('cart')+a('about')+a('contact')+(me?b('profile'):b('login')+b('register')));
const IK=['iDel','iPay','iRet','iSize','iFaq'],fc=(h,b)=>`<div class="col-6 col-lg-3"><h3 class="h6 fw-bold text-white">${h}</h3>${b}</div>`;
$('#footer').html(`<div class="row g-4"><div class="col-12 col-lg-3"><h2 class="h3 text-white fw-bold">SPORT MAGAZIN</h2><p>${t('aboutT')}</p></div>${fc(t('cat'),CATS.concat('all','sale').map(k=>`<a href="#${k}">${t(k)}</a>`).join(''))}${fc(t('buyers'),IK.map(k=>`<a href="#" data-info="${k}">${t(k)}</a>`).join(''))}${fc(t('contact'),`<a href="tel:+998000000000">+998 00 000 00 00</a><a href="mailto:info@example.com">info@example.com</a><a href="https://t.me/" target="_blank" rel="noopener">Telegram</a><a href="https://instagram.com/" target="_blank" rel="noopener">Instagram</a><p>${t('addr')}<br>${t('hours')}</p>`)}</div><hr><small>${t('sample')}<br>© 2026 SPORT MAGAZIN</small>`);
$('html').attr({lang:['uz','en','ru'][L],'data-bs-theme':theme});$('#lang').val(L);drawCart()}
const keep=()=>{const y=scrollY;render();scrollTo(0,y)};
const dlg={cart:()=>side().show(),login:()=>open(t('login'),form('fLogin',field('id')+field('pass','password'),'login')),register:()=>open(t('register'),form('fReg',field('fname')+field('lname')+field('phone','tel')+field('email','email')+field('pass','password')+field('pass2','password'),'register')),
profile:()=>open(t('profile'),`<p>${['fname','lname','phone','email'].map(k=>`${t(k)}: <b>${esc(me[k])}</b>`).join('<br>')}</p><h3 class="h6">${t('orders')}</h3>${load('orders',[]).filter(o=>o.user==me.email).map(o=>`<p>${o.no}: ${money(o.total)}</p>`).join('')||'<p>—</p>'}<button id="logout" class="btn btn-danger">${t('logout')}</button>`)};
$(window).on('hashchange',()=>{F={};$('#menu').removeClass('show');render();scrollTo(0,0)});
$('#lang').on('change',function(){L=+this.value;save('lang',L);render()});
$('#theme').on('click',()=>{theme=theme=='light'?'dark':'light';save('theme',theme);keep()});
$('#cartBtn').on('click',dlg.cart);
const prod=el=>get($(el).closest('.p').data('n'));
$(document).on('click','[data-dlg]',function(){$('#menu').removeClass('show');dlg[this.dataset.dlg]()})
.on('click','.dot',function(){$(this).addClass('on').siblings().removeClass('on')})
.on('click','.add',function(){const c=$(this).closest('.p'),n=prod(this).n,size=c.find('.sz').val(),color=c.find('.dot.on').data('c'),f=cart.find(i=>i.n==n&&i.size==size&&i.color==color);f?f.q++:cart.push({n,size,color,q:1});drawCart();toast(t('added'))})
.on('click','.fav',function(){const n=prod(this).n;favs=favs.includes(n)?favs.filter(x=>x!=n):[...favs,n];save('fav6',favs);$(this).text(favs.includes(n)?'❤️':'🤍');if(page()=='fav')keep()})
.on('click','.view',function(){const p=prod(this);open(name(p),`${card(p,true)}<p class="mt-2">${t('brand')}: ${p.brand}<br>${t('cat')}: ${t(p.cat)}</p>`)})
.on('click','[data-info]',function(e){e.preventDefault();const k=this.dataset.info;open(t(k),`<p>${t(k+'T')}</p>`)})
.on('click','.th',function(){$(this).closest('.p').find('.main').attr({src:this.getAttribute('src'),'data-fb':this.dataset.fb})})
.on('click','.zoom',function(){$('#zoom').removeAttr('hidden').find('img').attr('src',this.src)})
.on('click','#zoom',function(){this.hidden=true})
.on('click','.qty',function(){const x=$(this).closest('[data-x]').data('x');cart[x].q+=+this.dataset.d;if(cart[x].q<1)cart.splice(x,1);drawCart()})
.on('click','.del',function(){cart.splice($(this).closest('[data-x]').data('x'),1);drawCart()})
.on('click','#checkout',()=>{side().hide();open(t('order'),totals(sums())+form('fOrder',field('fname')+field('lname')+field('phone','tel')+field('region')+field('city')+field('address')+`<div class="col-md-6"><label class="w-100">${t('pay')}<select class="form-select" name="pay"><option value="cash">${t('cash')}</option><option value="card">${t('card')}</option></select></label></div>`+note('note'),'order'));if(me)['fname','lname','phone'].forEach(k=>$(`#fOrder [name=${k}]`).val(me[k]))})
.on('click','#reset',()=>{F={};render()})
.on('click','#logout',()=>{me=null;save('me',me);modal().hide();render()})
.on('input change','#filters [name]',function(){F[this.name]=this.value;results()})
.on('submit','#filters',e=>e.preventDefault())
.on('submit','#fReg,#fLogin,#fOrder,#fMsg',function(e){e.preventDefault();const v=Object.fromEntries(new FormData(this));
if(!this.checkValidity()||Object.entries(v).some(([k,x])=>k!='note'&&!x.trim()))return toast(t('eAll'));
// Demo xesh: haqiqiy do'konda parol serverda saqlanadi
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7);
if(this.id=='fReg'){if(v.pass.length<6||v.pass!=v.pass2)return toast(t('ePass'));if(users.some(u=>u.email==v.email||u.phone==v.phone))return toast(t('eExists'));me={fname:v.fname,lname:v.lname,phone:v.phone,email:v.email,hash:hash(v.pass)};users.push(me);save('users',users);save('me',me)}
if(this.id=='fLogin'){const u=users.find(u=>(u.email==v.id||u.phone==v.id)&&u.hash==hash(v.pass));if(!u)return toast(t('eLogin'));me=u;save('me',me)}
if(this.id=='fMsg'){save('messages',[...load('messages',[]),v]);this.reset();return toast(t('ok'))}
if(this.id=='fOrder'){if(!cart.length)return toast(t('empty'));const s=sums(),no='SM-'+Date.now().toString().slice(-6),items=cart.map(i=>`<li>${name(get(i.n))} (${i.size}, ${t(i.color)}) × ${i.q} = ${money(get(i.n).price*i.q)}</li>`).join(''),count=cart.reduce((a,i)=>a+i.q,0);
save('orders',[...load('orders',[]),{...v,no,items:cart,total:s.total,user:me?me.email:''}]);cart=[];drawCart();return open(t('done'),`<p>${t('num')}: <b>${no}</b></p><ul>${items}</ul><p>${t('sub')}: ${count}</p>${totals(s)}`)}
modal().hide();render();toast(t('ok'))});
// Haqiqiy fotolar: Wikimedia Commons (internet kerak), topilmasa chizma qoladi
const Q=Object.fromEntries(`nike:Nike intitle:shoes|adidas:Adidas intitle:shoes|puma:Puma intitle:shoes|run:intitle:"running shoes"|boots:intitle:"football boots"|bshoe:basketball intitle:shoes|kit:football intitle:jersey|suit:intitle:tracksuit|tee:blank intitle:t-shirt|short:sport intitle:shorts|pants:intitle:sweatpants|hoodie:intitle:hoodie|jacket:sport intitle:jacket|fball:intitle:"soccer ball"|bball:ball intitle:basketball|vball:ball intitle:volleyball|racket:intitle:"tennis racket"|dumb:gym intitle:dumbbells -nebula|bar:intitle:barbell|pull:intitle:"pull-up bar"|mat:intitle:"yoga mat"|gym:intitle:treadmill|bike:intitle:"mountain bike"|bag:intitle:"sports bag"|bottle:sport intitle:bottle|glove:sport intitle:gloves|watch:wrist intitle:smartwatch|guard:intitle:"shin guard"|knee:intitle:"knee brace"`.split('|').map(x=>[x.slice(0,x.indexOf(':')),x.slice(x.indexOf(':')+1)]));
async function photos(){await Promise.all(TYPES.filter(x=>!PH[x[0]]).map(async x=>{try{const r=await fetch('https://commons.wikimedia.org/w/api.php?'+new URLSearchParams({action:'query',format:'json',origin:'*',generator:'search',gsrsearch:Q[x[0]]+' filetype:bitmap',gsrnamespace:6,gsrlimit:50,prop:'imageinfo',iiprop:'url',iiurlwidth:500})).then(r=>r.json());PH[x[0]]=Object.values(r.query.pages).sort((a,b)=>a.index-b.index).map(p=>p.imageinfo[0].thumburl)}catch(e){}}));save('photos10',PH);keep()}
render();photos();
// Chizma rasmlar yaratilishi uchun ro'yxat
window.PRODUCTS=P;
});
