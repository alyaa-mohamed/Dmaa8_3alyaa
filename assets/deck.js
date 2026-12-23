/* كوتشينة دماغ عليا — ٥٢ ورقة + ٢ جوكر «ورقة الحظ» (القائمة المعتمدة 2026-12-24)
   s = اللون، r = الرتبة، f = اسم الفيلم (على الضهر)، qt = الإفيه، h = الوصف، e = الإيموجي، p = النقاط (سهل 10 / متوسط 20 / صعب 30)
   الجوكر: j = 1، rw = قاعدة ورقة الحظ */
const DECK = [
 {
"s": "♥",
"r": "A",
"f": "الناظر",
"qt": "«كابتن كابتن… هو كله ضرب ضرب؟ مفيش شتيمة؟»",
"h": "ابن بيخاف من ضله… ورث الكرسي اللي كان بيترعب منه",
"e": "👀🏫",
"p": 10
},
 {
"s": "♥",
"r": "2",
"f": "اللمبي",
"qt": "«الحب الحب.. الشوق الشوق»",
"h": "بيحب نوسة… وبيحاول يبقى شاعر على قد ما يقدر",
"e": "💡",
"p": 10
},
 {
"s": "♥",
"r": "3",
"f": "اللي بالي بالك",
"qt": "«واحد مصاحب علي علوكة وأشرف كخة عايزاني أطلع إيه؟ طيار؟»",
"h": "صحابه هم السبب… وهو مقتنع تمامًا",
"e": "💭💭",
"p": 20
},
 {
"s": "♥",
"r": "4",
"f": "عسل أسود",
"qt": "«ارحم أمي العيانة»",
"h": "رجع من أمريكا… وبلده استقبلته على طريقتها",
"e": "🍯⚫",
"p": 10
},
 {
"s": "♥",
"r": "5",
"f": "صعيدي في الجامعة الأمريكية",
"qt": "«خليكي فريش إحنا في رحلة»",
"h": "صعيدي متفوق… دخل عالم مش شبهه خالص",
"e": "👳‍♂️🎓🇺🇸",
"p": 10
},
 {
"s": "♥",
"r": "6",
"f": "الإرهاب والكباب",
"qt": "«إحنا مبنلعبش عسكر وحرامية، إحنا لينا مطالب ولازم تتنفذ»",
"h": "راح يخلص ورقة… فالدنيا كلها وقفت معاه",
"e": "💣🍢",
"p": 20
},
 {
"s": "♥",
"r": "7",
"f": "طير إنت",
"qt": "«الله يقطع النت على النتين على اللي نتتوه عليك»",
"h": "بيجرب شخصيات كتير عشان يعجبها… وكل مرة تبوظ",
"e": "🐦👉",
"p": 20
},
 {
"s": "♥",
"r": "8",
"f": "ألف مبروك",
"qt": "«أنا مت موتات أحلى من دي بكتير»",
"h": "بيصحى كل يوم… في نفس اليوم",
"e": "1️⃣0️⃣0️⃣0️⃣🎉",
"p": 10
},
 {
"s": "♥",
"r": "9",
"f": "كده رضا",
"qt": "«أنا صليت الجمعة اللي فاتت.. الدور على بيبو الجمعة دي»",
"h": "تلاتة توأم… عايشين كأنهم واحد",
"e": "👌😌",
"p": 20
},
 {
"s": "♥",
"r": "10",
"f": "سمير وشهير وبهير",
"qt": "«بهبوري يقول لمامي إيه؟»",
"h": "رجعوا بالزمن… وقابلوا أهاليهم وهم شباب",
"e": "🧑🧑🧑⏳",
"p": 20
},
 {
"s": "♥",
"r": "J",
"f": "إكس لارج",
"qt": "«ماكلتش رز! ماكلتش رز!»",
"h": "بيحاول يخس… والأكل بيحاول أكتر",
"e": "❌👕",
"p": 10
},
 {
"s": "♥",
"r": "Q",
"f": "فول الصين العظيم",
"qt": "«والله لأنيمك من المغرب يا صين!»",
"h": "جبان أصلًا… بس الكلام كبير",
"e": "🫘🇨🇳🧱",
"p": 20
},
 {
"s": "♥",
"r": "K",
"f": "ظرف طارق",
"qt": "«أنا مش تبع حد.. أنا رئيس جمهورية نفسي»",
"h": "حبها من صوتها… وعاش بشخصيتين",
"e": "✉️🚪✊",
"p": 20
},
 {
"s": "♠",
"r": "A",
"f": "الجزيرة",
"qt": "«من النهاردة مفيش حكومة.. أنا الحكومة»",
"h": "ابن كبير العيلة في الصعيد… وتجارته محدش يقدر يكتبها في دفتر",
"e": "🏝️",
"p": 20
},
 {
"s": "♠",
"r": "2",
"f": "بنك الحظ",
"qt": "«دارت يا صيع!»",
"h": "تلاتة فاشلين… بيخططوا لسرقة",
"e": "🏦🍀",
"p": 20
},
 {
"s": "♠",
"r": "3",
"f": "وقفة رجالة",
"qt": "«هسيبه للأيام تربيه»",
"h": "صحاب العمر… بيفكوا صاحبهم اللي مراته ماتت",
"e": "🧍‍♂️🧍‍♂️🧍‍♂️",
"p": 30
},
 {
"s": "♠",
"r": "4",
"f": "لا تراجع ولا استسلام",
"qt": "«يا عم أنت فاكرني جدو، أول ما أنزل هجبلك الجون»",
"h": "حزلئوم دخل مهمة سرية… وهو مش فاهم أي حاجة",
"e": "🚫🔙🚫🏳️",
"p": 20
},
 {
"s": "♠",
"r": "5",
"f": "إشاعة حب",
"qt": "«كده برضه يا سونة يا خاين، ما تسألش فيا»",
"h": "أخجل عريس في العيلة… عمه لفّق له حكاية مع نجمة علشان بنت عمه تغير",
"e": "🗣️💘",
"p": 30
},
 {
"s": "♠",
"r": "6",
"f": "همام في أمستردام",
"qt": "«عارفين هولندا؟»",
"h": "سافر يشتغل بره… والغربة تعبته على الآخر",
"e": "💪🌷🇳🇱",
"p": 10
},
 {
"s": "♠",
"r": "7",
"f": "عسكر في المعسكر",
"qt": "«البيت دا طاهر.. وهيفضل طول عمره طاهر»",
"h": "اتنين في الجيش… وكل واحد فيهم حكاية",
"e": "💂⛺",
"p": 20
},
 {
"s": "♠",
"r": "8",
"f": "مرجان أحمد مرجان",
"qt": "«الحلزونة يامّه الحلزونة.. خبيني يامّه يا حلزونة»",
"h": "رجل أعمال غني… عاوز يبقى كل حاجة",
"e": "🪸👨🪸",
"p": 20
},
 {
"s": "♠",
"r": "9",
"f": "يا أنا يا خالتي",
"qt": "«وحياة أميرة لبنى وسميرة»",
"h": "بيعمل المستحيل حتى السحر… عشان يتجوز اللي بيحبها",
"e": "🙋‍♂️🆚👵",
"p": 10
},
 {
"s": "♠",
"r": "10",
"f": "الفيل الأزرق 2",
"qt": "«لا تخافوا ولكن احذروا»",
"h": "دكتور نفسي… والحالات اللي عنده مش عادية",
"e": "🐘🔵2️⃣",
"p": 20
},
 {
"s": "♠",
"r": "J",
"f": "حرامية في كي جي تو",
"qt": "«ما تقوليش يا أمورة»",
"h": "حرامي… وبدل ما يتعاقب جت بنت صغيرة عاقبته",
"e": "🦹‍♂️🦹‍♂️🧸2️⃣",
"p": 20
},
 {
"s": "♠",
"r": "Q",
"f": "الحرب العالمية التالتة",
"qt": "«أنا ماما يلا!»",
"h": "صحي لقى نفسه… وسط شخصيات التاريخ",
"e": "⚔️🌍3️⃣",
"p": 10
},
 {
"s": "♠",
"r": "K",
"f": "تيمور وشفيقة",
"qt": "«أنا ما ينفعش أكون غير سي السيد»",
"h": "بيحبها… وبيتحكم فيها في نفس الوقت",
"e": "💥💑💥",
"p": 30
},
 {
"s": "♦",
"r": "A",
"f": "برشامة",
"qt": "«انت ياض، أبوك وأمك قرايب؟ آه متجوزها، يبقوا قرايب»",
"h": "لجنة امتحان… والغش شغال على ودنه",
"e": "💊",
"p": 20
},
 {
"s": "♦",
"r": "2",
"f": "جاءنا البيان التالي",
"qt": "«أصل أنا حبيت الموضوع أوي»",
"h": "اترفض كمذيع علشان مالوش واسطة… فلقى سر جوه مصنع ألبان",
"e": "📢📺",
"p": 20
},
 {
"s": "♦",
"r": "3",
"f": "السفارة في العمارة",
"qt": "«مش أنا عيد ميلادي النهاردة»",
"h": "شقته بقت جنب سفارة… وحياته اتقلبت",
"e": "🏛️🏢",
"p": 20
},
 {
"s": "♦",
"r": "4",
"f": "عبود على الحدود",
"qt": "«عايزين كشكول المحاضرات بتاع عبير»",
"h": "دخل الجيش غصب عنه… وطلع بطل",
"e": "🧔🚧",
"p": 30
},
 {
"s": "♦",
"r": "5",
"f": "الكيف",
"qt": "«بحبك يا ستاموني مهما الناس لاموني»",
"h": "أخوين… واحد دكتور والتاني مزاجنجي",
"e": "🚬",
"p": 30
},
 {
"s": "♦",
"r": "6",
"f": "عوكل",
"qt": "«إيه اللي جاب القلعة جنب البحر؟»",
"h": "صحي لقى نفسه في بلد تانية",
"e": "✈️⚰️",
"p": 20
},
 {
"s": "♦",
"r": "7",
"f": "زكي شان",
"qt": "«اضرب كمان عايز أتوب»",
"h": "بودي جارد… والمهمة أكبر منه",
"e": "🧠🥋",
"p": 20
},
 {
"s": "♦",
"r": "8",
"f": "Finding Nemo",
"qt": "\"Just keep swimming.\"",
"h": "اضطر يعدّي المحيط… ومعاه صحبته بتنسى كل حاجة",
"e": "🔍🐠",
"p": 10
},
 {
"s": "♦",
"r": "9",
"f": "Toy Story",
"qt": "\"To infinity and beyond!\"",
"h": "الأوضة بتتكلم أول ما صاحبها يخرج… والجديد خطف مكان القديم",
"e": "🧸📖",
"p": 10
},
 {
"s": "♦",
"r": "10",
"f": "The Lion King",
"qt": "«أنا محاط بشلة متخلفة»",
"h": "عم شرير… وعينه على العرش",
"e": "🦁👑",
"p": 10
},
 {
"s": "♦",
"r": "J",
"f": "شركة المرعبين",
"qt": "«أنا حطاك في دماغي وبراقبك وهراقبك»",
"h": "صريخ الأطفال هو اللي معيّشهم… وبنت صغيرة قلبت الشغلانة",
"e": "🏢👹",
"p": 10
},
 {
"s": "♦",
"r": "Q",
"f": "Ratatouille",
"qt": "«عايز آكل وجهة نظر، ماعندكوش وجهة نظر؟!»",
"h": "أحسن طباخ في باريس… مش بني آدم",
"e": "🐀🍲",
"p": 20
},
 {
"s": "♦",
"r": "K",
"f": "ابن حميدو",
"qt": "«أنا كلمتي لا يمكن تنزل الأرض أبدًا»",
"h": "ظابطين متنكرين وسط الصيادين… ومركب جديد غرق أول ما لمس المية",
"e": "👬⛵🌊",
"p": 30
},
 {
"s": "♣",
"r": "A",
"f": "أحلى الأوقات",
"qt": "«عايزة ورد يا إبراهيم»",
"h": "جوابات من غير اسم… رجّعت صاحبات الطفولة لشبرا",
"e": "😍⏰",
"p": 20
},
 {
"s": "♣",
"r": "2",
"f": "Inside Out",
"qt": "\"Take her to the moon for me\"",
"h": "المشاعر عايشة جوة دماغها… وبتتخانق على طول",
"e": "🧠🔄",
"p": 30
},
 {
"s": "♣",
"r": "3",
"f": "الدادة دودي",
"qt": "«أنا مش كريم أنا كرم.. أنا مش كرم أنا كريم»",
"h": "حرامية… بس ولاد الضابط ربّوها أكتر من الحبس نفسه",
"e": "🍼🐛",
"p": 20
},
 {
"s": "♣",
"r": "4",
"f": "Home Alone",
"qt": "\"Keep the change, ya filthy animal\"",
"h": "نسوه في البيت… والحرامية دفعوا التمن",
"e": "🏠☝️",
"p": 10
},
 {
"s": "♣",
"r": "5",
"f": "Tangled",
"qt": "«أنا نفسي أشوف في السما القناديل»",
"h": "شعرها طويل أوي… وحلمها تشوف النور",
"e": "🧶",
"p": 20
},
 {
"s": "♣",
"r": "6",
"f": "Frozen",
"qt": "\"Some people are worth melting for.\"",
"h": "ملكة بتخبّي قوتها في جوانتي… لحد ما الصيف كله اتلغى",
"e": "🥶",
"p": 10
},
 {
"s": "♣",
"r": "7",
"f": "Aladdin",
"qt": "\"Phenomenal cosmic powers… itty-bitty living space.\"",
"h": "حرامي غلبان وتلات أمنيات… وأصدق أمنية كانت لحد تاني",
"e": "🪔",
"p": 20
},
 {
"s": "♣",
"r": "8",
"f": "Moana",
"qt": "«المحيط اختارني»",
"h": "بنت من جزيرة… والمحيط ناداها",
"e": "⛵👧🐓",
"p": 20
},
 {
"s": "♣",
"r": "9",
"f": "الباشا تلميذ",
"qt": "«يا فاشل يا فاشل»",
"h": "ظابط متنكر في جامعة… وبيحقق من جوه",
"e": "🎩🎒",
"p": 10
},
 {
"s": "♣",
"r": "10",
"f": "Lilo & Stitch",
"qt": "«أوهانا يعني العيلة»",
"h": "بنت صغيرة… وكائن فضائي بقى أخوها",
"e": "🌺🪡",
"p": 20
},
 {
"s": "♣",
"r": "J",
"f": "عندليب الدقي",
"qt": "«مين حبيب بابا.. أنا»",
"h": "توأم واحد غني وواحد غلبان… واتبدلوا",
"e": "🐦🎤",
"p": 10
},
 {
"s": "♣",
"r": "Q",
"f": "Zootopia",
"qt": "\"Anyone can be anything\"",
"h": "أرنبة صغيرة بقت ظابط… في مدينة كلها حيوانات",
"e": "🦓🏙️",
"p": 10
},
 {
"s": "♣",
"r": "K",
"f": "Titanic",
"qt": "\"I'm the king of the world!\"",
"h": "كسب تذكرة في بوكر… وركب أكبر مركب في الدنيا",
"e": "🚢🧊",
"p": 10
},
 {
"s": "★",
"r": "JOKER",
"j": 1,
"f": "ورقة الحظ",
"rw": "اسحب كارت تاني وخد نقاطه مضاعفة."
},
 {
"s": "★",
"r": "JOKER",
"j": 1,
"f": "ورقة الحظ",
"rw": "اختار أي حد يجاوب مكانك، ولو غلط النقاط ليك."
}
];

/* عروستي — 120 كلمة: 4 فئات × (15 سهل + 15 صعب). كل كلمة [عربي, English] */
const CHARADES = [{"c": "أماكن", "easy": [["مدرسة", "School"], ["مستشفى", "Hospital"], ["سوق", "Market"], ["حديقة", "Park"], ["مطعم", "Restaurant"], ["بيت", "House"], ["شارع", "Street"], ["مسجد", "Mosque"], ["كنيسة", "Church"], ["محل", "Shop"], ["بنك", "Bank"], ["نادي", "Club"], ["بحر", "Beach"], ["جبل", "Mountain"], ["مزرعة", "Farm"]], "hard": [["مكتبة", "Library"], ["مطار", "Airport"], ["متحف", "Museum"], ["صيدلية", "Pharmacy"], ["محطة قطار", "Train station"], ["سينما", "Cinema"], ["مسرح", "Theater"], ["جامعة", "University"], ["مكتب بريد", "Post office"], ["فندق", "Hotel"], ["ميناء", "Port"], ["جزيرة", "Island"], ["صحراء", "Desert"], ["مخبز", "Bakery"], ["صالة ألعاب رياضية", "Gym"]]}, {"c": "حيوانات", "easy": [["قطة", "Cat"], ["كلب", "Dog"], ["حصان", "Horse"], ["بطة", "Duck"], ["سمكة", "Fish"], ["عصفور", "Bird"], ["بقرة", "Cow"], ["خروف", "Sheep"], ["أرنب", "Rabbit"], ["أسد", "Lion"], ["فيل", "Elephant"], ["قرد", "Monkey"], ["دجاجة", "Chicken"], ["معزة", "Goat"], ["فراشة", "Butterfly"]], "hard": [["زرافة", "Giraffe"], ["بطريق", "Penguin"], ["أخطبوط", "Octopus"], ["كنغر", "Kangaroo"], ["بومة", "Owl"], ["تمساح", "Crocodile"], ["وحيد القرن", "Rhino"], ["فرس النهر", "Hippo"], ["نعامة", "Ostrich"], ["سلحفاة", "Turtle"], ["عنكبوت", "Spider"], ["نحلة", "Bee"], ["ذئب", "Wolf"], ["ثعلب", "Fox"], ["دب", "Bear"]]}, {"c": "حاجات في البيت", "easy": [["كرسي", "Chair"], ["باب", "Door"], ["سرير", "Bed"], ["مراية", "Mirror"], ["مفتاح", "Key"], ["شباك", "Window"], ["ترابيزة", "Table"], ["كنبة", "Sofa"], ["كوباية", "Cup"], ["معلقة", "Spoon"], ["شوكة", "Fork"], ["طبق", "Plate"], ["مخدة", "Pillow"], ["بطانية", "Blanket"], ["فرشة سنان", "Toothbrush"]], "hard": [["مكنسة كهربائية", "Vacuum cleaner"], ["غسالة", "Washing machine"], ["ستارة", "Curtain"], ["سجادة", "Carpet"], ["مصباح", "Lamp"], ["تلاجة", "Fridge"], ["بوتاجاز", "Stove"], ["مكواة", "Iron"], ["دش", "Shower"], ["حنفية", "Faucet"], ["دولاب", "Wardrobe"], ["درج", "Drawer"], ["ريموت", "Remote"], ["شمعة", "Candle"], ["سلم", "Ladder"]]}, {"c": "حاجات ليها علاقة بالشغل", "easy": [["قلم", "Pen"], ["ورقة", "Paper"], ["كمبيوتر", "Computer"], ["موبايل", "Phone"], ["شنطة", "Bag"], ["مكتب", "Desk"], ["كرسي مكتب", "Office chair"], ["نوتة", "Notebook"], ["مقص", "Scissors"], ["مسطرة", "Ruler"], ["ساعة", "Watch"], ["نظارة", "Glasses"], ["كتاب", "Book"], ["تليفون أرضي", "Telephone"], ["طابعة", "Printer"]], "hard": [["اجتماع", "Meeting"], ["عرض تقديمي", "Presentation"], ["موعد نهائي", "Deadline"], ["بريد إلكتروني", "Email"], ["كلمة سر", "Password"], ["شاحن", "Charger"], ["سماعات", "Headphones"], ["كاميرا", "Camera"], ["لوحة مفاتيح", "Keyboard"], ["ماوس", "Mouse"], ["ملف", "File"], ["تقويم", "Calendar"], ["خريطة ذهنية", "Mind map"], ["لوحة ألوان", "Color palette"], ["قلم تابلت", "Stylus"]]}];

/* دليل اللعب — نفس كارت الدليل في نسخة الطباعة */
const K_GUIDE = [["إزاي تلعب؟", [
 "اتقسموا فريقين، وكل دور واحد من الفريق يسحب كارت.",
 "اقرا الوصف والإفيه بصوت عالي وورّيهم الإيموجي. الإيموجي لو اتجمع بيتقرا اسم الفيلم.",
 "أول واحد من فريقك يقول اسم الفيلم الصح ياخد نقط الكارت: سهل ١٠، متوسط ٢٠، صعب ٣٠.",
 "الإجابة على ضهر الكارت، مكتوبة مقلوبة علشان اللي سحب ما يشوفهاش بالغلط.",
 "ورقة الحظ: نفّذ اللي مكتوب عليها. أول فريق يوصل ٢٠٠ نقطة يكسب.",
 "والأرقام العادية في الأركان؟ تقدر تلعب بيها أي لعبة كوتشينة تانية."]]];

const K_COL = {"♥":["#b2508d","#ffe3f3","#fbf9f6"],"♦":["#b4500f","#ffe6d3","#fbf9f6"],"♣":["#6b4fd6","#ece6ff","#fbf9f6"],"♠":["#1a1917","#eeebe6","#fbf9f6"],"★":["#1a1917","#fbf9f6","#fe6bc7"]};
const K_LVL = {10:"سهل", 20:"متوسط", 30:"صعب"};
const arNum = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
let kOrder = [], kPos = -1, kFlipped = false;
function kShuffle() { kOrder = DECK.map((_, i) => i); for (let i = kOrder.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [kOrder[i], kOrder[j]] = [kOrder[j], kOrder[i]]; } kPos = -1; }
function kFront(c) {
  const [ink, tint, bg] = K_COL[c.s], j = !!c.j, sym = j ? "★" : c.s;
  const corner = cls => `<span class="kf-c ${cls}${j ? " jk" : ""}"><b>${esc(c.r)}</b><i>${sym}</i></span>`;
  const body = j
    ? `<span class="kf-jt"><small>جوكر دماغ عليا</small><b>ورقة الحظ</b></span>
       <span class="kf-star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z"/></svg></span>
       <span class="kf-box kf-rw">${esc(c.rw)}</span>`
    : `<span class="kf-pts"><b>${arNum(c.p)}</b> نقطة · ${K_LVL[c.p]}</span>
       <span class="kf-emo" dir="ltr">${esc(c.e)}</span>
       <span class="kf-desc">${esc(c.h)}</span>
       <span class="kf-box kf-quote" dir="${/^["A-Za-z]/.test(c.qt) ? "ltr" : "rtl"}">${esc(c.qt)}</span>`;
  return `<span class="kf${j ? " kf-j" : ""}" dir="rtl" style="--ink:${ink};--tint:${tint};--bg:${bg}"><span class="kf-frame"></span>${corner("tl")}${corner("br")}${body}</span>`;
}
function kBack(c) {
  const ans = c ? `<span class="kb-ans"><small>${c.j ? "جوكر" : "الفيلم"}</small><b dir="auto">${esc(c.f)}</b></span>` : "";
  return `<span class="kb" dir="rtl"><span class="kb-frame"></span><span class="kb-tape"></span><span class="kb-logo">دماغ عليا</span><span class="kb-mid">${c ? "" : "اسحب كارت"}</span>${ans}<span class="kb-suits"><i>♥</i><i>♦</i><i>♣</i><i>♠</i></span></span>`;
}
function kRender() {
  const card = $("#kCard"); if (!card) return;
  const c = kPos >= 0 ? DECK[kOrder[kPos]] : null;
  $("#kFront").innerHTML = c ? kFront(c) : kBack(null);
  $("#kBack").innerHTML = kBack(c);
  card.classList.toggle("flipped", !!c && kFlipped);
  card.setAttribute("aria-label", c ? t("deck.flip") : t("deck.draw"));
  $("#kFlip").hidden = !c;
  const left = kOrder.length - kPos - 1;
  $("#kCount").textContent = c ? t("deck.left").replace("{n}", lang === "ar" ? arNum(left) : left) : t("deck.start");
  const pv = $("#kPrev"), nx = $("#kNext"), nm = $("#kNum");
  if (pv) { pv.disabled = kPos <= 0; pv.setAttribute("aria-label", t("deck.prev")); }
  if (nx) nx.setAttribute("aria-label", t("deck.next"));
  if (nm) nm.textContent = c ? (kPos + 1) + " / " + kOrder.length : "";
}
/* toss: the old card flies off like a thrown sheet, the next one settles in */
let kBusy = false;
function kToss(step) {
  if (kBusy) return;
  if (step < 0 && kPos <= 0) return;
  const stage = $("#kStage"), card = $("#kCard");
  if (!stage || kPos < 0) { step > 0 ? kDraw() : (kPos--, kFlipped = false, kRender()); return; }
  kBusy = true;
  const rtl = document.documentElement.dir === "rtl";
  const side = (step > 0 ? 1 : -1) * (rtl ? -1 : 1);
  if (step > 0) {
    const ghost = document.createElement("div"); ghost.className = "ktoss"; ghost.setAttribute("aria-hidden", "true");
    const copy = card.cloneNode(true); copy.removeAttribute("id"); copy.querySelectorAll("[id]").forEach(n => n.removeAttribute("id")); copy.tabIndex = -1;
    ghost.appendChild(copy); stage.appendChild(ghost);
    kDraw();
    card.classList.add("k-in");
    ghost.style.setProperty("--tx", side * 135 + "%"); ghost.style.setProperty("--rot", side * (24 + Math.random() * 14) + "deg");
    requestAnimationFrame(() => { ghost.classList.add("go"); });
    setTimeout(() => { ghost.remove(); card.classList.remove("k-in"); kBusy = false; }, 620);
  } else {
    kPos--; kFlipped = false; kRender();
    card.style.setProperty("--tx", -side * 135 + "%"); card.style.setProperty("--rot", -side * 28 + "deg");
    card.classList.add("k-back");
    setTimeout(() => { card.classList.remove("k-back"); kBusy = false; }, 560);
  }
}
(function () {
  const stage = $("#kStage"); if (!stage) return;
  let x0 = null, y0 = 0;
  stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    const rtl = document.documentElement.dir === "rtl";
    kToss(rtl ? (dx < 0 ? 1 : -1) : (dx > 0 ? 1 : -1));
  });
})();
function kDraw() {
  if (!kOrder.length || kPos >= kOrder.length - 1) { const again = kOrder.length > 0; kShuffle(); if (again) { kRender(); $("#kCount").textContent = t("deck.done"); } }
  kPos++; kFlipped = false; kRender();
}

/* ---------- عروستي ---------- */
let chCat = -1, chLvl = "all", chPool = [], chPos = -1;
function chBuild() {
  chPool = [];
  CHARADES.forEach((c, ci) => { if (chCat >= 0 && ci !== chCat) return; ["easy", "hard"].forEach(l => { if (chLvl !== "all" && l !== chLvl) return; c[l].forEach(w => chPool.push({ ci, l, w })); }); });
  for (let i = chPool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [chPool[i], chPool[j]] = [chPool[j], chPool[i]]; }
  chPos = -1;
}
function chRender() {
  const box = $("#chCard"); if (!box) return;
  $("#chCats").innerHTML = [["-1", "كل الفئات"], ...CHARADES.map((c, i) => [String(i), c.c])].map(([v, l]) => `<button class="chip" type="button" data-chcat="${v}" aria-pressed="${+v === chCat}">${esc(l)}</button>`).join("") +
    `<span class="ch-sep" aria-hidden="true"></span>` + [["all", "سهل وصعب"], ["easy", "سهل بس"], ["hard", "صعب بس"]].map(([v, l]) => `<button class="chip" type="button" data-chlvl="${v}" aria-pressed="${v === chLvl}">${l}</button>`).join("");
  const x = chPos >= 0 ? chPool[chPos] : null;
  box.className = "ch-card" + (x ? " on " + x.l : "");
  box.innerHTML = x
    ? `<span class="ch-top"><span class="ch-cat">${esc(CHARADES[x.ci].c)}</span><span class="ch-lvl">${x.l === "easy" ? "سهل" : "صعب"}</span></span><b class="ch-ar">${esc(x.w[0])}</b><span class="ch-en" dir="ltr" lang="en">${esc(x.w[1])}</span><span class="ch-mark">دماغ عليا</span>`
    : `<span class="ch-top"><span class="ch-cat">عروستي</span></span><b class="ch-ar">؟</b><span class="ch-en">مثّل الكلمة من غير ولا كلمة</span><span class="ch-mark">دماغ عليا</span>`;
  $("#chCount").textContent = x ? `فاضل ${arNum(chPool.length - chPos - 1)} كلمة` : `${arNum(chPool.length)} كلمة مستنياك`;
}
function chDraw() { if (chPos >= chPool.length - 1) chBuild(); chPos++; chRender(); }

document.addEventListener("click", e => {
  if (e.target.closest("#kDraw")) { kDraw(); return; }
  if (e.target.closest("#kNext")) { kToss(1); return; }
  if (e.target.closest("#kPrev")) { kToss(-1); return; }
  if (e.target.closest("#kFlip") || e.target.closest("#kCard")) { if (kPos < 0) { kDraw(); return; } kFlipped = !kFlipped; kRender(); return; }
  const cc = e.target.closest("[data-chcat]"); if (cc) { chCat = +cc.dataset.chcat; chBuild(); chRender(); return; }
  const cl = e.target.closest("[data-chlvl]"); if (cl) { chLvl = cl.dataset.chlvl; chBuild(); chRender(); return; }
  if (e.target.closest("#chDraw") || e.target.closest("#chCard")) { chDraw(); return; }
});
if ($("#lang")) $("#lang").addEventListener("click", () => setTimeout(() => { kRender(); chRender(); }, 0));
if ($("#kGuide")) $("#kGuide").innerHTML = K_GUIDE.map(([h, ls]) => `<details><summary>${esc(h)}</summary><ul>${ls.map(l => `<li>${esc(l)}</li>`).join("")}</ul></details>`).join("");
if ($("#kCard")) { kShuffle(); kRender(); }
if ($("#chCard")) { chBuild(); chRender(); }
