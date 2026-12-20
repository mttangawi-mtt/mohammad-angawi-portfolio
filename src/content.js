/* ============================================================
   Portfolio content — ALL text lives here, in both languages.
   ------------------------------------------------------------
   HOW TO EDIT (for humans and AI assistants):
   - T.en / T.ar: every visible string on the main journey.
     Keep both languages in sync when adding/removing keys.
   - CASES.en / CASES.ar: case-study pages opened by clicking
     a project cover. Plain HTML strings; images via IMG.
   - Do not invent projects, clients or statistics.
     Featured projects are ONLY Mawqifi and Da'a.
     Da'a is a team project (research team role).
   ============================================================ */
/* Project images live in the images/ folder next to index.html.
   To change an image, replace the file or edit the path here. */
const IMG={
  mawCover:'images/mawqifi-cover.png',
  mawScreens:'images/mawqifi-screens.png',
  mawProblem:'images/mawqifi-problem-solution.png',
  daaCover:'images/daa-cover.jpg',
  daaParent:'images/daa-parent.jpg',
  daaPhone:'images/daa-phone.jpg'
};
const T={
en:{dir:'ltr',logo:'Mohammad Angawi',accentName:'محمد عنقاوي',name:'Mohammad<br>Angawi',
 bio:'HCI student at Umm Al-Qura University, Makkah. I design experiences around people — grounded in user research, tested with real users.',
 chips:['User Research','UX/UI','Prototyping','Usability'],hint:'Scroll to drift ↓',view:'View case study →',
 maw:'Mawqifi',mawAlt:'موقفي',daa:"Da'a",daaAlt:'دَعَة',
 achTitle:'Achievements & Experience',
 ach:[['NMKKN UI/UX Bootcamp','2026'],['Kodree UX/UI Curriculum','3 months'],['KAUST Academy','AI Specialization 2026–2027'],['UI Design Camp Supervisor','Volunteering'],['Jeddah Design Community','Interaction Design Foundation']],
 toolsTitle:'Tools & Skills',tiles:['Figma','FigJam','Canva','Excel','AI Tools'],
 skills:'User Research · Interviews · Heuristic Evaluation<br>Information Architecture · User Flows · Wireframing · Usability Testing',
 floatChips:['User Research','Interviews','Usability','Prototyping','Figma','HCI'],
 where:{center:'Center',ach:'Up — Achievements',tools:'Down — Tools',end:"Center — Let's connect"},
 langBtn:'العربية',dark:'Dark',light:'Light'},
ar:{dir:'rtl',logo:'محمد عنقاوي',accentName:'Mohammad Angawi',name:'محمد<br>عنقاوي',
 bio:'طالب تفاعل الإنسان مع الحاسب بجامعة أم القرى في مكة. أصمم تجارب حول الإنسان، مبنية على بحث المستخدم ومختبرة مع مستخدمين حقيقيين.',
 chips:['بحث المستخدم','تجربة وواجهة المستخدم','النماذج الأولية','قابلية الاستخدام'],hint:'مرّر لتتنقل ↓',view:'عرض دراسة الحالة ←',
 maw:'موقفي',mawAlt:'Mawqifi',daa:'دَعَة',daaAlt:"Da'a",
 achTitle:'الإنجازات والخبرة',
 ach:[['معسكر UI/UX من نمكّن','2026'],['منهج UX/UI في كودري','٣ أشهر'],['أكاديمية كاوست','تخصص الذكاء الاصطناعي 2026–2027'],['مشرف معسكر تصميم الواجهات','عمل تطوعي'],['مجتمع التصميم في جدة','مؤسسة تصميم التفاعل']],
 toolsTitle:'الأدوات والمهارات',tiles:['Figma','FigJam','Canva','Excel','أدوات الذكاء الاصطناعي'],
 skills:'بحث المستخدم · المقابلات · التقييم الإرشادي<br>معمارية المعلومات · تدفقات المستخدم · الهياكل الأولية · اختبار قابلية الاستخدام',
 floatChips:['بحث المستخدم','المقابلات','قابلية الاستخدام','النماذج الأولية','Figma','HCI'],
 where:{center:'المركز',ach:'فوق — الإنجازات',tools:'تحت — الأدوات',end:'المركز — لنتواصل'},
 langBtn:'English',dark:'النمط الداكن',light:'النمط الفاتح'}};
/* PROJECTS — to add a project later: copy one entry, change id/title/cover,
   write its case study in both languages, and add the cover image.
   It will appear in the world and camera path automatically. */
const PROJECTS=[
 {id:'maw',cover:IMG.mawCover,title:{en:'Mawqifi',ar:'موقفي'},alt:{en:'موقفي',ar:'Mawqifi'},
  case:{en:`<h2>Mawqifi <span class="alt">موقفي</span></h2><p class="sub">Peer-to-peer smart parking rental — owners list unused private spots, drivers book them in advance instead of circling the block.</p><img src="${IMG.mawCover}"><h3>The problem</h3><p>Drivers waste 10–20 minutes searching for parking, with no way to know availability or price in advance — while private spots sit empty nearby.</p><img src="${IMG.mawProblem}"><h3>My role &amp; research</h3><p>I ran 5 user interviews, analyzed 7 competitors, and ran 3 rounds of card sorting to shape the information architecture. Findings pointed to one need: certainty — a known spot, at a known price, before leaving.</p><h3>Design</h3><p>Search, booking, e-payment, and notifications in one calm flow, prototyped in Figma from mid to high fidelity.</p><img src="${IMG.mawScreens}"><h3>What I learned</h3><p>Research decisions made early — especially around trust and price clarity — shaped every screen that followed. Next step: usability testing with drivers and owners.</p>`,
        ar:`<h2>موقفي <span class="alt">Mawqifi</span></h2><p class="sub">تأجير مواقف ذكي بين الأفراد: الملاك يعرضون مواقفهم الخاصة غير المستخدمة، والسائقون يحجزونها مسبقاً بدل الدوران بحثاً عن موقف.</p><img src="${IMG.mawCover}"><h3>المشكلة</h3><p>يضيع السائقون من ١٠ إلى ٢٠ دقيقة في البحث عن موقف، دون معرفة التوفر أو السعر مسبقاً، بينما تبقى مواقف خاصة فارغة بالقرب منهم.</p><img src="${IMG.mawProblem}"><h3>دوري والبحث</h3><p>أجريت ٥ مقابلات مع مستخدمين، وحللت ٧ منافسين، ونفذت ٣ جولات فرز بطاقات لبناء معمارية المعلومات. أشارت النتائج إلى حاجة واحدة: اليقين، موقف معروف بسعر معروف قبل الانطلاق.</p><h3>التصميم</h3><p>بحث وحجز ودفع إلكتروني وإشعارات في تدفق واحد هادئ، صممته كنموذج أولي في فيجما من الدقة المتوسطة إلى العالية.</p><img src="${IMG.mawScreens}"><h3>ما تعلمته</h3><p>قرارات البحث المبكرة، خصوصاً حول الثقة ووضوح السعر، شكّلت كل شاشة جاءت بعدها. الخطوة التالية: اختبار قابلية الاستخدام مع السائقين والملاك.</p>`}},
 {id:'daa',cover:IMG.daaCover,title:{en:"Da'a",ar:'دَعَة'},alt:{en:'دَعَة',ar:"Da'a"},
  case:{en:`<h2>Da'a <span class="alt">دَعَة</span></h2><p class="sub">School transport safety — parents follow their children's trips live and arrive at peace of mind. A team project; I was part of the team responsible for the research phase.</p><img src="${IMG.daaCover}"><h3>The problem</h3><p>Parents hand their children to school transport with no visibility: no live location, no arrival estimate, no instant alerts when something changes.</p><img src="${IMG.daaParent}"><h3>Research</h3><p>Our team studied competitors, surveyed parents, and interviewed users to understand what reassurance actually looks like: live tracking, a trusted driver, and instant notifications.</p><h3>Design</h3><p>A calm parent experience — trip status at a glance, expected arrival time, and alerts that matter, designed in Figma with the team.</p><img src="${IMG.daaPhone}"><h3>What I learned</h3><p>Designing for trust means designing for the anxious moment, not the average one. Every research insight was tested against that standard.</p>`,
        ar:`<h2>دَعَة <span class="alt">Da'a</span></h2><p class="sub">سلامة النقل المدرسي: يتابع الأهالي رحلات أبنائهم مباشرة ويصلون إلى الاطمئنان. مشروع جماعي، وكنت ضمن الفريق المسؤول عن مرحلة البحث.</p><img src="${IMG.daaCover}"><h3>المشكلة</h3><p>يسلّم الأهالي أبناءهم للنقل المدرسي دون أي رؤية: لا موقع مباشر، ولا وقت وصول متوقع، ولا تنبيهات فورية عند حدوث تغيير.</p><img src="${IMG.daaParent}"><h3>البحث</h3><p>درس فريقنا المنافسين، واستطلع آراء الأهالي، وقابل المستخدمين لفهم شكل الاطمئنان الحقيقي: تتبع مباشر، وسائق موثوق، وإشعارات فورية.</p><h3>التصميم</h3><p>تجربة هادئة للأهالي: حالة الرحلة بنظرة واحدة، ووقت الوصول المتوقع، وتنبيهات مهمة، صممناها في فيجما مع الفريق.</p><img src="${IMG.daaPhone}"><h3>ما تعلمته</h3><p>التصميم للثقة يعني التصميم للحظة القلق، لا للحظة العادية. كل نتيجة بحث اختبرناها بهذا المعيار.</p>`}}
];
