/* كوتشينة دماغ عليا — كذا لعبة في كارت واحد (التصميم الأصلي؛ الكلام بس اتغير 2026-12-24)
   s = اللون، r = الرتبة، w/we/lv = كلمة عروستي عربي/English/سهل أو صعب، f = الفيلم (على الضهر)، e = الإيموجي،
   h = الوصف، qt = الإفيه، p = نقاط الفيلم (10/20/30)، d = لو معرفتش، q = سؤال الضهر
   الجوكر «ورقة الحظ»: j = 1، rw = اللي مكتوب عليها */
const DECK = [
 {
"s": "♥",
"r": "A",
"w": "قطة",
"we": "Cat",
"lv": "easy",
"f": "الناظر",
"e": "👀🏫",
"h": "ابن بيخاف من ضله… ورث الكرسي اللي كان بيترعب منه",
"qt": "«كابتن كابتن… هو كله ضرب ضرب؟ مفيش شتيمة؟»",
"p": 10,
"d": "اتكلم بصوت كرتون لحد دورك الجاي.",
"q": "لو عندك اختيار واحد بس تمسحه من دماغك… هيكون إيه؟"
},
 {
"s": "♥",
"r": "2",
"w": "كلب",
"we": "Dog",
"lv": "easy",
"f": "اللمبي",
"e": "💡",
"h": "بيحب نوسة… وبيحاول يبقى شاعر على قد ما يقدر",
"qt": "«الحب الحب.. الشوق الشوق»",
"p": 10,
"d": "اعمل نفسك مذيع نشرة وقول خبر عن اللي جنبك.",
"q": "فكرة حلوة من غير تنفيذ… ولا تنفيذ بسيط لفكرة صادقة؟"
},
 {
"s": "♥",
"r": "3",
"w": "حصان",
"we": "Horse",
"lv": "easy",
"f": "اللي بالي بالك",
"e": "💭💭",
"h": "صحابه هم السبب… وهو مقتنع تمامًا",
"qt": "«واحد مصاحب علي علوكة وأشرف كخة عايزاني أطلع إيه؟ طيار؟»",
"p": 20,
"d": "قلّد صوت حيوان يختاره اللي على يمينك.",
"q": "لون واحد بس لبراندك طول العمر. هتختار إيه؟"
},
 {
"s": "♥",
"r": "4",
"w": "بطة",
"we": "Duck",
"lv": "easy",
"f": "عسل أسود",
"e": "🍯⚫",
"h": "رجع من أمريكا… وبلده استقبلته على طريقتها",
"qt": "«ارحم أمي العيانة»",
"p": 10,
"d": "ارقص ١٠ ثواني من غير مزيكا.",
"q": "لوجو يتفهم من أول نظرة… ولا لوجو يخليك تسأل؟"
},
 {
"s": "♥",
"r": "5",
"w": "سمكة",
"we": "Fish",
"lv": "easy",
"f": "صعيدي في الجامعة الأمريكية",
"e": "👳‍♂️🎓🇺🇸",
"h": "صعيدي متفوق… دخل عالم مش شبهه خالص",
"qt": "«خليكي فريش إحنا في رحلة»",
"p": 10,
"d": "قول اسمك بالعكس ٣ مرات ورا بعض.",
"q": "آخر إعلان فضل في دماغك… ليه فضل؟"
},
 {
"s": "♥",
"r": "6",
"w": "عصفور",
"we": "Bird",
"lv": "easy",
"f": "الإرهاب والكباب",
"e": "💣🍢",
"h": "راح يخلص ورقة… فالدنيا كلها وقفت معاه",
"qt": "«إحنا مبنلعبش عسكر وحرامية، إحنا لينا مطالب ولازم تتنفذ»",
"p": 20,
"d": "غنّي مطلع أي أغنية بصوت أوبرا.",
"q": "لو براندك لعبة… هيكون لعبة إيه؟"
},
 {
"s": "♥",
"r": "7",
"w": "بقرة",
"we": "Cow",
"lv": "easy",
"f": "طير إنت",
"e": "🐦👉",
"h": "بيجرب شخصيات كتير عشان يعجبها… وكل مرة تبوظ",
"qt": "«الله يقطع النت على النتين على اللي نتتوه عليك»",
"p": 20,
"d": "امشي زي البطريق لحد الباب وارجع.",
"q": "تريند ينتشر النهارده… ولا فكرة تعيش سنين؟"
},
 {
"s": "♥",
"r": "8",
"w": "زرافة",
"we": "Giraffe",
"lv": "hard",
"f": "ألف مبروك",
"e": "1️⃣0️⃣0️⃣0️⃣🎉",
"h": "بيصحى كل يوم… في نفس اليوم",
"qt": "«أنا مت موتات أحلى من دي بكتير»",
"p": 10,
"d": "اتكلم بالفصحى بس لحد دورك الجاي.",
"q": "إيه السؤال اللي بتسأله لنفسك قبل ما تبدأ أي حاجة؟"
},
 {
"s": "♥",
"r": "9",
"w": "بطريق",
"we": "Penguin",
"lv": "hard",
"f": "كده رضا",
"e": "👌😌",
"h": "تلاتة توأم… عايشين كأنهم واحد",
"qt": "«أنا صليت الجمعة اللي فاتت.. الدور على بيبو الجمعة دي»",
"p": 20,
"d": "احكي آخر حلم شفته بالتفصيل.",
"q": "قول آخر فيلم اتفرجت عليه مرتين."
},
 {
"s": "♥",
"r": "10",
"w": "أخطبوط",
"we": "Octopus",
"lv": "hard",
"f": "سمير وشهير وبهير",
"e": "🧑🧑🧑⏳",
"h": "رجعوا بالزمن… وقابلوا أهاليهم وهم شباب",
"qt": "«بهبوري يقول لمامي إيه؟»",
"p": 20,
"d": "اعمل إعلان لحاجة في جيبك في ١٥ ثانية.",
"q": "أكل شكله حلو وطعمه عادي… ولا شكله عادي وطعمه جامد؟"
},
 {
"s": "♥",
"r": "J",
"w": "كنغر",
"we": "Kangaroo",
"lv": "hard",
"f": "إكس لارج",
"e": "❌👕",
"h": "بيحاول يخس… والأكل بيحاول أكتر",
"qt": "«ماكلتش رز! ماكلتش رز!»",
"p": 10,
"d": "قول ٣ مجاملات للي قدامك من غير ما تضحك.",
"q": "السفر بيغيّر التفكير… ولا بيوضّحه؟"
},
 {
"s": "♥",
"r": "Q",
"w": "بومة",
"we": "Owl",
"lv": "hard",
"f": "فول الصين العظيم",
"e": "🫘🇨🇳🧱",
"h": "جبان أصلًا… بس الكلام كبير",
"qt": "«والله لأنيمك من المغرب يا صين!»",
"p": 20,
"d": "ارسم الفيلم في الهوا والباقيين يخمّنوا.",
"q": "لو حياتك فيلم… اسمه هيبقى إيه؟"
},
 {
"s": "♥",
"r": "K",
"w": "تمساح",
"we": "Crocodile",
"lv": "hard",
"f": "ظرف طارق",
"e": "✉️🚪✊",
"h": "حبها من صوتها… وعاش بشخصيتين",
"qt": "«أنا مش تبع حد.. أنا رئيس جمهورية نفسي»",
"p": 20,
"d": "اعمل صوت روبوت وإنت بتعد لـ١٠.",
"q": "آخر حاجة ضحكتك من قلبك؟"
},
 {
"s": "♦",
"r": "A",
"w": "كرسي",
"we": "Chair",
"lv": "easy",
"f": "برشامة",
"e": "💊",
"h": "لجنة امتحان… والغش شغال على ودنه",
"qt": "«انت ياض، أبوك وأمك قرايب؟ آه متجوزها، يبقوا قرايب»",
"p": 20,
"d": "اقف على رجل واحدة لحد ما الدور يلف.",
"q": "لو تتعشّى مع شخصية كرتون… مين؟"
},
 {
"s": "♦",
"r": "2",
"w": "باب",
"we": "Door",
"lv": "easy",
"f": "جاءنا البيان التالي",
"e": "📢📺",
"h": "اترفض كمذيع علشان مالوش واسطة… فلقى سر جوه مصنع ألبان",
"qt": "«أصل أنا حبيت الموضوع أوي»",
"p": 20,
"d": "مثّل مشهد درامي إنك لقيت شنطتك ضايعة.",
"q": "لونك المفضل… وليه هو بالذات؟"
},
 {
"s": "♦",
"r": "3",
"w": "سرير",
"we": "Bed",
"lv": "easy",
"f": "السفارة في العمارة",
"e": "🏛️🏢",
"h": "شقته بقت جنب سفارة… وحياته اتقلبت",
"qt": "«مش أنا عيد ميلادي النهاردة»",
"p": 20,
"d": "قول «أنا ديزاينر عبقري» بـ٣ لهجات.",
"q": "أكتر مكان في مصر نفسك تروحه؟"
},
 {
"s": "♦",
"r": "4",
"w": "مراية",
"we": "Mirror",
"lv": "easy",
"f": "عبود على الحدود",
"e": "🧔🚧",
"h": "دخل الجيش غصب عنه… وطلع بطل",
"qt": "«عايزين كشكول المحاضرات بتاع عبير»",
"p": 30,
"d": "خلّي اللي جنبك يعملك تسريحة بإيده.",
"q": "حاجة صغيرة بتفرّحك على طول؟"
},
 {
"s": "♦",
"r": "5",
"w": "مفتاح",
"we": "Key",
"lv": "easy",
"f": "الكيف",
"e": "🚬",
"h": "أخوين… واحد دكتور والتاني مزاجنجي",
"qt": "«بحبك يا ستاموني مهما الناس لاموني»",
"p": 30,
"d": "اعمل تمثال ومتتحركش ١٥ ثانية.",
"q": "لو عندك قوة خارقة واحدة… هتختار إيه؟"
},
 {
"s": "♦",
"r": "6",
"w": "شباك",
"we": "Window",
"lv": "easy",
"f": "عوكل",
"e": "✈️⚰️",
"h": "صحي لقى نفسه في بلد تانية",
"qt": "«إيه اللي جاب القلعة جنب البحر؟»",
"p": 20,
"d": "اعمل وش الإيموجي اللي يختاره اللي على شمالك.",
"q": "أغنية بتعيدها مية مرة ومش بتزهق؟"
},
 {
"s": "♦",
"r": "7",
"w": "ترابيزة",
"we": "Table",
"lv": "easy",
"f": "زكي شان",
"e": "🧠🥋",
"h": "بودي جارد… والمهمة أكبر منه",
"qt": "«اضرب كمان عايز أتوب»",
"p": 20,
"d": "مثّل إنك بتطبخ أكلة والباقيين يخمّنوا هي إيه.",
"q": "أول شغلانة اشتغلتها… واتعلمت منها إيه؟"
},
 {
"s": "♦",
"r": "8",
"w": "مكنسة كهربائية",
"we": "Vacuum cleaner",
"lv": "hard",
"f": "Finding Nemo",
"e": "🔍🐠",
"h": "اضطر يعدّي المحيط… ومعاه صحبته بتنسى كل حاجة",
"qt": "\"Just keep swimming.\"",
"p": 10,
"d": "اتكلم كأنك بتقدّم برنامج طبخ لحد دورك الجاي.",
"q": "لو تتعلم حاجة في يوم واحد… هتكون إيه؟"
},
 {
"s": "♦",
"r": "9",
"w": "غسالة",
"we": "Washing machine",
"lv": "hard",
"f": "Toy Story",
"e": "🧸📖",
"h": "الأوضة بتتكلم أول ما صاحبها يخرج… والجديد خطف مكان القديم",
"qt": "\"To infinity and beyond!\"",
"p": 10,
"d": "احكي نكتة… ولو محدش ضحك، احكي واحدة كمان.",
"q": "أحلى هدية جاتلك؟"
},
 {
"s": "♦",
"r": "10",
"w": "ستارة",
"we": "Curtain",
"lv": "hard",
"f": "The Lion King",
"e": "🦁👑",
"h": "عم شرير… وعينه على العرش",
"qt": "«أنا محاط بشلة متخلفة»",
"p": 10,
"d": "قلّد مشية حد في الأوضة والباقيين يخمّنوا مين.",
"q": "فيلم عيّطت فيه ومش مكسوف تعترف؟"
},
 {
"s": "♦",
"r": "J",
"w": "سجادة",
"we": "Carpet",
"lv": "hard",
"f": "شركة المرعبين",
"e": "🏢👹",
"h": "صريخ الأطفال هو اللي معيّشهم… وبنت صغيرة قلبت الشغلانة",
"qt": "«أنا حطاك في دماغي وبراقبك وهراقبك»",
"p": 10,
"d": "قول «شمسية» ١٠ مرات بسرعة.",
"q": "لو بقيت لوجو… شكلك هيبقى إيه؟"
},
 {
"s": "♦",
"r": "Q",
"w": "مصباح",
"we": "Lamp",
"lv": "hard",
"f": "Ratatouille",
"e": "🐀🍲",
"h": "أحسن طباخ في باريس… مش بني آدم",
"qt": "«عايز آكل وجهة نظر، ماعندكوش وجهة نظر؟!»",
"p": 20,
"d": "لف حوالين نفسك ٣ مرات وقول اسم فيلم بيحبه اللي قدامك.",
"q": "حاجة الناس متعرفهاش عنك؟"
},
 {
"s": "♦",
"r": "K",
"w": "تلاجة",
"we": "Fridge",
"lv": "hard",
"f": "ابن حميدو",
"e": "👬⛵🌊",
"h": "ظابطين متنكرين وسط الصيادين… ومركب جديد غرق أول ما لمس المية",
"qt": "«أنا كلمتي لا يمكن تنزل الأرض أبدًا»",
"p": 30,
"d": "وصف حد بيشرب مية بصوت معلّق ماتش.",
"q": "أكلة ممكن تاكلها كل يوم؟"
},
 {
"s": "♣",
"r": "A",
"w": "مدرسة",
"we": "School",
"lv": "easy",
"f": "أحلى الأوقات",
"e": "😍⏰",
"h": "جوابات من غير اسم… رجّعت صاحبات الطفولة لشبرا",
"qt": "«عايزة ورد يا إبراهيم»",
"p": 20,
"d": "غيّر صوتك لصوت طفل لحد دورك الجاي.",
"q": "لو رجعت ١٠ سنين… هتقول لنفسك إيه؟"
},
 {
"s": "♣",
"r": "2",
"w": "مستشفى",
"we": "Hospital",
"lv": "easy",
"f": "Inside Out",
"e": "🧠🔄",
"h": "المشاعر عايشة جوة دماغها… وبتتخانق على طول",
"qt": "\"Take her to the moon for me\"",
"p": 30,
"d": "قول ٥ حاجات لونها بينك في ١٠ ثواني.",
"q": "حلم صغير لسه محققتوش؟"
},
 {
"s": "♣",
"r": "3",
"w": "سوق",
"we": "Market",
"lv": "easy",
"f": "الدادة دودي",
"e": "🍼🐛",
"h": "حرامية… بس ولاد الضابط ربّوها أكتر من الحبس نفسه",
"qt": "«أنا مش كريم أنا كرم.. أنا مش كرم أنا كريم»",
"p": 20,
"d": "اعمل حركة نينجا بصوت عالي.",
"q": "مين أكتر حد بيلهمك؟"
},
 {
"s": "♣",
"r": "4",
"w": "حديقة",
"we": "Park",
"lv": "easy",
"f": "Home Alone",
"e": "🏠☝️",
"h": "نسوه في البيت… والحرامية دفعوا التمن",
"qt": "\"Keep the change, ya filthy animal\"",
"p": 10,
"d": "اتكلم وإنت ماسك مناخيرك لحد دورك الجاي.",
"q": "أغرب فكرة جت في دماغك الأسبوع ده؟"
},
 {
"s": "♣",
"r": "5",
"w": "مطعم",
"we": "Restaurant",
"lv": "easy",
"f": "Tangled",
"e": "🧶",
"h": "شعرها طويل أوي… وحلمها تشوف النور",
"qt": "«أنا نفسي أشوف في السما القناديل»",
"p": 20,
"d": "خلّي الباقيين يختارولك لقب ينادوك بيه باقي اللعب.",
"q": "الصبح ولا بالليل؟ وليه؟"
},
 {
"s": "♣",
"r": "6",
"w": "بيت",
"we": "House",
"lv": "easy",
"f": "Frozen",
"e": "🥶",
"h": "ملكة بتخبّي قوتها في جوانتي… لحد ما الصيف كله اتلغى",
"qt": "\"Some people are worth melting for.\"",
"p": 10,
"d": "اعمل فوتوسيشن موضة وهمي ٢٠ ثانية.",
"q": "كتاب ولا فيلم؟"
},
 {
"s": "♣",
"r": "7",
"w": "شارع",
"we": "Street",
"lv": "easy",
"f": "Aladdin",
"e": "🪔",
"h": "حرامي غلبان وتلات أمنيات… وأصدق أمنية كانت لحد تاني",
"qt": "\"Phenomenal cosmic powers… itty-bitty living space.\"",
"p": 20,
"d": "قول آخر إيموجي بعتّه… ومثّله.",
"q": "لو هتعيش في فيلم كرتون… أنهي واحد؟"
},
 {
"s": "♣",
"r": "8",
"w": "مكتبة",
"we": "Library",
"lv": "hard",
"f": "Moana",
"e": "⛵👧🐓",
"h": "بنت من جزيرة… والمحيط ناداها",
"qt": "«المحيط اختارني»",
"p": 20,
"d": "قول أسامي ٥ أفلام كرتون في ١٠ ثواني.",
"q": "أكتر كلمة بتقولها؟"
},
 {
"s": "♣",
"r": "9",
"w": "مطار",
"we": "Airport",
"lv": "hard",
"f": "الباشا تلميذ",
"e": "🎩🎒",
"h": "ظابط متنكر في جامعة… وبيحقق من جوه",
"qt": "«يا فاشل يا فاشل»",
"p": 10,
"d": "ارقص رقصة الفراخ ١٠ ثواني.",
"q": "بتعمل إيه علشان تهدى؟"
},
 {
"s": "♣",
"r": "10",
"w": "متحف",
"we": "Museum",
"lv": "hard",
"f": "Lilo & Stitch",
"e": "🌺🪡",
"h": "بنت صغيرة… وكائن فضائي بقى أخوها",
"qt": "«أوهانا يعني العيلة»",
"p": 20,
"d": "اعمل نفسك مرشد سياحي واشرح الأوضة كأنها متحف.",
"q": "يوم إجازة كامل… هتعمل فيه إيه؟"
},
 {
"s": "♣",
"r": "J",
"w": "صيدلية",
"we": "Pharmacy",
"lv": "hard",
"f": "عندليب الدقي",
"e": "🐦🎤",
"h": "توأم واحد غني وواحد غلبان… واتبدلوا",
"qt": "«مين حبيب بابا.. أنا»",
"p": 10,
"d": "قول جملة حلوة عن نفسك بصوت عالي وبثقة.",
"q": "أحلى مكان أثري زرته؟"
},
 {
"s": "♣",
"r": "Q",
"w": "محطة قطار",
"we": "Train station",
"lv": "hard",
"f": "Zootopia",
"e": "🦓🏙️",
"h": "أرنبة صغيرة بقت ظابط… في مدينة كلها حيوانات",
"qt": "\"Anyone can be anything\"",
"p": 10,
"d": "همهم لحن أغنية والباقيين يخمّنوا.",
"q": "لو تقدر تغيّر حاجة واحدة في الدنيا؟"
},
 {
"s": "♣",
"r": "K",
"w": "سينما",
"we": "Cinema",
"lv": "hard",
"f": "Titanic",
"e": "🚢🧊",
"h": "كسب تذكرة في بوكر… وركب أكبر مركب في الدنيا",
"qt": "\"I'm the king of the world!\"",
"p": 10,
"d": "اعمل وش زعلان، فرحان، متفاجئ… ورا بعض بسرعة.",
"q": "اللعبة اللي بتكسب فيها دايمًا؟"
},
 {
"s": "♠",
"r": "A",
"w": "قلم",
"we": "Pen",
"lv": "easy",
"f": "الجزيرة",
"e": "🏝️",
"h": "ابن كبير العيلة في الصعيد… وتجارته محدش يقدر يكتبها في دفتر",
"qt": "«من النهاردة مفيش حكومة.. أنا الحكومة»",
"p": 20,
"d": "علّق على اللي قدامك كأنه ماتش نهائي.",
"q": "بتحب تبقى قائد… ولا في الفريق؟"
},
 {
"s": "♠",
"r": "2",
"w": "ورقة",
"we": "Paper",
"lv": "easy",
"f": "بنك الحظ",
"e": "🏦🍀",
"h": "تلاتة فاشلين… بيخططوا لسرقة",
"qt": "«دارت يا صيع!»",
"p": 20,
"d": "اعمل حركة سوبر هيرو وقول اسم البطل بتاعك.",
"q": "لو حد عملك براند… اسمه هيبقى إيه؟"
},
 {
"s": "♠",
"r": "3",
"w": "كمبيوتر",
"we": "Computer",
"lv": "easy",
"f": "وقفة رجالة",
"e": "🧍‍♂️🧍‍♂️🧍‍♂️",
"h": "صحاب العمر… بيفكوا صاحبهم اللي مراته ماتت",
"qt": "«هسيبه للأيام تربيه»",
"p": 30,
"d": "ابدأ كل جملة بـ«يا جماعة الخير» لحد دورك الجاي.",
"q": "إمتى آخر مرة عملت حاجة لأول مرة؟"
},
 {
"s": "♠",
"r": "4",
"w": "موبايل",
"we": "Phone",
"lv": "easy",
"f": "لا تراجع ولا استسلام",
"e": "🚫🔙🚫🏳️",
"h": "حزلئوم دخل مهمة سرية… وهو مش فاهم أي حاجة",
"qt": "«يا عم أنت فاكرني جدو، أول ما أنزل هجبلك الجون»",
"p": 20,
"d": "قلّد إعلان قديم بتحبه.",
"q": "إيه الصوت اللي بيفرّحك؟"
},
 {
"s": "♠",
"r": "5",
"w": "شنطة",
"we": "Bag",
"lv": "easy",
"f": "إشاعة حب",
"e": "🗣️💘",
"h": "أخجل عريس في العيلة… عمه لفّق له حكاية مع نجمة علشان بنت عمه تغير",
"qt": "«كده برضه يا سونة يا خاين، ما تسألش فيا»",
"p": 30,
"d": "سلّم على كل واحد كأنك أول مرة تشوفه من سنين.",
"q": "لو تكلّم نفسك وإنت صغير… هتقوله إيه؟"
},
 {
"s": "♠",
"r": "6",
"w": "مكتب",
"we": "Desk",
"lv": "easy",
"f": "همام في أمستردام",
"e": "💪🌷🇳🇱",
"h": "سافر يشتغل بره… والغربة تعبته على الآخر",
"qt": "«عارفين هولندا؟»",
"p": 10,
"d": "ارسم حاجة وعينك مقفولة، والباقيين يخمّنوا.",
"q": "إيه الحاجة اللي بتخليك تقول «الله»؟"
},
 {
"s": "♠",
"r": "7",
"w": "كرسي مكتب",
"we": "Office chair",
"lv": "easy",
"f": "عسكر في المعسكر",
"e": "💂⛺",
"h": "اتنين في الجيش… وكل واحد فيهم حكاية",
"qt": "«البيت دا طاهر.. وهيفضل طول عمره طاهر»",
"p": 20,
"d": "قول أسامي كل اللي في الأوضة بالعكس.",
"q": "أحلى نصيحة اتقالتلك؟"
},
 {
"s": "♠",
"r": "8",
"w": "اجتماع",
"we": "Meeting",
"lv": "hard",
"f": "مرجان أحمد مرجان",
"e": "🪸👨🪸",
"h": "رجل أعمال غني… عاوز يبقى كل حاجة",
"qt": "«الحلزونة يامّه الحلزونة.. خبيني يامّه يا حلزونة»",
"p": 20,
"d": "صقّف ١٠ مرات وإنت بتقول اسم الفيلم اللي يختاروه.",
"q": "لو يومك ليه لون النهارده… لونه إيه؟"
},
 {
"s": "♠",
"r": "9",
"w": "عرض تقديمي",
"we": "Presentation",
"lv": "hard",
"f": "يا أنا يا خالتي",
"e": "🙋‍♂️🆚👵",
"h": "بيعمل المستحيل حتى السحر… عشان يتجوز اللي بيحبها",
"qt": "«وحياة أميرة لبنى وسميرة»",
"p": 10,
"d": "اعمل صوت باب بيزيّق وإنت ماشي.",
"q": "إيه السؤال اللي نفسك حد يسألهولك؟"
},
 {
"s": "♠",
"r": "10",
"w": "موعد نهائي",
"we": "Deadline",
"lv": "hard",
"f": "الفيل الأزرق 2",
"e": "🐘🔵2️⃣",
"h": "دكتور نفسي… والحالات اللي عنده مش عادية",
"qt": "«لا تخافوا ولكن احذروا»",
"p": 20,
"d": "اعمل نفسك بتتكلم في التليفون مع بطل الفيلم ده.",
"q": "مفاجأة… ولا خطة؟"
},
 {
"s": "♠",
"r": "J",
"w": "بريد إلكتروني",
"we": "Email",
"lv": "hard",
"f": "حرامية في كي جي تو",
"e": "🦹‍♂️🦹‍♂️🧸2️⃣",
"h": "حرامي… وبدل ما يتعاقب جت بنت صغيرة عاقبته",
"qt": "«ما تقوليش يا أمورة»",
"p": 20,
"d": "قول ٣ ألوان مش موجودة واخترعلهم أسامي.",
"q": "حاجة كنت خايف منها وعملتها؟"
},
 {
"s": "♠",
"r": "Q",
"w": "كلمة سر",
"we": "Password",
"lv": "hard",
"f": "الحرب العالمية التالتة",
"e": "⚔️🌍3️⃣",
"h": "صحي لقى نفسه… وسط شخصيات التاريخ",
"qt": "«أنا ماما يلا!»",
"p": 10,
"d": "اتكلم بالهمس لحد دورك الجاي.",
"q": "لو هتختار ريحة واحدة طول عمرك؟"
},
 {
"s": "♠",
"r": "K",
"w": "شاحن",
"we": "Charger",
"lv": "hard",
"f": "تيمور وشفيقة",
"e": "💥💑💥",
"h": "بيحبها… وبيتحكم فيها في نفس الوقت",
"qt": "«أنا ما ينفعش أكون غير سي السيد»",
"p": 30,
"d": "اعمل «بوستر» للفيلم بجسمك وثبّت ٥ ثواني.",
"q": "إيه أكتر حاجة بتحبها في نفسك؟"
},
 {
"s": "★",
"r": "JOKER",
"w": "جوكر",
"f": "ورقة الحظ",
"d": "",
"q": "لو تسافر بكرة… على فين؟",
"j": 1,
"rw": "اسحب كارت تاني وخد نقاطه مضاعفة."
},
 {
"s": "★",
"r": "JOKER",
"w": "دماغ عليا",
"f": "ورقة الحظ",
"d": "",
"q": "إيه اللي هيخليك تفتكر النهارده؟",
"j": 1,
"rw": "اختار أي حد يجاوب مكانك، ولو غلط النقاط ليك."
}
];

/* دليل اللعب — نفس كروت الدليل في نسخة الطباعة */
const K_GUIDE = [["إزاي تلعب؟", [
 "اتقسموا فريقين. كل دور واحد يسحب كارت. أول فريق يوصل ٢٠٠ نقطة يكسب.",
 "عروستي: مثّل الكلمة اللي فوق من غير ولا كلمة في دقيقة. فريقك عرفها؟ ١٠ نقط للسهلة و٢٠ للصعبة.",
 "اعرف الفيلم: اقرا الإيموجي والوصف، ولو محدش عرف اقرا الجملة المشهورة. أول واحد يقول اسم الفيلم ياخد نقط الفيلم (سهل ١٠ · متوسط ٢٠ · صعب ٣٠)… ومحدش عرف؟ اللي سحب يعمل التحدي.",
 "قبل ما تقلب الكارت، اللي جنبك يسألك سؤال الضهر. جاوبت بصراحة؟ نقطتين زيادة. والإجابة الصغيرة على الضهر برضه.",
 "ورقة الحظ؟ نفّذ اللي مكتوب عليها."]]];

const arNum = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const K_COL = {"♥":["#b2508d","#ffe3f3","#fbf9f6"],"♦":["#b4500f","#ffe6d3","#fbf9f6"],"♣":["#6b4fd6","#ece6ff","#fbf9f6"],"♠":["#1a1917","#eeebe6","#fbf9f6"],"★":["#1a1917","#fbf9f6","#fe6bc7"]};
let kOrder = [], kPos = -1, kFlipped = false;
function kShuffle() { kOrder = DECK.map((_, i) => i); for (let i = kOrder.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [kOrder[i], kOrder[j]] = [kOrder[j], kOrder[i]]; } kPos = -1; }
function kFront(c) {
  const [ink, tint, bg] = K_COL[c.s], j = !!c.j, sym = j ? "★" : c.s;
  const corner = cls => `<span class="kf-c ${cls}${j ? " jk" : ""}"><b>${esc(c.r)}</b><i>${sym}</i></span>`;
  const body = j
    ? `<span class="kf-jt"><small>جوكر دماغ عليا</small><b>ورقة الحظ</b></span>
       <span class="kf-star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z"/></svg></span>
       <span class="kf-box kf-rw"><em>مكافأتك</em><span>${esc(c.rw)}</span></span>
       <span class="kf-luck">اللي يسحبها… محظوظ</span>`
    : `<span class="kf-lbl">عروستي · <span class="lv">${c.lv === "hard" ? "صعب" : "سهل"}</span></span><span class="kf-word${c.w.length > 9 ? " long" : ""}"><span>${esc(c.w)}</span>${c.we ? `<span class="kw-en" dir="ltr" lang="en">${esc(c.we)}</span>` : ""}</span>
       <span class="kf-box"><em>اعرف الفيلم · <b>${arNum(c.p)}</b> نقطة</em><span class="kf-emo" dir="${/^[\x00-\x7F]/.test(c.f) ? "ltr" : "rtl"}">${esc(c.e)}</span><span>${esc(c.h)}</span>${c.qt ? `<span class="kf-qt">${esc(c.qt)}</span>` : ""}</span>
       <span class="kf-dare"><em>لو معرفتش:</em>${esc(c.d)}</span>`;
  return `<span class="kf" dir="rtl" style="--ink:${ink};--tint:${tint};--bg:${bg}"><span class="kf-frame"></span>${corner("tl")}${corner("br")}${body}</span>`;
}
/* QR → the site (same code as the printed cards and the box) */
const K_QR = `<svg class="kb-qr" viewBox="-2 -2 37 37" shape-rendering="crispEdges" aria-hidden="true"><rect x="-2" y="-2" width="37" height="37" fill="#fff"/><path d="M0,0h1v1h-1zM1,0h1v1h-1zM2,0h1v1h-1zM3,0h1v1h-1zM4,0h1v1h-1zM5,0h1v1h-1zM6,0h1v1h-1zM8,0h1v1h-1zM9,0h1v1h-1zM10,0h1v1h-1zM11,0h1v1h-1zM12,0h1v1h-1zM13,0h1v1h-1zM16,0h1v1h-1zM17,0h1v1h-1zM18,0h1v1h-1zM19,0h1v1h-1zM23,0h1v1h-1zM24,0h1v1h-1zM26,0h1v1h-1zM27,0h1v1h-1zM28,0h1v1h-1zM29,0h1v1h-1zM30,0h1v1h-1zM31,0h1v1h-1zM32,0h1v1h-1zM0,1h1v1h-1zM6,1h1v1h-1zM10,1h1v1h-1zM12,1h1v1h-1zM13,1h1v1h-1zM15,1h1v1h-1zM16,1h1v1h-1zM17,1h1v1h-1zM21,1h1v1h-1zM26,1h1v1h-1zM32,1h1v1h-1zM0,2h1v1h-1zM2,2h1v1h-1zM3,2h1v1h-1zM4,2h1v1h-1zM6,2h1v1h-1zM10,2h1v1h-1zM11,2h1v1h-1zM13,2h1v1h-1zM20,2h1v1h-1zM21,2h1v1h-1zM24,2h1v1h-1zM26,2h1v1h-1zM28,2h1v1h-1zM29,2h1v1h-1zM30,2h1v1h-1zM32,2h1v1h-1zM0,3h1v1h-1zM2,3h1v1h-1zM3,3h1v1h-1zM4,3h1v1h-1zM6,3h1v1h-1zM11,3h1v1h-1zM12,3h1v1h-1zM13,3h1v1h-1zM14,3h1v1h-1zM16,3h1v1h-1zM18,3h1v1h-1zM21,3h1v1h-1zM22,3h1v1h-1zM26,3h1v1h-1zM28,3h1v1h-1zM29,3h1v1h-1zM30,3h1v1h-1zM32,3h1v1h-1zM0,4h1v1h-1zM2,4h1v1h-1zM3,4h1v1h-1zM4,4h1v1h-1zM6,4h1v1h-1zM8,4h1v1h-1zM9,4h1v1h-1zM10,4h1v1h-1zM13,4h1v1h-1zM16,4h1v1h-1zM17,4h1v1h-1zM18,4h1v1h-1zM19,4h1v1h-1zM22,4h1v1h-1zM23,4h1v1h-1zM24,4h1v1h-1zM26,4h1v1h-1zM28,4h1v1h-1zM29,4h1v1h-1zM30,4h1v1h-1zM32,4h1v1h-1zM0,5h1v1h-1zM6,5h1v1h-1zM8,5h1v1h-1zM10,5h1v1h-1zM11,5h1v1h-1zM14,5h1v1h-1zM16,5h1v1h-1zM17,5h1v1h-1zM20,5h1v1h-1zM21,5h1v1h-1zM22,5h1v1h-1zM26,5h1v1h-1zM32,5h1v1h-1zM0,6h1v1h-1zM1,6h1v1h-1zM2,6h1v1h-1zM3,6h1v1h-1zM4,6h1v1h-1zM5,6h1v1h-1zM6,6h1v1h-1zM8,6h1v1h-1zM10,6h1v1h-1zM12,6h1v1h-1zM14,6h1v1h-1zM16,6h1v1h-1zM18,6h1v1h-1zM20,6h1v1h-1zM22,6h1v1h-1zM24,6h1v1h-1zM26,6h1v1h-1zM27,6h1v1h-1zM28,6h1v1h-1zM29,6h1v1h-1zM30,6h1v1h-1zM31,6h1v1h-1zM32,6h1v1h-1zM10,7h1v1h-1zM11,7h1v1h-1zM14,7h1v1h-1zM16,7h1v1h-1zM18,7h1v1h-1zM21,7h1v1h-1zM22,7h1v1h-1zM24,7h1v1h-1zM1,8h1v1h-1zM2,8h1v1h-1zM3,8h1v1h-1zM4,8h1v1h-1zM5,8h1v1h-1zM6,8h1v1h-1zM7,8h1v1h-1zM11,8h1v1h-1zM13,8h1v1h-1zM14,8h1v1h-1zM15,8h1v1h-1zM16,8h1v1h-1zM17,8h1v1h-1zM22,8h1v1h-1zM24,8h1v1h-1zM27,8h1v1h-1zM28,8h1v1h-1zM32,8h1v1h-1zM0,9h1v1h-1zM1,9h1v1h-1zM5,9h1v1h-1zM8,9h1v1h-1zM13,9h1v1h-1zM15,9h1v1h-1zM16,9h1v1h-1zM17,9h1v1h-1zM18,9h1v1h-1zM19,9h1v1h-1zM20,9h1v1h-1zM23,9h1v1h-1zM26,9h1v1h-1zM27,9h1v1h-1zM29,9h1v1h-1zM30,9h1v1h-1zM32,9h1v1h-1zM0,10h1v1h-1zM2,10h1v1h-1zM3,10h1v1h-1zM5,10h1v1h-1zM6,10h1v1h-1zM7,10h1v1h-1zM9,10h1v1h-1zM10,10h1v1h-1zM12,10h1v1h-1zM15,10h1v1h-1zM17,10h1v1h-1zM20,10h1v1h-1zM22,10h1v1h-1zM25,10h1v1h-1zM26,10h1v1h-1zM28,10h1v1h-1zM30,10h1v1h-1zM31,10h1v1h-1zM2,11h1v1h-1zM3,11h1v1h-1zM5,11h1v1h-1zM8,11h1v1h-1zM12,11h1v1h-1zM16,11h1v1h-1zM17,11h1v1h-1zM18,11h1v1h-1zM20,11h1v1h-1zM21,11h1v1h-1zM22,11h1v1h-1zM24,11h1v1h-1zM25,11h1v1h-1zM26,11h1v1h-1zM28,11h1v1h-1zM29,11h1v1h-1zM30,11h1v1h-1zM1,12h1v1h-1zM4,12h1v1h-1zM5,12h1v1h-1zM6,12h1v1h-1zM8,12h1v1h-1zM9,12h1v1h-1zM10,12h1v1h-1zM11,12h1v1h-1zM14,12h1v1h-1zM15,12h1v1h-1zM24,12h1v1h-1zM27,12h1v1h-1zM28,12h1v1h-1zM29,12h1v1h-1zM31,12h1v1h-1zM1,13h1v1h-1zM12,13h1v1h-1zM13,13h1v1h-1zM16,13h1v1h-1zM17,13h1v1h-1zM18,13h1v1h-1zM19,13h1v1h-1zM20,13h1v1h-1zM22,13h1v1h-1zM23,13h1v1h-1zM26,13h1v1h-1zM31,13h1v1h-1zM32,13h1v1h-1zM0,14h1v1h-1zM3,14h1v1h-1zM5,14h1v1h-1zM6,14h1v1h-1zM9,14h1v1h-1zM12,14h1v1h-1zM13,14h1v1h-1zM14,14h1v1h-1zM15,14h1v1h-1zM16,14h1v1h-1zM17,14h1v1h-1zM18,14h1v1h-1zM20,14h1v1h-1zM21,14h1v1h-1zM22,14h1v1h-1zM25,14h1v1h-1zM26,14h1v1h-1zM30,14h1v1h-1zM31,14h1v1h-1zM1,15h1v1h-1zM2,15h1v1h-1zM3,15h1v1h-1zM4,15h1v1h-1zM5,15h1v1h-1zM7,15h1v1h-1zM9,15h1v1h-1zM10,15h1v1h-1zM11,15h1v1h-1zM12,15h1v1h-1zM21,15h1v1h-1zM22,15h1v1h-1zM24,15h1v1h-1zM25,15h1v1h-1zM26,15h1v1h-1zM27,15h1v1h-1zM28,15h1v1h-1zM29,15h1v1h-1zM30,15h1v1h-1zM0,16h1v1h-1zM1,16h1v1h-1zM4,16h1v1h-1zM5,16h1v1h-1zM6,16h1v1h-1zM8,16h1v1h-1zM10,16h1v1h-1zM11,16h1v1h-1zM12,16h1v1h-1zM13,16h1v1h-1zM17,16h1v1h-1zM22,16h1v1h-1zM24,16h1v1h-1zM25,16h1v1h-1zM27,16h1v1h-1zM28,16h1v1h-1zM29,16h1v1h-1zM32,16h1v1h-1zM3,17h1v1h-1zM4,17h1v1h-1zM5,17h1v1h-1zM7,17h1v1h-1zM9,17h1v1h-1zM10,17h1v1h-1zM13,17h1v1h-1zM14,17h1v1h-1zM15,17h1v1h-1zM17,17h1v1h-1zM19,17h1v1h-1zM20,17h1v1h-1zM21,17h1v1h-1zM23,17h1v1h-1zM26,17h1v1h-1zM27,17h1v1h-1zM29,17h1v1h-1zM30,17h1v1h-1zM31,17h1v1h-1zM32,17h1v1h-1zM2,18h1v1h-1zM5,18h1v1h-1zM6,18h1v1h-1zM8,18h1v1h-1zM10,18h1v1h-1zM12,18h1v1h-1zM17,18h1v1h-1zM20,18h1v1h-1zM25,18h1v1h-1zM26,18h1v1h-1zM27,18h1v1h-1zM28,18h1v1h-1zM30,18h1v1h-1zM31,18h1v1h-1zM2,19h1v1h-1zM5,19h1v1h-1zM8,19h1v1h-1zM9,19h1v1h-1zM11,19h1v1h-1zM14,19h1v1h-1zM20,19h1v1h-1zM21,19h1v1h-1zM22,19h1v1h-1zM24,19h1v1h-1zM25,19h1v1h-1zM26,19h1v1h-1zM27,19h1v1h-1zM28,19h1v1h-1zM29,19h1v1h-1zM30,19h1v1h-1zM31,19h1v1h-1zM0,20h1v1h-1zM3,20h1v1h-1zM4,20h1v1h-1zM5,20h1v1h-1zM6,20h1v1h-1zM7,20h1v1h-1zM10,20h1v1h-1zM11,20h1v1h-1zM13,20h1v1h-1zM17,20h1v1h-1zM18,20h1v1h-1zM19,20h1v1h-1zM22,20h1v1h-1zM23,20h1v1h-1zM24,20h1v1h-1zM25,20h1v1h-1zM27,20h1v1h-1zM28,20h1v1h-1zM29,20h1v1h-1zM32,20h1v1h-1zM0,21h1v1h-1zM1,21h1v1h-1zM2,21h1v1h-1zM5,21h1v1h-1zM8,21h1v1h-1zM11,21h1v1h-1zM12,21h1v1h-1zM14,21h1v1h-1zM15,21h1v1h-1zM17,21h1v1h-1zM18,21h1v1h-1zM19,21h1v1h-1zM20,21h1v1h-1zM23,21h1v1h-1zM29,21h1v1h-1zM30,21h1v1h-1zM32,21h1v1h-1zM0,22h1v1h-1zM4,22h1v1h-1zM6,22h1v1h-1zM7,22h1v1h-1zM8,22h1v1h-1zM10,22h1v1h-1zM13,22h1v1h-1zM16,22h1v1h-1zM18,22h1v1h-1zM20,22h1v1h-1zM22,22h1v1h-1zM27,22h1v1h-1zM28,22h1v1h-1zM29,22h1v1h-1zM30,22h1v1h-1zM31,22h1v1h-1zM0,23h1v1h-1zM2,23h1v1h-1zM3,23h1v1h-1zM5,23h1v1h-1zM7,23h1v1h-1zM8,23h1v1h-1zM9,23h1v1h-1zM10,23h1v1h-1zM11,23h1v1h-1zM12,23h1v1h-1zM14,23h1v1h-1zM15,23h1v1h-1zM16,23h1v1h-1zM18,23h1v1h-1zM21,23h1v1h-1zM22,23h1v1h-1zM25,23h1v1h-1zM28,23h1v1h-1zM29,23h1v1h-1zM30,23h1v1h-1zM31,23h1v1h-1zM0,24h1v1h-1zM5,24h1v1h-1zM6,24h1v1h-1zM7,24h1v1h-1zM10,24h1v1h-1zM13,24h1v1h-1zM16,24h1v1h-1zM17,24h1v1h-1zM19,24h1v1h-1zM22,24h1v1h-1zM23,24h1v1h-1zM24,24h1v1h-1zM25,24h1v1h-1zM26,24h1v1h-1zM27,24h1v1h-1zM28,24h1v1h-1zM31,24h1v1h-1zM32,24h1v1h-1zM8,25h1v1h-1zM9,25h1v1h-1zM11,25h1v1h-1zM12,25h1v1h-1zM16,25h1v1h-1zM17,25h1v1h-1zM19,25h1v1h-1zM20,25h1v1h-1zM21,25h1v1h-1zM23,25h1v1h-1zM24,25h1v1h-1zM28,25h1v1h-1zM30,25h1v1h-1zM32,25h1v1h-1zM0,26h1v1h-1zM1,26h1v1h-1zM2,26h1v1h-1zM3,26h1v1h-1zM4,26h1v1h-1zM5,26h1v1h-1zM6,26h1v1h-1zM8,26h1v1h-1zM10,26h1v1h-1zM13,26h1v1h-1zM14,26h1v1h-1zM16,26h1v1h-1zM20,26h1v1h-1zM21,26h1v1h-1zM23,26h1v1h-1zM24,26h1v1h-1zM26,26h1v1h-1zM28,26h1v1h-1zM30,26h1v1h-1zM31,26h1v1h-1zM0,27h1v1h-1zM6,27h1v1h-1zM8,27h1v1h-1zM9,27h1v1h-1zM16,27h1v1h-1zM18,27h1v1h-1zM21,27h1v1h-1zM22,27h1v1h-1zM23,27h1v1h-1zM24,27h1v1h-1zM28,27h1v1h-1zM29,27h1v1h-1zM30,27h1v1h-1zM31,27h1v1h-1zM32,27h1v1h-1zM0,28h1v1h-1zM2,28h1v1h-1zM3,28h1v1h-1zM4,28h1v1h-1zM6,28h1v1h-1zM8,28h1v1h-1zM10,28h1v1h-1zM12,28h1v1h-1zM13,28h1v1h-1zM14,28h1v1h-1zM16,28h1v1h-1zM17,28h1v1h-1zM20,28h1v1h-1zM22,28h1v1h-1zM24,28h1v1h-1zM25,28h1v1h-1zM26,28h1v1h-1zM27,28h1v1h-1zM28,28h1v1h-1zM29,28h1v1h-1zM31,28h1v1h-1zM0,29h1v1h-1zM2,29h1v1h-1zM3,29h1v1h-1zM4,29h1v1h-1zM6,29h1v1h-1zM8,29h1v1h-1zM10,29h1v1h-1zM12,29h1v1h-1zM13,29h1v1h-1zM14,29h1v1h-1zM17,29h1v1h-1zM19,29h1v1h-1zM20,29h1v1h-1zM24,29h1v1h-1zM25,29h1v1h-1zM28,29h1v1h-1zM30,29h1v1h-1zM32,29h1v1h-1zM0,30h1v1h-1zM2,30h1v1h-1zM3,30h1v1h-1zM4,30h1v1h-1zM6,30h1v1h-1zM8,30h1v1h-1zM9,30h1v1h-1zM14,30h1v1h-1zM15,30h1v1h-1zM16,30h1v1h-1zM18,30h1v1h-1zM21,30h1v1h-1zM23,30h1v1h-1zM26,30h1v1h-1zM27,30h1v1h-1zM0,31h1v1h-1zM6,31h1v1h-1zM8,31h1v1h-1zM11,31h1v1h-1zM12,31h1v1h-1zM14,31h1v1h-1zM15,31h1v1h-1zM16,31h1v1h-1zM17,31h1v1h-1zM20,31h1v1h-1zM21,31h1v1h-1zM25,31h1v1h-1zM28,31h1v1h-1zM30,31h1v1h-1zM0,32h1v1h-1zM1,32h1v1h-1zM2,32h1v1h-1zM3,32h1v1h-1zM4,32h1v1h-1zM5,32h1v1h-1zM6,32h1v1h-1zM11,32h1v1h-1zM12,32h1v1h-1zM13,32h1v1h-1zM16,32h1v1h-1zM19,32h1v1h-1zM22,32h1v1h-1zM23,32h1v1h-1zM24,32h1v1h-1zM27,32h1v1h-1zM31,32h1v1h-1z" fill="#1a1917"/></svg>`;
function kBack(c) {
  return `<span class="kb" dir="rtl"><span class="kb-frame"></span><span class="kb-tape"></span><span class="kb-logo">دماغ عليا</span><span class="kb-q">${c ? esc(c.q) : ""}</span>${c ? `<span class="kb-ans">${c.j ? "ورقة الحظ… مفيش إجابة" : "الإجابة: <b>" + esc(c.f) + "</b>"}</span>` : ""}<span class="kb-qrrow"><i class="s4">♠</i><i class="s3">♣</i>${K_QR}<i class="s2">♦</i><i class="s1">♥</i></span></span>`;
}
function kRender() {
  const card = $("#kCard"); if (!card) return;
  const c = kPos >= 0 ? DECK[kOrder[kPos]] : null;
  $("#kFront").innerHTML = c ? kFront(c) : kBack(null);
  $("#kBack").innerHTML = kBack(c);
  card.classList.toggle("flipped", !!c && kFlipped);
  card.setAttribute("aria-label", c ? t("deck.flip") : t("deck.draw"));
  $("#kFlip").hidden = !c;
  $("#kCount").textContent = c ? t("deck.left").replace("{n}", lang === "ar" ? arNum(kOrder.length - kPos - 1) : kOrder.length - kPos - 1) : t("deck.start");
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
  const calm = false;
  if (calm || !stage || kPos < 0) { step > 0 ? kDraw() : (kPos--, kFlipped = false, kRender()); return; }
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
document.addEventListener("click", e => {
  if (e.target.closest("#kDraw")) { kDraw(); return; }
  if (e.target.closest("#kNext")) { kToss(1); return; }
  if (e.target.closest("#kPrev")) { kToss(-1); return; }
  if (e.target.closest("#kFlip") || e.target.closest("#kCard")) { if (kPos < 0) { kDraw(); return; } kFlipped = !kFlipped; kRender(); return; }
});
if ($("#lang")) $("#lang").addEventListener("click", () => setTimeout(kRender, 0));
const K_GUIDE_EN = [["How to play", [
 "Split into two teams. Each turn someone draws a card. First team to 200 points wins.",
 "Charades (عروستي): act out the word at the top without a single word, in one minute. Your team gets it? 10 points if it's easy, 20 if it's hard.",
 "Guess the film: read the emojis and the hint, and if nobody gets it, read the famous line. First to say the film wins its points (easy 10 · medium 20 · hard 30)… nobody got it? Whoever drew does the dare.",
 "Before you flip the card, the person next to you asks you the question on the back. Answered honestly? Two extra points. The tiny answer is on the back too.",
 "Lucky card? Do what it says."]]];
function kGuideRender() { const g = $("#kGuide"); if (!g) return; const open = g.querySelector("details") && g.querySelector("details").open;
  g.innerHTML = (lang === "ar" ? K_GUIDE : K_GUIDE_EN).map(([h, ls]) => `<details${open ? " open" : ""}><summary>${esc(h)}</summary><ul dir="${lang === "ar" ? "rtl" : "ltr"}">${ls.map(l => `<li>${esc(l)}</li>`).join("")}</ul></details>`).join(""); }
kGuideRender();
if ($("#lang")) $("#lang").addEventListener("click", () => setTimeout(kGuideRender, 0));
if ($("#kCard")) { kShuffle(); kRender(); }
