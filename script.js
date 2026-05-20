const languagePack = {
    ru: {
        title: "🧬 PHARMA<span>TERMINAL</span>",
        subtitle: "Интеллектуальный справочник лекарств и витаминов",
        searchPlaceholder: "🔍 Введите название или симптом...",
        statsText: "Всего элементов в базе",
        audioStatus: "🎤 Озвучка доступна на английском",
        pillsTitle: "💊 Лекарственные Препараты",
        vitaminsTitle: "🍊 Витамины и Минералы",
        categories: { pain: "Анальгетик", stomach: "ЖКТ", heart: "Сердечное", immune: "Иммунитет", vitamin: "Витамины" },
        pills: [
            { id: 1, cat: "pain", name: "Аспирин", short: "Снижение жара и боли", timing: "После еды", desc: "Применяется как болеутоляющее и жаропонижающее средство. Разжижает кровь.", icon: "💊" },
            { id: 2, cat: "pain", name: "Парацетамол", short: "Жаропонижающее базовое", timing: "После еды", desc: "Эффективно снимает жар, головную и зубную боль.", icon: "💊" },
            { id: 3, cat: "pain", name: "Ибупрофен", short: "Противовоспалительное", timing: "После еды", desc: "Помогает при воспалениях, мышечной и суставной боли.", icon: "💊" },
            { id: 4, cat: "pain", name: "Анальгин", short: "Быстрое снятие боли", timing: "После еды", desc: "Сильное традиционное обезболивающее средство быстрого действия.", icon: "💊" },
            { id: 5, cat: "pain", name: "Кеторол", short: "Экстренная помощь", timing: "Независимо от еды", desc: "Выраженный сильный анальгетик при острых травмах и сильной боли.", icon: "💊" },
            { id: 6, cat: "stomach", name: "Но-Шпа", short: "Снятие спазмов", timing: "Независимо от еды", desc: "Расслабляет гладкую мускулатуру, убирает боли и спазмы в животе.", icon: "🟡" },
            { id: 7, cat: "stomach", name: "Омез", short: "Для желудка", timing: "За 30 минут до еды", desc: "Защищает слизистую желудка, снижая выработку избыточной кислоты.", icon: "💊" },
            { id: 8, cat: "stomach", name: "Уголь Актив", short: "При отравлениях", timing: "За 1-2 часа до/после еды", desc: "Природный сорбент, связывает и выводит токсины.", icon: "⚫" },
            { id: 9, cat: "stomach", name: "Мезим", short: "Для пищеварения", timing: "Во время еды", desc: "Содержит ферменты, помогающие поджелудочной железе переваривать тяжелую пищу.", icon: "🌸" },
            { id: 10, cat: "stomach", name: "Лооперамид", short: "Противодиарейное", timing: "Независимо от еды", desc: "Быстро останавливает диарею и нормализует моторику кишечника.", icon: "💊" },
            { id: 11, cat: "heart", name: "Валидол", short: "При стрессе и панике", timing: "Под язык (независимо от еды)", desc: "Мягкое успокаивающее средство с ментоловым вкусом при тревоге.", icon: "🤍" },
            { id: 12, cat: "heart", name: "Глицин", short: "Для памяти и мозга", timing: "Под язык (независимо от еды)", desc: "Аминокислота. Улучшает сон, снижает стресс и повышает умственную работу.", icon: "🍬" },
            { id: 13, cat: "heart", name: "Корвалол", short: "Успокоительное в каплях", timing: "До еды", desc: "Снимает спазмы сосудов, панику, тревогу и сильное сердцебиение.", icon: "💧" },
            { id: 14, cat: "immune", name: "Супрастин", short: "Против аллергии", timing: "Во время еды", desc: "Быстро блокирует зуд, отек, насморк и прочие проявления аллергии.", icon: "💊" },
            { id: 15, cat: "immune", name: "Амоксициллин", short: "Антибиотик", timing: "Независимо от еды", desc: "Антибиотик широкого спектра против бактериальных инфекций.", icon: "🧬" },
            { id: 16, cat: "immune", name: "Арбидол", short: "Противовирусное", timing: "До еды", desc: "Применяется для комплексного лечения и профилактики гриппа и ОРВИ.", icon: "🛡️" },
            { id: 17, cat: "immune", name: "АЦЦ", short: "От влажного кашля", timing: "После еды", desc: "Эффективно разжижает густую мокроту и помогает её выведению из легких.", icon: "🥛" },
            { id: 18, cat: "immune", name: "Гексорал", short: "Для больного горла", timing: "После еды", desc: "Мощный антисептик, уничтожает микробы и снимает боль при глотании.", icon: "💨" },
            { id: 19, cat: "immune", name: "Линекс", short: "Для микрофлоры", timing: "Во время еды", desc: "Пробиотик, восстанавливает баланс полезных бактерий в кишечнике.", icon: "💊" },
            { id: 20, cat: "immune", name: "Панкреатин", short: "Ферментное средство", timing: "Во время еды", desc: "Компенсирует недостаток ферментов и улучшает процесс расщепления пищи.", icon: "💊" }
        ],
        vitamins: [
            { id: 21, cat: "vitamin", name: "Витамин A", short: "Зрение и кожа", timing: "Во время еды (утром)", desc: "Необходим для здоровья глаз, хорошего сумеречного зрения и регенерации кожи.", icon: "👁️" },
            { id: 22, cat: "vitamin", name: "Витамин B12", short: "Энергия и нервы", timing: "Утром натощак", desc: "Поддерживает здоровье нервной системы и участвует в кроветворении.", icon: "🧠" },
            { id: 23, cat: "vitamin", name: "Витамин C", short: "Мощный иммунитет", timing: "Во время или после еды", desc: "Главный антиоксидант, защищает от вирусов, укрепляет сосуды.", icon: "🍊" },
            { id: 24, cat: "vitamin", name: "Витамин D3", short: "Кости и гормоны", timing: "Во время еды (утром)", desc: "Помогает усвоению кальция, укрепляет кости, зубы и поднимает настроение.", icon: "☀️" },
            { id: 25, cat: "vitamin", name: "Витамин E", short: "Молодость клеток", timing: "Во время еды", desc: "Защищает клетки от старения, улучшает состояние волос и ногтей.", icon: "🥑" },
            { id: 26, cat: "vitamin", name: "Магний B6", short: "Антистресс и баланс", timing: "Во время еды (вечером)", desc: "Расслабляет мышцы, убирает судороги, успокаивает нервную систему.", icon: "💎" },
            { id: 27, cat: "vitamin", name: "Цинк (Zinc)", short: "Чистая кожа и защита", timing: "После еды", desc: "Регулирует работу сальных желез, борется с акне и укрепляет иммунный ответ.", icon: "🛡️" },
            { id: 28, cat: "vitamin", name: "Железо (Iron)", short: "Гемоглобин и силы", timing: "За 1 час до еды", desc: "Борется с анемией и хронической усталостью, насыщает клетки кислородом.", icon: "🥩" },
            { id: 29, cat: "vitamin", name: "Кальций", short: "Крепкие зубы и кости", timing: "Во время еды (вечером)", desc: "Строительный материал для скелета и зубов, необходим для сокращения мышц.", icon: "🥛" },
            { id: 30, cat: "vitamin", name: "Омега-3", short: "Сердце и сосуды", timing: "Во время еды", desc: "Жирные кислоты. Полезны для сердца, эластичности сосудов и работы мозга.", icon: "🐟" }
        ]
    },
    en: {
        title: "🧬 PHARMA<span>TERMINAL</span>",
        subtitle: "Intelligent database of medicines and vitamins",
        searchPlaceholder: "🔍 Search by name or symptoms...",
        statsText: "Total items loaded",
        audioStatus: "🎤 AI-Assistant reading instruction...",
        pillsTitle: "💊 Medical Drugs",
        vitaminsTitle: "🍊 Vitamins and Minerals",
        categories: { pain: "Analgesic", stomach: "GI Tract", heart: "Cardio", immune: "Immunity", vitamin: "Vitamins" },
        pills: [
            { id: 1, cat: "pain", name: "Aspirin", short: "Fever and pain relief", timing: "After meals", desc: "Used as a pain reliever and fever reducer. Thins the blood.", icon: "💊" },
            { id: 2, cat: "pain", name: "Paracetamol", short: "Basic antipyretic", timing: "After meals", desc: "Effectively relieves fever, headache and toothache.", icon: "💊" },
            { id: 3, cat: "pain", name: "Ibuprofen", short: "Anti-inflammatory", timing: "After meals", desc: "Helps with inflammation, muscle and joint pain.", icon: "💊" },
            { id: 4, cat: "pain", name: "Analgin", short: "Fast pain killer", timing: "After meals", desc: "A powerful fast-acting analgesic for severe acute pain.", icon: "💊" },
            { id: 5, cat: "pain", name: "Ketorol", short: "Emergency help", timing: "Regardless of food", desc: "Strong express pain relief for trauma and post-surgery conditions.", icon: "💊" },
            { id: 6, cat: "stomach", name: "No-Shpa", short: "Spasm relief", timing: "Regardless of food", desc: "Relaxes smooth muscles, removes cramps and abdominal pain.", icon: "🟡" },
            { id: 7, cat: "stomach", name: "Omez", short: "Stomach defense", timing: "30 min before meals", desc: "Protects the stomach lining by reducing excess acid production.", icon: "💊" },
            { id: 8, cat: "stomach", name: "Charcoal", short: "For poisoning", timing: "1-2 hours before/after food", desc: "Natural sorbent that absorbs and removes toxins.", icon: "⚫" },
            { id: 9, cat: "stomach", name: "Mezim", short: "Digestion aid", timing: "With meals", desc: "Contains enzymes that help digest heavy or oily food.", icon: "🌸" },
            { id: 10, cat: "stomach", name: "Loperamide", short: "Anti-diarrheal", timing: "Regardless of food", desc: "Quickly stops diarrhea and normalizes gut motility.", icon: "💊" },
            { id: 11, cat: "heart", name: "Validol", short: "Stress control", timing: "Under the tongue", desc: "Mild sedative with mint flavor for stress and anxiety relief.", icon: "🤍" },
            { id: 12, cat: "heart", name: "Glycine", short: "Brain and memory", timing: "Under the tongue", desc: "Amino acid that improves sleep, reduces stress and boosts focus.", icon: "🍬" },
            { id: 13, cat: "heart", name: "Corvalol", short: "Heart panic drops", timing: "Before meals", desc: "Reduces vascular spasms, panic, anxiety, and tachycardia.", icon: "💧" },
            { id: 14, cat: "immune", name: "Suprastin", short: "Anti-allergy", timing: "With meals", desc: "Fast anti-histamine agent against allergy, itching and swelling.", icon: "💊" },
            { id: 15, cat: "immune", name: "Amoxicillin", short: "Antibiotic", timing: "Regardless of food", desc: "Strong broad-spectrum antibiotic against bacterial infections.", icon: "🧬" },
            { id: 16, cat: "immune", name: "Arbidol", short: "Antiviral drug", timing: "Before meals", desc: "Used for prevention and treatment of influenza flu and respiratory viruses.", icon: "🛡️" },
            { id: 17, cat: "immune", name: "ACC", short: "Cough relief", timing: "After meals", desc: "Effectively liquefies and removes thick mucus from the lungs.", icon: "🥛" },
            { id: 18, cat: "immune", name: "Hexoral", short: "Sore throat", timing: "After meals", desc: "Strong antiseptic that eliminates microbes and throat pain.", icon: "💨" },
            { id: 19, cat: "immune", name: "Linex", short: "For microflora", timing: "With meals", desc: "Probiotic that restores the balance of useful gut bacteria.", icon: "💊" },
            { id: 20, cat: "immune", name: "Pancreatin", short: "Enzyme agent", timing: "With meals", desc: "Compensates for the lack of enzymes and improves digestion.", icon: "💊" }
        ],
        vitamins: [
            { id: 21, cat: "vitamin", name: "Vitamin A", short: "Vision & skin", timing: "With meals (morning)", desc: "Vital for eye health, good night vision, and skin cell renewal.", icon: "👁️" },
            { id: 22, cat: "vitamin", name: "Vitamin B12", short: "Energy & nerves", timing: "Morning on empty stomach", desc: "Supports nervous system functionality and red blood cell production.", icon: "🧠" },
            { id: 23, cat: "vitamin", name: "Vitamin C", short: "Immune boost", timing: "With or after meals", desc: "Primary antioxidant, guards against colds, strengthens blood vessels.", icon: "🍊" },
            { id: 24, cat: "vitamin", name: "Vitamin D3", short: "Bones & mood", timing: "With meals (morning)", desc: "Enhances calcium absorption, fortifies bones, teeth, and enhances mood.", icon: "☀️" },
            { id: 25, cat: "vitamin", name: "Vitamin E", short: "Cell youth", timing: "With meals", desc: "Protects body cells from premature aging, benefits hair and nails.", icon: "🥑" },
            { id: 26, cat: "vitamin", name: "Magnesium B6", short: "Anti-stress formula", timing: "With meals (evening)", desc: "Relaxes muscles, stops cramps, calms down the neural system.", icon: "💎" },
            { id: 27, cat: "vitamin", name: "Zinc", short: "Clear skin & defense", timing: "After meals", desc: "Controls sebum activity, counters acne, and solidifies immune responses.", icon: "🛡️" },
            { id: 28, cat: "vitamin", name: "Iron", short: "Hemoglobin & stamina", timing: "1 hour before meals", desc: "Battles anemia and chronic fatigue, enriching body cells with oxygen.", icon: "🥩" },
            { id: 29, cat: "vitamin", name: "Calcium", short: "Strong skeleton", timing: "With meals (evening)", desc: "The block builder for teeth and skeletal strength, supports muscle function.", icon: "🥛" },
            { id: 30, cat: "vitamin", name: "Omega-3", short: "Heart & brain", timing: "With meals", desc: "Fatty acids. Exceptional for cardio health, vascular flexibility, and cognitive functions.", icon: "🐟" }
        ]
    },
    uz: {
        title: "🧬 PHARMA<span>TERMINAL</span>",
        subtitle: "Dori vositalari va vitaminlarning intellektual ma'lumotlar bazasi",
        searchPlaceholder: "🔍 Nomini yoki simptomni kiriting...",
        statsText: "Bazada jami elementlar",
        audioStatus: "🎤 Audio faqat ingliz tilida mavjud",
        pillsTitle: "💊 Dori vositalari",
        vitaminsTitle: "🍊 Vitaminlar va Minerallar",
        categories: { pain: "Og'riq qoldiruvchi", stomach: "Oshqozon", heart: "Yurak", immune: "Imunitet", vitamin: "Vitaminlar" },
        pills: [
            { id: 1, cat: "pain", name: "Aspirin", short: "Isitma va og'riqni tushirish", timing: "Ovqatdan keyin", desc: "Og'riq qoldiruvchi, tana haroratini tushiruvchi va qonni suyultiruvchi dori.", icon: "💊" },
            { id: 2, cat: "pain", name: "Paratsetamol", short: "Isitma tushiruvchi", timing: "Ovqatdan keyin", desc: "Isitma, bosh va tish og'rig'ini samarali qoldiradi.", icon: "💊" },
            { id: 3, cat: "pain", name: "Ibuprofen", short: "Yallig'lanishga qarshi", timing: "Ovqatdan keyin", desc: "Yallig'lanish, mushak va bo'g'im og'riqlarida yordam beradi.", icon: "💊" },
            { id: 4, cat: "pain", name: "Analgin", short: "Tezkor og'riq qoldirish", timing: "Ovqatdan keyin", desc: "Kuchli va tez ta'sir qiluvchi an'anaviy og'riq qoldiruvchi dori.", icon: "💊" },
            { id: 5, cat: "pain", name: "Ketorol", short: "Favqulodda yordam", timing: "Ovqatga bog'liq bo'lmagan holda", desc: "O'tkir jarohatlar va qattiq og'riqlarda qo'llaniladigan kuchli dori.", icon: "💊" },
            { id: 6, cat: "stomach", name: "No-Shpa", short: "Spazmlarni yo'qotish", timing: "Ovqatga bog'liq bo'lmagan holda", desc: "Mushaklarni bo'shashtiradi, qorindagi spazm va og'riqlarni oladi.", icon: "🟡" },
            { id: 7, cat: "stomach", name: "Omez", short: "Oshqozon himoyasi", timing: "Ovqatdan 30 daqiqa oldin", desc: "Oshqozon kislotasini kamaytirib, uning shilliq qavatini himoya qiladi.", icon: "💊" },
            { id: 8, cat: "stomach", name: "Faollashtirilgan ko'mir", short: "Zaharlanishda", timing: "Ovqatdan 1-2 soat oldin yoki keyin", desc: "Tabiiy sorbent, organizmdan toksinlarni chiqaradi.", icon: "⚫" },
            { id: 9, cat: "stomach", name: "Mezim", short: "Hazm qilish uchun", timing: "Ovqatlanish vaqtida", desc: "Og'ir ovqatlarni hazm qilishga yordam beruvchi fermentlar dori.", icon: "🌸" },
            { id: 10, cat: "stomach", name: "Loperamid", short: "Iching ketishiga qarshi", timing: "Ovqatga bog'liq bo'lmagan holda", desc: "Ich ketishini tezda to'xtatadi va ichak motorigasini tiklaydi.", icon: "💊" },
            { id: 11, cat: "heart", name: "Validol", short: "Stress holatlarida", timing: "Til ostiga", desc: "Yalpiz ta'miga ega bo'lgan, xavotirda tinchlantiruvchi dori.", icon: "🤍" },
            { id: 12, cat: "heart", name: "Glitsin", short: "Xotira va miya uchun", timing: "Til ostiga", desc: "Uyquni yaxshilovchi, stressni kamaytiruvchi aminokislota.", icon: "🍬" },
            { id: 13, cat: "heart", name: "Korvalol", short: "Tinchlantiruvchi tomchilar", timing: "Ovqatdan oldin", desc: "Tomirlar spazmini, xavotir va yurak tez urishini kamaytiradi.", icon: "💧" },
            { id: 14, cat: "immune", name: "Suprastin", short: "Allergiyaga qarshi", timing: "Ovqatlanish vaqtida", desc: "Allergiya, qichishish va shishish alomatlarini tezda yo'qotadi.", icon: "💊" },
            { id: 15, cat: "immune", name: "Amoksitsillin", short: "Antibiotik", timing: "Ovqatga bog'liq bo'lmagan holda", desc: "Bakterial infeksiyalarga qarshi kuchli antibiotik.", icon: "🧬" },
            { id: 16, cat: "immune", name: "Arbidol", short: "Viruslarga qarshi", timing: "Ovqatdan oldin", desc: "Gripp va O'RVI davolash hamda oldini olish uchun dori.", icon: "🛡️" },
            { id: 17, cat: "immune", name: "ATSSETs", short: "Yo'talga qarshi", timing: "Ovqatdan keyin", desc: "Balg'amni yumshatadi va o'pka yo'llaridan ko'chiradi.", icon: "🥛" },
            { id: 18, cat: "immune", name: "Geksoral", short: "Tomoq og'rig'ida", timing: "Ovqatdan keyin", desc: "Tomoqdagi mikroblarni o'ldiradi, og'riqni qoldiradi.", icon: "💨" },
            { id: 19, cat: "immune", name: "Lineks", short: "Mikroflora uchun", timing: "Ovqatlanish vaqtida", desc: "Ichakdagi foydali bakteriyalar balansini tiklovchi proboioti.", icon: "💊" },
            { id: 20, cat: "immune", name: "Pankreatin", short: "Fermentli vosita", timing: "Ovqatlanish vaqtida", desc: "Fermentlar yetishmovchiligini qoplab, hazmni yaxshilaydi.", icon: "💊" }
        ],
        vitamins: [
            { id: 21, cat: "vitamin", name: "Vitamin A", short: "Ko'z va teri uchun", timing: "Ovqatlanish vaqtida (ertalab)", desc: "Ko'z salomatligi, xira yorug'likda ko'rish va teri tiklanishi uchun muhim.", icon: "👁️" },
            { id: 22, cat: "vitamin", name: "Vitamin B12", short: "Energiya va asablar", timing: "Ertalab nahorga", desc: "Asab tizimi ishlashini ta'minlaydi va qon hosil qilishda qatnashadi.", icon: "🧠" },
            { id: 23, cat: "vitamin", name: "Vitamin C", short: "Kuchli imunitet", timing: "Ovqatlanish vaqtida yoki keyin", desc: "Antioksidant, viruslardan himoya qiladi va tomirlarni mustahkamlaydi.", icon: "🍊" },
            { id: 24, cat: "vitamin", name: "Vitamin D3", short: "Suyaklar va kayfiyat", timing: "Ovqatlanish vaqtida (ertalab)", desc: "Kalsiy so'rilishini yaxshilaydi, suyak, tishlarni mustahkamlaydi va kayfiyatni ko'taradi.", icon: "☀️" },
            { id: 25, cat: "vitamin", name: "Vitamin E", short: "Yoshlikni saqlash", timing: "Ovqatlanish vaqtida", desc: "Hujayralarni qarishdan himoya qiladi, tirnoq va soch holatini yaxshilaydi.", icon: "🥑" },
            { id: 26, cat: "vitamin", name: "Magniy B6", short: "Stressga qarshi", timing: "Ovqatlanish vaqtida (kechqurun)", desc: "Mushaklarni bo'shashtiradi, tomir tortishishini oladi, asabni tinchlantiradi.", icon: "💎" },
            { id: 27, cat: "vitamin", name: "Tsink (Zinc)", short: "Tiniq teri va himoya", timing: "Ovqatdan keyin", desc: "Teri yog'lanishini tartibga soladi, husnbuzarlarga qarshi kurashadi.", icon: "🛡️" },
            { id: 28, cat: "vitamin", name: "Temir (Iron)", short: "Gemoglobin va kuch", timing: "Ovqatdan 1 soat oldin", desc: "Kamqonlik va doimiy charchoqni yo'qotadi, hujayralarni kislorod bilan to'ydiradi.", icon: "🥩" },
            { id: 29, cat: "vitamin", name: "Kalsiy", short: "Mustahkam suyaklar", timing: "Ovqatlanish vaqtida (kechqurun)", desc: "Suyak va tishlar uchun asosiy qurilish materiali hisoblanadi.", icon: "🥛" },
            { id: 30, cat: "vitamin", name: "Omega-3", short: "Yurak va miya", timing: "Ovqatlanish vaqtida", desc: "Yurak-qon tomir tizimi va miya faoliyati uchun foydali yog' kislotalari.", icon: "🐟" }
        ]
    }
};

let currentLang = 'ru';
const synth = window.speechSynthesis;
let speechUtterance = null;

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById('themeToggle');
    const langSelect = document.getElementById('langSelect');
    const pillGrid = document.getElementById('pillGrid');
    const vitaminGrid = document.getElementById('vitaminGrid');
    const searchBar = document.getElementById('searchBar');
    const modal = document.getElementById('infoModal');
    const closeModal = document.querySelector('.close-btn');
    const audioWave = document.querySelector('.audio-wave');

    themeToggle.addEventListener('change', () => {
        document.documentElement.setAttribute('data-theme', themeToggle.checked ? 'light' : 'dark');
    });

    function createCards(items, targetGrid, pack) {
        items.forEach(pill => {
            const card = document.createElement('div');
            card.className = 'pill-card';
            card.setAttribute('data-name', pill.name);
            card.setAttribute('data-desc', pill.desc);
            card.setAttribute('data-category', pill.cat);

            card.innerHTML = `
                <div class="pill-badge cat-${pill.cat}">${pack.categories[pill.cat]}</div>
                <div class="pill-icon">${pill.icon}</div>
                <h3>${pill.name}</h3>
                <p class="short-text">${pill.short}</p>
                <div class="pill-timing">⏰ ${pill.timing}</div>
            `;

            card.addEventListener('click', () => openPillModal(pill.id, pill.cat));
            targetGrid.appendChild(card);
        });
    }

    function renderApp() {
        const pack = languagePack[currentLang];
        
        document.getElementById('mainTitle').innerHTML = pack.title;
        document.getElementById('mainSubtitle').textContent = pack.subtitle;
        document.getElementById('pillsSectionTitle').textContent = pack.pillsTitle;
        document.getElementById('vitaminsSectionTitle').textContent = pack.vitaminsTitle;
        searchBar.placeholder = pack.searchPlaceholder;
        document.getElementById('statsText').textContent = pack.statsText;
        document.getElementById('audioStatusText').textContent = pack.audioStatus;

        pillGrid.innerHTML = '';
        vitaminGrid.innerHTML = '';

        createCards(pack.pills, pillGrid, pack);
        createCards(pack.vitamins, vitaminGrid, pack);

        document.getElementById('pillCount').textContent = pack.pills.length + pack.vitamins.length;
    }

    langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        synth.cancel();
        renderApp();
    });

    function openPillModal(itemId, category) {
        const pack = languagePack[currentLang];
        
        let currentItem = null;
        if (category === "vitamin") {
            currentItem = pack.vitamins.find(v => v.id === itemId);
        } else {
            currentItem = pack.pills.find(p => p.id === itemId);
        }

        if (!currentItem) return;

        document.getElementById('modalTitle').textContent = currentItem.name;
        document.getElementById('modalDescription').textContent = currentItem.desc;
        document.getElementById('modalTiming').textContent = currentItem.timing;
        modal.classList.add('active');

        // Всегда сбрасываем старый звук перед открытием новой карточки
        synth.cancel();
        audioWave.classList.remove('playing');

        // Озвучка работает ТОЛЬКО для английского языка
        if (currentLang === 'en') {
            // Аудио-текст без имени: только описание + время применения
            const audioText = `${currentItem.desc} Recommended timing: ${currentItem.timing}.`;
            
            speechUtterance = new SpeechSynthesisUtterance(audioText);
            speechUtterance.lang = 'en-US';
            speechUtterance.rate = 1.0;

            speechUtterance.onstart = () => audioWave.classList.add('playing');
            speechUtterance.onend = () => audioWave.classList.remove('playing');
            speechUtterance.onerror = () => audioWave.classList.remove('playing');

            synth.speak(speechUtterance);
        }
    }

    function closePillModal() {
        modal.classList.remove('active');
        synth.cancel();
        audioWave.classList.remove('playing');
    }

    closeModal.addEventListener('click', closePillModal);
    modal.addEventListener('click', (e) => { if(e.target === modal) closePillModal(); });

    searchBar.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const cards = document.querySelectorAll('.pill-card');

        cards.forEach(card => {
            const name = card.getAttribute('data-name').toLowerCase();
            const desc = card.getAttribute('data-desc').toLowerCase();

            if (name.includes(query) || desc.includes(query)) {
                card.style.display = "block";
                setTimeout(() => { card.style.opacity = "1"; card.style.transform = "scale(1)"; }, 30);
            } else {
                card.style.opacity = "0";
                card.style.transform = "scale(0.85)";
                setTimeout(() => { card.style.display = "none"; }, 250);
            }
        });
    });

    renderApp();
});