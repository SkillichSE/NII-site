(function(){
var D={
 "sm_b_spin": {"ru": "Раскрутить лезвие", "en": "Spin the blade", "kk": "Жүзді айналдыру", "uk": "Розкрутити лезо"},
 "sm_b_spin_off": {"ru": "Остановить лезвие", "en": "Stop the blade", "kk": "Жүзді тоқтату", "uk": "Зупинити лезо"},
 "sm_b_flip": {"ru":"Перевернуть","en":"Flip over","kk":"Аудару","uk":"Перевернути"},
 "sm_b_flip_off": {"ru":"Вернуть","en":"Flip back","kk":"Қайтару","uk":"Повернути"},
 "sm_budget_label": {"ru": "Смета", "en": "Estimate", "kk": "Смета", "uk": "Кошторис"},
 "sm_weapon_v": {"ru": "Горизонтальный спиннер", "en": "Horizontal spinner", "kk": "Көлденең спиннер", "uk": "Горизонтальний спінер"},
 "sm_platform_v": {"ru": "ESP32", "en": "ESP32", "kk": "ESP32", "uk": "ESP32"},
 "sm_purpose_v": {"ru": "Бои роботов 3 кг", "en": "3 kg robot combat", "kk": "3 кг роботтар шайқасы", "uk": "Бої роботів 3 кг"},
 "sm_spent_v": {"ru": "≈ $220–330", "en": "≈ $220–330", "kk": "≈ $220–330", "uk": "≈ $220–330"},
 "sm_ctrl_label": {
  "ru": "Управление",
  "en": "Control",
  "kk": "Басқару",
  "uk": "Керування"
 },
 "sm_ctrl_v": {"ru": "FlySky FS-i6X", "en": "FlySky FS-i6X", "kk": "FlySky FS-i6X", "uk": "FlySky FS-i6X"},
 "sm_power_label": {
  "ru": "Питание",
  "en": "Power",
  "kk": "Қуат",
  "uk": "Живлення"
 },
 "sm_power_v": {"ru": "LiPo 4S 4000 мА·ч", "en": "LiPo 4S 4000 mAh", "kk": "LiPo 4S 4000 мА·сағ", "uk": "LiPo 4S 4000 мА·год"},
 "na": {
  "ru": "N/A",
  "en": "N/A",
  "kk": "N/A",
  "uk": "N/A"
 },
 "robot_name": {
  "ru": "Не включать",
  "en": "Do not turn on",
  "kk": "Қосуға болмайды",
  "uk": "Не вмикати"
 },
 "robot_name_proto": {
  "ru": "Не включать прототип",
  "en": "Do not turn on prototype",
  "kk": "Қосуға болмайды прототипі",
  "uk": "Прототип Не вмикати"
 },
 "robot_title_proto": {
  "ru": "Не <em>включать</em> прототип",
  "en": "Do not <em>turn on</em> prototype",
  "kk": "Қосуға <em>болмайды</em> прототипі",
  "uk": "Прототип Не <em>вмикати</em>"
 },
 "footer_big": {
  "ru": "Не включать",
  "en": "Do not turn on",
  "kk": "Қосуға болмайды",
  "uk": "Не вмикати"
 },
 "status_dev": {
  "ru": "В разработке",
  "en": "In development",
  "kk": "Әзірленуде",
  "uk": "У розробці"
 },
 "platform_value_2": {
  "ru": "ESP32",
  "en": "ESP32",
  "kk": "ESP32",
  "uk": "ESP32"
 },
 "purpose_value_2": {
  "ru": "Выиграть STEM-олимпиаду",
  "en": "Win the STEM Olympiad",
  "kk": "STEM олимпиадасында жеңіске жету",
  "uk": "Виграти STEM-олімпіаду"
 },
 "spent_label": {
  "ru": "Потрачено",
  "en": "Spent",
  "kk": "Жұмсалды",
  "uk": "Витрачено"
 },
 "spent_value": {
  "ru": "$0",
  "en": "$0",
  "kk": "$0",
  "uk": "$0"
 },
 "spent_value_2": {
  "ru": "~$100",
  "en": "~$100",
  "kk": "~$100",
  "uk": "~$100"
 },
 "hero_subtitle": {
  "ru": "НИИ Отвечаю щас полетит - инженерная команда",
  "en": "NII “I’m Answering, It’s About to Fly” - an engineering team",
  "kk": "НИИ «Жауап беремін, қазір ұшады» - инженерлік команда",
  "uk": "НИИ «Відповідаю, зараз полетить» - інженерна команда"
 },
 "view_the_robot": {
  "ru": "Смотреть робота",
  "en": "View the robot",
  "kk": "Роботты көру",
  "uk": "Дивитися робота"
 },
 "mission": {
  "ru": "Миссия",
  "en": "Mission",
  "kk": "Міндет",
  "uk": "Місія"
 },
 "mission_title": {
  "ru": "Инженерия<br>без лишних слов",
  "en": "Engineering<br>without the fluff",
  "kk": "Артық сөзсіз<br>инженерия",
  "uk": "Інженерія<br>без зайвих слів"
 },
 "mission_text": {
  "ru": "НИИ Отвечаю щас полетит - инженерная команда. Наш текущий робот - прототип названный «Не включать». Готовый робот появится позже.",
  "en": "NII “I’m Answering, It’s About to Fly” is an engineering team. Our current robot is the prototype named “Do not turn on”. The final robot will come later.",
  "kk": "НИИ «Жауап беремін, қазір ұшады» - инженерлік команда. Біздің қазіргі робот - «Қосуға болмайды» деп аталатын прототип. Дайын робот кейінірек пайда болады.",
  "uk": "НИИ «Відповідаю, зараз полетить» - інженерна команда. Наш поточний робот - прототип під назвою «Не вмикати». Готовий робот з’явиться пізніше."
 },
 "robots_menu": {
  "ru": "Роботы",
  "en": "Robots",
  "kk": "Роботтар",
  "uk": "Роботи"
 },
 "rotate_in_3d": {
  "ru": "Крутить в 3D",
  "en": "Rotate in 3D",
  "kk": "3D айналдыру",
  "uk": "Крутити в 3D"
 },
 "all_robots": {
  "ru": "Все роботы",
  "en": "All robots",
  "kk": "Барлық роботтар",
  "uk": "Усі роботи"
 },
 "drag_to_rotate": {
  "ru": "ТЯНИ, ЧТОБЫ ВРАЩАТЬ",
  "en": "DRAG TO ROTATE",
  "kk": "АЙНАЛДЫРУ ҮШІН СҮЙРЕҢІЗ",
  "uk": "ТЯГНИ, ЩОБ ОБЕРТАТИ"
 },
 "weapon_label": {
  "ru": "Оружие",
  "en": "Weapon",
  "kk": "Қару",
  "uk": "Зброя"
 },
 "weapon_value": {
  "ru": "Флиппер",
  "en": "Flipper",
  "kk": "Флиппер",
  "uk": "Фліппер"
 },
 "platform_label": {
  "ru": "Платформа",
  "en": "Platform",
  "kk": "Платформа",
  "uk": "Платформа"
 },
 "home": {
  "ru": "Главная",
  "en": "Home",
  "kk": "Басты бет",
  "uk": "Головна"
 },
 "status_value": {
  "ru": "Израсходован",
  "en": "Expended",
  "kk": "Жұмсалған",
  "uk": "Витрачений"
 },
 "do_not_turn_on_2": {
  "ru": "Не включать",
  "en": "Do not turn on",
  "kk": "Қосуға болмайды",
  "uk": "Не вмикати"
 },
 "footer_text": {
  "ru": "© 2026 НИИ Отвечаю щас полетит · Сделано командой Ski’s Team",
  "en": "© 2026 NII “I’m Answering, It’s About to Fly” · Made by Ski’s Team",
  "kk": "© 2026 НИИ «Жауап беремін, қазір ұшады» · Ski’s Team жасаған",
  "uk": "© 2026 НИИ «Відповідаю, зараз полетить» · Зроблено командою Ski’s Team"
 },
 "robots_label": {
  "ru": "Наши роботы",
  "en": "Our robots",
  "kk": "Біздің роботтар",
  "uk": "Наші роботи"
 },
 "name_label": {
  "ru": "Название",
  "en": "Name",
  "kk": "Атауы",
  "uk": "Назва"
 },
 "status_label": {
  "ru": "Статус",
  "en": "Status",
  "kk": "Мәртебесі",
  "uk": "Статус"
 },
 "platform_value": {
  "ru": "LEGO Education",
  "en": "LEGO Education",
  "kk": "LEGO Education",
  "uk": "LEGO Education"
 },
 "purpose_label": {
  "ru": "Назначение",
  "en": "Purpose",
  "kk": "Міндеті",
  "uk": "Призначення"
 },
 "purpose_value": {
  "ru": "Тест задумки",
  "en": "Concept test",
  "kk": "Идеяны сынау",
  "uk": "Тест задуму"
 },
 "robot_title": {
  "ru": "«Не <em>включать</em>»",
  "en": "“Do not <em>turn on</em>”",
  "kk": "«Қосуға <em>болмайды</em>»",
  "uk": "«Не <em>вмикати</em>»"
 },
 "specs_title": {
  "ru": "Характеристики",
  "en": "Specs",
  "kk": "Сипаттамасы",
  "uk": "Характеристики"
 },
 "presentation_label": {
  "ru": "Презентация",
  "en": "Presentation",
  "kk": "Презентация",
  "uk": "Презентація"
 },
 "presentation_title": {
  "ru": "Презентация робота",
  "en": "Robot presentation",
  "kk": "Робот презентациясы",
  "uk": "Презентація робота"
 },
 "watch_on_youtube": {
  "ru": "Смотреть на YouTube",
  "en": "Watch on YouTube",
  "kk": "YouTube-та көру",
  "uk": "Дивитися на YouTube"
 },
 "views": {
  "ru": "Ракурсы",
  "en": "Views",
  "kk": "Көріністер",
  "uk": "Ракурси"
 },
 "all_sides": {
  "ru": "Все стороны",
  "en": "All sides",
  "kk": "Барлық жағы",
  "uk": "Усі боки"
 },
 "warning": {
  "ru": "Предупреждение",
  "en": "Warning",
  "kk": "Ескерту",
  "uk": "Попередження"
 },
 "it_might_fly": {
  "ru": "Может полететь",
  "en": "It might fly",
  "kk": "Ұшып кетуі мүмкін",
  "uk": "Може полетіти"
 },
 "stage_1": {
  "ru": "Этап 1",
  "en": "Stage 1",
  "kk": "1-кезең",
  "uk": "Етап 1"
 },
 "prototype_do_not_turn_on_bui": {
  "ru": "Прототип «Не включать» собран",
  "en": "Prototype “Do not turn on” built",
  "kk": "«Қосуға болмайды» прототипі жасалды",
  "uk": "Прототип «Не вмикати» зібрано"
 },
 "stage_2": {
  "ru": "Этап 2",
  "en": "Stage 2",
  "kk": "2-кезең",
  "uk": "Етап 2"
 },
 "final_robot": {
  "ru": "Готовый робот",
  "en": "Final robot",
  "kk": "Дайын робот",
  "uk": "Готовий робот"
 },
 "stage_3": {
  "ru": "Этап 3",
  "en": "Stage 3",
  "kk": "3-кезең",
  "uk": "Етап 3"
 },
 "source_code": {
  "ru": "Открытый исходный код",
  "en": "Open source code",
  "kk": "Ашық бастапқы код",
  "uk": "Відкритий вихідний код"
 },
 "try_in_battle": {
  "ru": "Попробовать робота в бою",
  "en": "Try the robot in battle",
  "kk": "Роботты жекпе-жекте сынап көру",
  "uk": "Спробувати робота в бою"
 },
 "news_label": {
  "ru": "Последняя новость",
  "en": "Latest news",
  "kk": "Соңғы жаңалық",
  "uk": "Остання новина"
 },
 "news_empty": {
  "ru": "Новостей пока нет",
  "en": "No news yet",
  "kk": "Жаңалықтар әзірге жоқ",
  "uk": "Новин поки немає"
 },
 "intro_label": {
  "ru": "О проекте",
  "en": "About",
  "kk": "Жоба туралы",
  "uk": "Про проєкт"
 },
 "intro_title": {
  "ru": "Кто мы и что делаем",
  "en": "Who we are and what we do",
  "kk": "Біз кімбіз және не істейміз",
  "uk": "Хто ми і що робимо"
 },
 "intro_text": {
  "ru": "Мы — НИИ «Отвечаю щас полетит», команда инженеров. Мы строим робота «Не включать» и готовим его к STEM-олимпиаде. Здесь можно посмотреть робота, узнать, как идёт подготовка, и прочитать новости команды.",
  "en": "We are NII “I’m Answering, It’s About to Fly”, a team of engineers. We are building a robot called “Do not turn on” and getting it ready for the STEM Olympiad. Here you can see the robot, follow our progress and read team news.",
  "kk": "Біз — НИИ «Жауап беремін, қазір ұшады», инженерлер командасы. Біз «Қосуға болмайды» роботын жасап, STEM олимпиадасына дайындап жатырмыз. Мұнда роботты көруге, дайындық барысын білуге және команда жаңалықтарын оқуға болады.",
  "uk": "Ми — НИИ «Відповідаю, зараз полетить», команда інженерів. Ми будуємо робота «Не вмикати» і готуємо його до STEM-олімпіади. Тут можна подивитися робота, дізнатися, як іде підготовка, і прочитати новини команди."
 },
 "guide_1_t": {
  "ru": "Посмотри робота",
  "en": "See the robot",
  "kk": "Роботты көріңіз",
  "uk": "Подивись робота"
 },
 "guide_1_d": {
  "ru": "Фото, характеристики и открытый исходный код.",
  "en": "Photo, specs and open source code.",
  "kk": "Фото, сипаттамалар және ашық бастапқы код.",
  "uk": "Фото, характеристики та відкритий вихідний код."
 },
 "guide_2_t": {
  "ru": "Следи за подготовкой",
  "en": "Follow the progress",
  "kk": "Дайындықты қадағалаңыз",
  "uk": "Стеж за підготовкою"
 },
 "guide_2_d": {
  "ru": "Что уже готово и что ещё в работе — по шагам, с таймером до старта.",
  "en": "What is done and what is still in progress, step by step, with a countdown.",
  "kk": "Не дайын, не әлі жұмыста — қадам-қадаммен, санақ таймерімен.",
  "uk": "Що вже готово і що ще в роботі — крок за кроком, з таймером до старту."
 },
 "guide_3_t": {
  "ru": "Читай новости",
  "en": "Read the news",
  "kk": "Жаңалықтарды оқыңыз",
  "uk": "Читай новини"
 },
 "guide_3_d": {
  "ru": "Последняя новость команды — чуть ниже.",
  "en": "The team’s latest news is just below.",
  "kk": "Команданың соңғы жаңалығы — төменде.",
  "uk": "Остання новина команди — трохи нижче."
 },
 "soon": {
  "ru": "Скоро появится",
  "en": "Coming soon",
  "kk": "Жақында",
  "uk": "Скоро з’явиться"
 },
 "robots_intro": {
  "ru": "Выберите робота, чтобы увидеть фото, характеристики и исходный код.",
  "en": "Choose a robot to see its photo, specs and source code.",
  "kk": "Фото, сипаттамалар мен бастапқы кодты көру үшін роботты таңдаңыз.",
  "uk": "Оберіть робота, щоб побачити фото, характеристики та вихідний код."
 },
 "skip": {
  "ru": "К содержимому",
  "en": "Skip to content",
  "kk": "Мазмұнға өту",
  "uk": "До вмісту"
 },
 "hero_team": {
  "ru": "НИИ «Отвечаю щас полетит»",
  "en": "NII “I’m Answering, It’s About to Fly”",
  "kk": "НИИ «Жауап беремін, қазір ұшады»",
  "uk": "НИИ «Відповідаю, зараз полетить»"
 },
 "hero_sub2": {
  "ru": "Команда инженеров и исследователей, создающая любое железо и софт.",
  "en": "Engineering & research team building hardware and software of any kind.",
  "kk": "Кез келген аппараттық және бағдарламалық жасақтаманы жасайтын инженерлер мен зерттеушілер командасы.",
  "uk": "Команда інженерів і дослідників, яка створює будь-яке залізо та софт."
 },
 "our_robot": {
  "ru": "Наш робот",
  "en": "Our robot",
  "kk": "Біздің робот",
  "uk": "Наш робот"
 },
 "more_robot": {
  "ru": "Подробнее о роботе",
  "en": "More about the robot",
  "kk": "Робот туралы толығырақ",
  "uk": "Докладніше про робота"
 },
 "news_menu": {
  "ru": "Новости",
  "en": "News",
  "kk": "Жаңалықтар",
  "uk": "Новини"
 },
 "news_all_label": {
  "ru": "Все новости",
  "en": "All news",
  "kk": "Барлық жаңалықтар",
  "uk": "Усі новини"
 },
 "news_intro": {
  "ru": "Что нового у команды.",
  "en": "What’s new with the team.",
  "kk": "Команданың жаңалықтары.",
  "uk": "Що нового в команди."
 },
 "loc_menu": {
   "ru": "г. Рудный, Лицей №4",
   "en": "Rudny, Lyceum №4",
   "kk": "Рудный қ., №4 лицей",
   "uk": "м. Рудний, Ліцей №4"
 },
 "hw_menu": {
   "ru": "Железо",
   "en": "Hardware",
   "kk": "Темір",
   "uk": "Залізо"
 },
 "hw_intro": {
   "ru": "Роботы, ракеты и самолёты нашей команды. Выберите устройство, чтобы увидеть фото и характеристики.",
   "en": "Our team’s robots, rockets and aircraft. Choose a device to see its photo and specs.",
   "kk": "Біздің команданың роботтары, зымырандары мен ұшақтары. Фото мен сипаттамаларын көру үшін құрылғыны таңдаңыз.",
   "uk": "Роботи, ракети та літаки нашої команди. Оберіть пристрій, щоб побачити фото та характеристики."
 },
 "rockets_menu": {
   "ru": "Ракеты",
   "en": "Rockets",
   "kk": "Зымырандар",
   "uk": "Ракети"
 },
 "mass_label": {
   "ru": "Вес",
   "en": "Weight",
   "kk": "Салмағы",
   "uk": "Вага"
 },
 "mass_value": {
   "ru": "~700 г",
   "en": "~700 g",
   "kk": "~700 г",
   "uk": "~700 г"
 },
 "apogee_label": {
   "ru": "Апогей",
   "en": "Apogee",
   "kk": "Апогей",
   "uk": "Апогей"
 },
 "apogee_value": {
   "ru": "~1000 м",
   "en": "~1000 m",
   "kk": "~1000 м",
   "uk": "~1000 м"
 },
 "vmax_label": {
   "ru": "Макс. скорость",
   "en": "Max speed",
   "kk": "Ең жоғары жылдамдық",
   "uk": "Макс. швидкість"
 },
 "vmax_value": {
   "ru": "~300 м/с",
   "en": "~300 m/s",
   "kk": "~300 м/с",
   "uk": "~300 м/с"
 },
 "thrust_label": {
   "ru": "Сила тяги",
   "en": "Thrust",
   "kk": "Тарту күші",
   "uk": "Сила тяги"
 },
 "thrust_value": {
   "ru": "288 Н",
   "en": "288 N",
   "kk": "288 Н",
   "uk": "288 Н"
 }
,
 "planes_menu": {"ru": "Самолёты", "en": "Aircraft", "uk": "Літаки", "kk": "Ұшақтар"},
 "gb_name": {"ru": "Щебень", "en": "Sheben", "uk": "Щебінь", "kk": "Щебень"},
 "gb_intro": {"ru": "Самолёт схемы «летающее крыло» с толкающим винтом. Корпус и крыло собираются из отдельных деталей.", "en": "A flying-wing aircraft with a pusher propeller. The fuselage and wing are assembled from separate parts.", "uk": "Літак схеми «літаюче крило» з штовхальним гвинтом. Корпус і крило збираються з окремих деталей.", "kk": "«Ұшатын қанат» схемасындағы итеруші ауа бұрандалы ұшақ. Фюзеляж бен қанат бөлек бөлшектерден жиналады."},
 "gb_type": {"ru": "Схема", "en": "Layout", "uk": "Схема", "kk": "Схемасы"},
 "gb_type_v": {"ru": "Летающее крыло", "en": "Flying wing", "uk": "Літаюче крило", "kk": "Ұшатын қанат"},
 "gb_span": {"ru": "Размах", "en": "Wingspan", "uk": "Розмах", "kk": "Қанат ұзындығы"},
 "gb_span_v": {"ru": "697 мм", "en": "697 mm", "uk": "697 мм", "kk": "697 мм"},
 "gb_len_v": {"ru": "485 мм", "en": "485 mm", "uk": "485 мм", "kk": "485 мм"},
 "gb_hgt": {"ru": "Высота", "en": "Height", "uk": "Висота", "kk": "Биіктігі"},
 "gb_hgt_v": {"ru": "159 мм", "en": "159 mm", "uk": "159 мм", "kk": "159 мм"},
 "gb_prop": {"ru": "Винт", "en": "Propeller", "uk": "Гвинт", "kk": "Бұранда"},
 "gb_prop_v": {"ru": "Толкающий, в хвосте", "en": "Pusher, at the tail", "uk": "Штовхальний, в хвості", "kk": "Итеруші, құйрықта"},
 "rk_desc": {"ru": "Инженеры НИИ долго искали материал корпуса, который сочетал бы лёгкость, прочность и цену около нуля. Нашлась картонная втулка. Нос и стабилизаторы напечатаны пластиком. Самая дорогая деталь здесь двигатель, поэтому всё остальное устроено так, чтобы он не зря потратил свои деньги. Производитель не гарантирует, что ракета вернётся, но очень на это рассчитывает.", "en": "NII engineers searched long for an airframe material that was light, strong and cost next to nothing. They found a cardboard tube. The nose and fins are printed in plastic. The most expensive part is the motor, so everything else is arranged to make sure that money is not wasted. The manufacturer does not guarantee that the rocket will come back, but is really counting on it.", "uk": "Інженери НИИ довго шукали матеріал корпусу, який поєднував би легкість, міцність і ціну близько нуля. Знайшлася картонна втулка. Ніс і стабілізатори надруковані пластиком. Найдорожча деталь тут двигун, тому все інше влаштоване так, щоб ці гроші не пропали даремно. Виробник не гарантує, що ракета повернеться, але дуже на це розраховує.", "kk": "НИИ инженерлері жеңіл, берік және бағасы нөлге жуық корпус материалын ұзақ іздеді. Картон түтік табылды. Мұрны мен тұрақтандырғыштары пластиктен басылған. Мұндағы ең қымбат бөлшек қозғалтқыш, сондықтан қалғанының бәрі оған кеткен ақша босқа кетпейтіндей жасалған. Өндіруші зымыранның қайтып келетініне кепілдік бермейді, бірақ қатты үміттенеді."},
 "rk_files": {"ru": "Файлы", "en": "Files", "uk": "Файли", "kk": "Файлдар"},
 "f_plate": {"ru": "Детали для печати, PETG", "en": "Parts for printing, PETG", "uk": "Деталі для друку, PETG", "kk": "Басуға арналған бөлшектер, PETG"},
 "f_ork": {"ru": "Модель OpenRocket", "en": "OpenRocket model", "uk": "Модель OpenRocket", "kk": "OpenRocket моделі"},
 "f_eng": {"ru": "Кривая тяги двигателя", "en": "Motor thrust curve", "uk": "Крива тяги двигуна", "kk": "Қозғалтқыштың тарту қисығы"},
 "f_doc": {"ru": "Руководство по сборке (на русском)", "en": "Build guide (in Russian)", "uk": "Посібник зі складання (російською)", "kk": "Құрастыру нұсқаулығы (орыс тілінде)"},
 "rk_intro": {"ru": "Это должен быть первый опыт НИИ в ракетостроении.", "en": "This is meant to be NII’s first experience in rocketry.", "uk": "Це має стати першим досвідом НИИ в ракетобудуванні.", "kk": "Бұл НИИ-дің зымыран жасаудағы алғашқы тәжірибесі болуы тиіс."},
 "rk_mot1": {"ru": "РД1-100-7М", "en": "RD1-100-7M", "uk": "РД1-100-7М", "kk": "РД1-100-7М"},
 "rk_mot1s": {"ru": "РД1-100-7М-7", "en": "RD1-100-7M-7", "uk": "РД1-100-7М-7", "kk": "РД1-100-7М-7"},
 "rk_engine": {"ru": "Двигатель", "en": "Motor", "uk": "Двигун", "kk": "Қозғалтқыш"},
 "rk_len": {"ru": "Длина", "en": "Length", "uk": "Довжина", "kk": "Ұзындығы"},
 "rk_dia": {"ru": "Диаметр", "en": "Diameter", "uk": "Діаметр", "kk": "Диаметрі"},
 "rk_mass": {"ru": "Масса", "en": "Mass", "uk": "Маса", "kk": "Массасы"},
 "rk_apo": {"ru": "Апогей", "en": "Apogee", "uk": "Апогей", "kk": "Апогей"},
 "rk_vmax": {"ru": "Макс. скорость", "en": "Max. speed", "uk": "Макс. швидкість", "kk": "Макс. жылдамдық"},
 "rk_acc": {"ru": "Ускорение", "en": "Acceleration", "uk": "Прискорення", "kk": "Үдеу"},
 "rk_stab": {"ru": "Устойчивость", "en": "Stability", "uk": "Стійкість", "kk": "Орнықтылық"},
 "rk_len_v": {"ru": "61 см", "en": "61 cm", "uk": "61 см", "kk": "61 см"},
 "rk_dia_v": {"ru": "3,4 см", "en": "3.4 cm", "uk": "3,4 см", "kk": "3,4 см"},
 "rk_mass_v": {"ru": "359 г с двигателем (159 г без)", "en": "359 g with motor (159 g without)", "uk": "359 г з двигуном (159 г без)", "kk": "359 г қозғалтқышпен (159 г онсыз)"},
 "rk_apo_v": {"ru": "1085 м (расчёт)", "en": "1085 m (calculated)", "uk": "1085 м (розрахунок)", "kk": "1085 м (есептік)"},
 "rk_vmax_v": {"ru": "293 м/с (М 0,86)", "en": "293 m/s (Mach 0.86)", "uk": "293 м/с (М 0,86)", "kk": "293 м/с (М 0,86)"},
 "rk_acc_v": {"ru": "до 342 м/с²", "en": "up to 342 m/s²", "uk": "до 342 м/с²", "kk": "342 м/с² дейін"},
 "rk_stab_v": {"ru": "1,64 калибра", "en": "1.64 calibers", "uk": "1,64 калібра", "kk": "1,64 калибр"},
 "rk_e1": {"ru": "Недорогой серийный двигатель с вышибным зарядом. На нём отработаем конструкцию, оперение и систему спасения.", "en": "An inexpensive production motor with an ejection charge. We will use it to test the airframe, fins and recovery system.", "uk": "Недорогий серійний двигун з вибивним зарядом. На ньому відпрацюємо конструкцію, оперення та систему порятунку.", "kk": "Шығарғыш зарядты арзан сериялық қозғалтқыш. Онда конструкцияны, қанатшаларды және құтқару жүйесін сынаймыз."},
 "rk_thr_avg": {"ru": "Средняя тяга", "en": "Average thrust", "uk": "Середня тяга", "kk": "Орташа тарту"},
 "rk_thr_max": {"ru": "Макс. тяга", "en": "Max. thrust", "uk": "Макс. тяга", "kk": "Макс. тарту"},
 "rk_imp": {"ru": "Импульс", "en": "Impulse", "uk": "Імпульс", "kk": "Импульс"},
 "rk_burn": {"ru": "Время работы", "en": "Burn time", "uk": "Час роботи", "kk": "Жұмыс уақыты"},
 "rk_size": {"ru": "Размеры", "en": "Size", "uk": "Розміри", "kk": "Өлшемдері"},
 "rk_m": {"ru": "Масса", "en": "Mass", "uk": "Маса", "kk": "Массасы"},
 "rk_delay": {"ru": "Задержка", "en": "Delay", "uk": "Затримка", "kk": "Кідіріс"},
 "rk_v50": {"ru": "50 Н", "en": "50 N", "uk": "50 Н", "kk": "50 Н"},
 "rk_v120": {"ru": "120 Н", "en": "120 N", "uk": "120 Н", "kk": "120 Н"},
 "rk_vi1": {"ru": "92–100 Н·с", "en": "92–100 N·s", "uk": "92–100 Н·с", "kk": "92–100 Н·с"},
 "rk_v2s": {"ru": "2 с", "en": "2 s", "uk": "2 с", "kk": "2 с"},
 "rk_v7s": {"ru": "7 с", "en": "7 s", "uk": "7 с", "kk": "7 с"},
 "rk_sz1": {"ru": "Ø29 × 220 мм", "en": "Ø29 × 220 mm", "uk": "Ø29 × 220 мм", "kk": "Ø29 × 220 мм"},
 "rk_m1": {"ru": "180 г", "en": "180 g", "uk": "180 г", "kk": "180 г"},
 "rk_cut": {"ru": "Показать в разрезе", "en": "Show cutaway", "uk": "Показати в розрізі", "kk": "Қимада көрсету"},
 "rk_cut_off": {"ru": "Показать целиком", "en": "Show full view", "uk": "Показати повністю", "kk": "Толық көрсету"},
 "rk_lg_weight": {"ru": "Груз в носовом конусе", "en": "Nose cone weight", "uk": "Вантаж у носовому конусі", "kk": "Мұрын конусындағы жүк"},
 "rk_lg_chute": {"ru": "Парашют 30 см", "en": "Parachute, 30 cm", "uk": "Парашут 30 см", "kk": "Парашют 30 см"},
 "rk_lg_cord": {"ru": "Амортизатор", "en": "Shock cord", "uk": "Амортизатор", "kk": "Амортизатор"},
 "rk_lg_wad": {"ru": "Пыж (защита от огня)", "en": "Flame protector wadding", "uk": "Пиж (захист від вогню)", "kk": "Жалыннан қорғайтын пыж"},
 "rk_lg_motor": {"ru": "Двигатель РД1-100-7М", "en": "Motor RD1-100-7M", "uk": "Двигун РД1-100-7М", "kk": "РД1-100-7М қозғалтқышы"},
 "rk_lg_ring": {"ru": "Упор двигателя", "en": "Motor block ring", "uk": "Упор двигуна", "kk": "Қозғалтқыш тірегі"},
 "news_more": {"ru":"Другие новости","en":"More news","uk":"Інші новини","kk":"Басқа жаңалықтар"}
};
var LANGS=['ru','en','kk','uk'];
function detectLang(){
var saved=null;
try{saved=localStorage.getItem('lang')}catch(e){}
if(saved&&LANGS.indexOf(saved)>-1)return saved;
var list=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||'ru'];
for(var i=0;i<list.length;i++){
var c=String(list[i]).toLowerCase().slice(0,2);
if(LANGS.indexOf(c)>-1)return c;
}
return 'ru';
}
var L=detectLang();
var LG={hero:{ru:['https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/logo-hero.png',1123,520,'НИИ'],o:['https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/logo-hero-latin.png',908,520,'NII']},wide:{ru:['https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/logo-wide.png',358,80,'НИИ'],o:['https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/logo-wide-latin.png',640,160,'NII']},mark:{ru:['https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/logo.png',178,88,'НИИ'],o:['https://iu2f0tisnnlzwr3w.public.blob.vercel-storage.com/img/logo-latin.png',292,176,'NII']}};
function setLogos(l){document.querySelectorAll('img[data-logo]').forEach(function(n){var g=LG[n.dataset.logo];if(!g)return;var v=l==='ru'?g.ru:g.o;if(n.getAttribute('src')!==v[0])n.setAttribute('src',v[0]);n.setAttribute('width',v[1]);n.setAttribute('height',v[2]);n.alt=v[3]})}
function apply(l,save){
L=l;
if(save){try{localStorage.setItem('lang',l)}catch(e){}}
document.documentElement.lang=l==='kk'?'kk':l;
setLogos(l);
document.querySelectorAll('[data-i18n]').forEach(function(n){var d=D[n.dataset.i18n];if(d&&d[l])n.innerHTML=d[l]});
document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.lang===l)});
document.dispatchEvent(new Event('langchange'));
}
document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){apply(b.dataset.lang,true)})});
apply(L);
})();