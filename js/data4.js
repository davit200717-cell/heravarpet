(function(){
const B=(id,title,series,soc,codes,note)=>({id,title,html:`<div class="tw"><table><tr><th>Շարքեր</th><td>${series}</td></tr><tr><th>Բնորոշ պրոցեսորներ</th><td>${soc}</td></tr><tr><th>Ծառայողական ռեժիմներ և կոդեր</th><td>${codes}</td></tr><tr><th>Վերանորոգման նկատառում</th><td>${note}</td></tr></table></div><p class="tip">Կոդերը և կոճակները կարող են տարբերվել մոդելից, տարածաշրջանից և ծրագրի տարբերակից։ Գործելուց առաջ ստուգեք կոնկրետ մոդելի համարը (model number)։</p>`});
SITE.push({id:'models',icon:'📚',title:'Մոդելների տեղեկատու',intro:'Ապրանքանիշերի ընդհանուր տեղեկություններ (ոչ մոդել առ մոդել)։',pages:[
B('samsung','Samsung','Galaxy S, Z Fold / Flip, A, M','Exynos, Snapdragon, MediaTek','*#0*# թեստ-մենյու. Download mode՝ անջատած վիճակում երկու ձայնի կոճակը պահած USB միացնել (նոր մոդելներ)','Հետևի կափարիչը սոսնձված է. OLED-ը փխրուն է, տաքացնել զգուշորեն։'),
B('apple','Apple iPhone','SE, թվային շարք, Pro, Pro Max','Apple A-շարք','Recovery և DFU ռեժիմներ (տես «Android և iPhone» → iPhone)','Pentalobe պտուտակներ։ iPhone 15-ից USB-C, նախորդները՝ Lightning։'),
B('xiaomi','Xiaomi և POCO','Xiaomi, Xiaomi T, POCO F / X / M','Snapdragon, MediaTek Dimensity / Helio','*#*#6484#*#* թեստ-մենյու. Fastboot՝ Volume Down + Power','Bootloader-ի բացումը սահմանափակված է և պահանջում է հաշիվ։'),
B('redmi','Redmi','Redmi, Redmi Note, Redmi A / C','MediaTek Helio / Dimensity, Snapdragon','*#*#6484#*#*. Recovery՝ Volume Up + Power','Լիցքի բնիկը հաճախ առանձին ենթապլատայի վրա է, փոխարինումը հեշտ է։'),
B('huawei','Huawei','Pura / P, Mate, nova','Kirin, որոշ մոդելներում Snapdragon','*#*#2846579#*#* ProjectMenu (ոչ բոլոր մոդելներում)','Նոր մոդելները առանց Google ծառայությունների են, զգուշացրեք հաճախորդին reset-ից առաջ։'),
B('honor','Honor','Magic, թվային շարք, X','Snapdragon, MediaTek, հին մոդելներում Kirin','*#*#2846579#*#* որոշ հին մոդելներում','Կոր էկրաններով մոդելներում էկրանի փոխարինումը բարդ է։'),
B('moto','Motorola','Edge, Moto G, Moto E, razr','Snapdragon, MediaTek','Fastboot՝ Volume Down + Power. *#*#2486#*#* CQATest որոշ մոդելներում','razr-ի ծալովի էկրանը և ճկուն լարերը հատուկ զգուշություն են պահանջում։'),
B('pixel','Google Pixel','Pixel, Pixel a, Pro, Fold','Google Tensor (6-րդ սերնդից)','Fastboot՝ Volume Down + Power','Google-ը հրապարակում է գործարանային image-ներ և վերանորոգման ձեռնարկներ։'),
B('other','Oppo, vivo, realme, OnePlus, Tecno, Infinix','Տարբեր','Snapdragon, MediaTek, Unisoc','*#06# IMEI, *#*#4636#*#* ընդհանուր թեստ-ինֆո (ոչ բոլորում)','Մոդելի համարով փնտրել սխեման և դետալի համատեղելիությունը։')
]});
const G=(id,title,level,tools,steps,warn)=>({id,title,html:`<p><b>Բարդություն.</b> ${level}<br><b>Գործիքներ.</b> ${tools}</p>${warn?`<div class="warn">${warn}</div>`:''}<ol>${steps.map(s=>`<li><label><input type="checkbox"> ${s}</label></li>`).join('')}</ol><p class="tip">Սա ընդհանուր ուղեցույց է։ Կոնկրետ մոդելի պտուտակները, լարերի դասավորությունը և սոսնձի տեղը նայեք արտադրողի ձեռնարկում կամ iFixit-ում։</p>`});
SITE.push({id:'guides',icon:'📋',title:'Քայլ առ քայլ ուղեցույցներ',intro:'Նշեք կատարված քայլերը աշխատելիս։',pages:[
G('open','Հեռախոսի բացում','Սկսնակ','Ջերմաթիթեղ, ներծծիչ, լծակներ, պտուտակահաններ',['Ստուգել և գրանցել բոլոր ֆունկցիաները բացելուց առաջ','Անջատել հեռախոսը, հանել SIM սկուտեղը','Տաքացնել եզրերը (սովորաբար մոտ 70–80 °C, ճշտել մոդելի ուղեցույցով). մարտկոցը չտաքացնել','Ներծծիչով բարձրացնել, բարակ լծակով կտրել սոսինձը, խորը չմտնել','Պտուտակները դասավորել ըստ տեղի (տարբեր երկարություն ունեն)','Նախ անջատել մարտկոցի կոնեկտորը'],'Երկար պտուտակը սխալ անցքում կարող է ծակել պլատան։'),
G('battery','Մարտկոցի փոխարինում','Միջին','Լծակ, պլաստիկ քարտ, նոր մարտկոց և սոսինձ',['Լիցքը իջեցնել 25%-ից ցածր (ըստ մոդելի ուղեցույցի)','Բացել հեռախոսը, անջատել մարտկոցի կոնեկտորը','Սոսնձի ժապավենները քաշել դանդաղ, ցածր անկյան տակ','Եթե կտրվեն, թուլացնել միայն մոդելի ուղեցույցով թույլատրված եղանակով (IPA-ն դյուրավառ է), բարձրացնել պլաստիկ քարտով, առանց ծալելու','Նոր սոսինձ, նոր մարտկոց, միացնել','Ստուգել լիցքավորումը և տաքացումը մինչև փակելը'],'Մետաղե գործիք չօգտագործել։ Փքված մարտկոցի դեպքում աշխատել հատկապես զգույշ։'),
G('screen','Էկրանի փոխարինում','Միջին','Ջերմաթիթեղ, լծակներ, նոր մոդուլ, սոսինձ',['Բացել և անջատել մարտկոցը','Անջատել էկրանի լարերը','Անհրաժեշտության դեպքում տեղափոխել առջևի սենսորները և բարձրախոսի ցանցը','Նոր էկրանը միացնել <b>առանց սոսնձելու</b> և ստուգել պատկեր, սենսոր, լուսավորություն','Մաքրել հին սոսինձը, կպցնել, սեղմել հավասարաչափ','Վերջնական թեստ'],''),
G('port','Լիցքավորման բնիկի մաքրում և փոխարինում','Սկսնակ / Միջին','Փայտե ատամի փորիչ, IPA, պտուտակահաններ',['Լուպայով զննել բնիկը','Անջատած հեռախոսի բնիկը զգույշ մաքրել ոչ մետաղական գործիքով','Ստուգել այլ լարով և լիցքավորիչով','Եթե ենթապլատա է, փոխել ամբողջ ենթապլատան','Եթե բնիկը զոդված է մայր պլատային, ջերմապաշտպանիչ ժապավեն և ֆեն','Չափել VBUS-ը, ստուգել լիցքավորումն ու տվյալների փոխանցումը'],''),
G('water','Ջուրը մտած հեռախոս','Միջին','IPA 99%, խոզանակ, մանրադիտակ',['Անմիջապես անջատել, չլիցքավորել, կոճակները չսեղմել','Բացել և անջատել մարտկոցը','Հանել էկրանները (shield) միայն անհրաժեշտության դեպքում','Աղի կամ քաղցր հեղուկի դեպքում IPA-ն միայնակ բավարար չէ. օգտագործել պլատաների մասնագիտական մաքրիչ կամ ուլտրաձայնային լվացում, հետո IPA և չորացնել','Լիովին չորացնել, զննել կոռոզիան','Չափել սնուցման գծերի short-ը, հետո միայն սնուցել'],'Ջրից հետո հեռախոսը կարող է աշխատել և մի քանի շաբաթից փչանալ։ Հաճախորդին զգուշացրեք։')
]});
const D=`Լարում|Voltage|Напряжение
Հոսանք|Current|Ток
Դիմադրություն|Resistance|Сопротивление
Հզորություն|Power|Мощность
Կարճ միացում|Short circuit|Короткое замыкание
Կտրվածք|Open circuit|Обрыв
Ամբողջականության ստուգում|Continuity test|Прозвонка
Հող (ընդհանուր մինուս)|Ground (GND)|Земля
Մայր պլատա|Logic board / Motherboard|Материнская плата
Ենթապլատա|Sub-board|Субплата
Էկրան|Display|Дисплей
Սենսորային ապակի|Digitizer / Touchscreen|Тачскрин
Մարտկոց|Battery|Аккумулятор
Լիցքավորում|Charging|Зарядка
Լիցքավորման բնիկ|Charging port|Разъём зарядки
Ճկուն լար|Flex cable|Шлейф
Կոնեկտոր|Connector|Коннектор
Սնուցման կառավարիչ|PMIC|Контроллер питания
Պրոցեսոր|Processor (SoC)|Процессор
Հիշողություն|Storage / NAND|Память
Ռեզիստոր|Resistor|Резистор
Կոնդենսատոր|Capacitor|Конденсатор
Կոճ|Inductor / Coil|Катушка (дроссель)
Դիոդ|Diode|Диод
Տրանզիստոր|Transistor|Транзистор
Միկրոսխեմա|Integrated circuit (IC)|Микросхема
Քվարց|Crystal oscillator|Кварцевый резонатор
Ապահովիչ|Fuse|Предохранитель
Ուժեղացուցիչ (հզորության)|Power amplifier (PA)|Усилитель мощности
Անտենա|Antenna|Антенна
Բարձրախոս|Loudspeaker|Динамик
Խոսափող|Microphone|Микрофон
Թրթռիչ|Vibration motor|Вибромотор
Տեսախցիկ|Camera|Камера
Զոդում|Soldering|Пайка
Զոդիչ|Soldering iron|Паяльник
Ֆեն|Hot air gun|Термофен
Զոդ|Solder|Припой
Ֆլյուս|Flux|Флюс
Օպլետկա|Desoldering braid|Оплётка
Գնդիկավորում|Reballing|Реболлинг
Կոմպաունդ|Underfill|Компаунд
Պինցետ|Tweezers|Пинцет
Պտուտակահան|Screwdriver|Отвёртка
Մանրադիտակ|Microscope|Микроскоп
Սխեմա|Schematic|Схема
Կոռոզիա|Corrosion|Коррозия
Հոսակորուստ|Current leakage|Утечка тока
Ծրագրաշար|Firmware|Прошивка
Վերաթարմացում|Flashing|Перепрошивка
Բեռնման ցիկլ|Boot loop|Циклическая перезагрузка
Ախտորոշում|Diagnostics|Диагностика
Ստատիկ լիցք|Electrostatic discharge (ESD)|Статическое электричество`.split('\n').map(l=>l.split('|'));
window.DICT=D;
SITE.push({id:'dict',icon:'📖',title:'Տեխնիկական բառարան',intro:'Հայերեն, English, Русский։',pages:[{id:'all',title:'Բառարան',html:`<div data-tool="dict"></div>`}]});
SITE.push({id:'interactive',icon:'🎮',title:'Ինտերակտիվ գործիքներ',intro:'Սովորել փորձելով։',pages:[
{id:'sim',title:'Մուլտիմետրի սիմուլյատոր',html:'<p>Ընտրեք ռեժիմը և տարրը, հետո սեղմեք «Չափել»։ Թվերը ուսուցողական են։</p><div data-tool="sim"></div>'},
{id:'quiz',title:'Բաղադրիչների ճանաչում',html:'<div data-tool="quiz"></div>'},
{id:'view',title:'Սխեմաների դիտարկիչ',html:'<p>Ուսուցողական պարզեցված սխեմա (իրական մոդելի չէ)։ Սեղմեք տարրի վրա կամ մեծացրեք։</p><div data-tool="viewer"></div>'},
{id:'tree',title:'Ախտորոշման ծառ',html:'<div data-tool="tree"></div>'}
]});
SITE.push({id:'sources',icon:'🔗',title:'Աղբյուրներ',intro:'Ստուգելու և խորանալու համար։',pages:[{id:'list',title:'Վստահելի աղբյուրներ',html:`<ul>
<li><a href="https://www.ifixit.com/Device/Phone" target="_blank" rel="noopener">iFixit՝ հեռախոսների ուղեցույցներ</a></li>
<li><a href="https://support.apple.com/self-service-repair" target="_blank" rel="noopener">Apple Self Service Repair</a></li>
<li><a href="https://source.android.com/" target="_blank" rel="noopener">Android Open Source Project</a></li>
<li><a href="https://developer.android.com/tools/adb" target="_blank" rel="noopener">adb փաստաթղթեր</a></li>
<li><a href="https://developers.google.com/android/images" target="_blank" rel="noopener">Google Pixel գործարանային image-ներ</a></li>
<li><a href="https://batteryuniversity.com/" target="_blank" rel="noopener">Battery University</a></li>
<li><a href="https://www.usb.org/documents" target="_blank" rel="noopener">USB-IF փաստաթղթեր</a></li></ul>
<p>Նկարները Wikimedia Commons-ից են, հեղինակն ու լիցենզիան նշված են յուրաքանչյուրի տակ։ Տեքստերը ընդհանուր ուսումնական ամփոփում են և դեռ չեն ստուգվել մասնագետի կողմից. թվային արժեքները հաստատեք կոնկրետ մոդելի ձեռնարկով։</p>`}]});
})();
