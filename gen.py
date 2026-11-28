import json
G={'start':{'en':'Getting started','ar':'البداية'},'tabs':{'en':'Main tabs','ar':'التابات الرئيسية'},'tools':{'en':'Tools','ar':'الأدوات'},'more':{'en':'More','ar':'المزيد'}}
P=[]
def page(id,g,te,ta,le,la,marks=None,secs=None,cap=None):
    s=[]
    if marks:
        s.append({'h':{'en':'Screen guide','ar':'شرح الشاشة'},'shot':{'id':id,'caption':{'en':te,'ar':ta},'marks':[{'n':i+1,'en':m[0],'ar':m[1]} for i,m in enumerate(marks)]}})
    s+= secs or []
    P.append({'id':id,'group':g,'title':{'en':te,'ar':ta},'lead':{'en':le,'ar':la},'sections':s})
def sec(he,ha,pe=None,pa=None,le=None,la=None,se=None,sa=None,ne=None,na=None):
    d={'h':{'en':he,'ar':ha}}
    if pe:d['p']={'en':pe,'ar':pa}
    if le:d['list']=[{'en':a,'ar':b} for a,b in zip(le,la)]
    if se:d['steps']=[{'en':a,'ar':b} for a,b in zip(se,sa)]
    if ne:d['note']={'en':ne,'ar':na}
    return d
note_med=("This information is educational and does not replace your doctor.","المعلومات دي تعليمية ومش بديل عن دكتورك.")

P.append({'id':'home','group':'start','title':{'en':'STELLARIS Documentation','ar':'دليل ستيلاريس'},
'lead':{'en':'STELLARIS is a lung-health companion app: it helps you understand your risk, track symptoms, keep your records and questions in one place, follow your care journey and learn, in Arabic and English.','ar':'ستيلاريس تطبيق مساعد لصحة الرئة: بيساعدك تفهم خطر الإصابة، وتتابع الأعراض، وتحتفظ بسجلاتك وأسئلتك في مكان واحد، وتتابع رحلتك العلاجية وتتعلم، بالعربي والإنجليزي.'},
'sections':[
{'h':{'en':'What the app does','ar':'التطبيق بيعمل إيه'},'list':[
{'en':'Risk assessment: four short steps and an educational result.','ar':'تقييم المخاطر: 4 خطوات قصيرة ونتيجة تعليمية.'},
{'en':'Symptom tracker with red-flag alerts and an emergency call shortcut.','ar':'متتبع الأعراض مع تنبيه للأعراض الخطيرة وزرار اتصال بالطوارئ.'},
{'en':'Medical records and doctor questions you can organise and review.','ar':'سجلات طبية وأسئلة للدكتور تقدر تنظمها وتراجعها.'},
{'en':'Care journey: appointments, medicines with reminders, side effects and follow-ups.','ar':'الرحلة العلاجية: مواعيد وأدوية بتنبيهات وأعراض جانبية ومتابعات.'},
{'en':'Vision Lab: choose a chest X-ray image and get an AI analysis result.','ar':'معمل الرؤية: اختار صورة أشعة صدر وخد نتيجة تحليل بالذكاء الاصطناعي.'},
{'en':'An AI assistant and an education library.','ar':'مساعد ذكاء اصطناعي ومكتبة تعليمية.'},
{'en':'Home-screen widgets and a launcher icon that follows your journey.','ar':'ويدجت للشاشة الرئيسية وأيقونة تطبيق بتتغير مع رحلتك.'}]},
{'note':{'en':'STELLARIS is not a medical device. It does not diagnose or treat. In an emergency call your local emergency number (Egypt ambulance: 123).','ar':'ستيلاريس مش جهاز طبي. مش بيشخّص ولا بيعالج. في الطوارئ اتصل برقم الطوارئ (إسعاف مصر: 123).'}},
{'h':{'en':'Browse the guide','ar':'تصفح الدليل'},'cards':[
{'to':'getting-started','title':{'en':'Getting started','ar':'البداية'},'text':{'en':'Install, language, theme','ar':'التثبيت واللغة والمظهر'}},
{'to':'tab-home','title':{'en':'Home','ar':'الرئيسية'},'text':{'en':'Journey, hero, quick actions','ar':'الرحلة والكارت والاختصارات'}},
{'to':'tab-myhealth','title':{'en':'My Health','ar':'صحتي'},'text':{'en':'Everything you saved','ar':'كل اللي حفظته'}},
{'to':'tab-assistant','title':{'en':'Assistant','ar':'المساعد'},'text':{'en':'Ask and share notes','ar':'اسأل وشارك ملاحظاتك'}},
{'to':'tab-care','title':{'en':'My Care Journey','ar':'رحلتي العلاجية'},'text':{'en':'Appointments and medicines','ar':'المواعيد والأدوية'}},
{'to':'tab-profile','title':{'en':'Profile','ar':'حسابي'},'text':{'en':'Settings and sign out','ar':'الإعدادات وتسجيل الخروج'}},
{'to':'widgets','title':{'en':'Widgets','ar':'الويدجت'},'text':{'en':'Six home-screen widgets','ar':'6 ويدجت للشاشة الرئيسية'}},
{'to':'faq','title':{'en':'FAQ','ar':'أسئلة شائعة'},'text':{'en':'Quick answers','ar':'إجابات سريعة'}}]}]})

page('getting-started','start','Getting started','البداية','Install the app and set it up in a minute.','ثبّت التطبيق وظبطه في دقيقة.',None,[
 sec('Install','التثبيت',se=['Download the APK you were given and open it.','Allow installing from this source if Android asks.','Open STELLARIS from the app list.'],sa=['نزّل ملف الـ APK اللي اتبعتلك وافتحه.','اسمح بالتثبيت من المصدر ده لو أندرويد سأل.','افتح ستيلاريس من قائمة التطبيقات.']),
 sec('Language and theme','اللغة والمظهر',pe='Switch between Arabic and English with the globe button on Home or in Profile. Switch dark and light with the moon/sun button. Your choice is remembered and the whole app follows one colour theme.',pa='بدّل بين العربي والإنجليزي بزرار الكورة الأرضية في الرئيسية أو في حسابي. وبدّل بين الداكن والفاتح بزرار القمر/الشمس. اختيارك بيتحفظ والتطبيق كله بيمشي على نفس الألوان.'),
 sec('Permissions','الأذونات',pe='The app asks for internet access (assistant and Vision Lab) and notification permission (medicine and appointment reminders). Nothing else.',pa='التطبيق بيطلب الإنترنت (للمساعد ومعمل الرؤية) وإذن الإشعارات (لتنبيهات الأدوية والمواعيد). مفيش حاجة تانية.')])

page('splash','start','Splash screen','شاشة البداية','The first screen you see when the app opens.','أول شاشة بتشوفها لما التطبيق يفتح.',[
 ('The STELLARIS logo and name.','شعار واسم ستيلاريس.'),('A short loading animation, then the app moves on by itself.','حركة تحميل قصيرة وبعدها التطبيق بيكمل لوحده.')])
page('onboarding','start','Onboarding','شاشات التعريف','A few swipeable pages that introduce the app. Shown on first use.','كام صفحة بتتسحب بتعرّف بالتطبيق. بتظهر أول استخدام.',[
 ('Page illustration (animated robot).','رسمة الصفحة (روبوت متحرك).'),('Title and short description of the page.','عنوان ووصف قصير للصفحة.'),('Page dots show where you are.','النقط بتوضح أنت فين.'),('Skip: jumps straight to sign in.','تخطي: بيروح مباشرة لتسجيل الدخول.'),('Next / Get started: moves to the next page, or finishes on the last one.','التالي / ابدأ: بيروح للصفحة اللي بعدها أو بينهي في الأخيرة.')])
page('login','start','Log in','تسجيل الدخول','Enter the app with your account.','ادخل التطبيق بحسابك.',[
 ('Email field.','خانة الإيميل.'),('Password field with a show/hide eye icon.','خانة كلمة السر مع أيقونة العين للإظهار/الإخفاء.'),('Forgot password: opens a small window where you type your email to receive a reset message.','نسيت كلمة السر: بتفتح نافذة صغيرة تكتب فيها إيميلك عشان توصلك رسالة إعادة التعيين.'),('Log in button.','زرار تسجيل الدخول.'),('Continue with Google button.','زرار المتابعة بجوجل.'),('Create account link: opens Sign up.','رابط إنشاء حساب: بيفتح التسجيل.'),('The app version text at the bottom.','نص رقم الإصدار في الأسفل.')],
 [sec('If something goes wrong','لو حصلت مشكلة',le=['An error message appears under the form if the email or password is wrong.','Check your internet connection and try again.'],la=['بتظهر رسالة خطأ تحت النموذج لو الإيميل أو كلمة السر غلط.','اتأكد من الإنترنت وجرّب تاني.'])])
page('signup','start','Sign up','إنشاء حساب','Create a new account.','أنشئ حساب جديد.',[
 ('Full name field.','خانة الاسم الكامل.'),('Email field.','خانة الإيميل.'),('Password and confirm-password fields.','خانتا كلمة السر وتأكيدها.'),('Create account button.','زرار إنشاء الحساب.'),('Link back to Log in.','رابط الرجوع لتسجيل الدخول.')])

# tabs
page('tab-home','tabs','Home','الرئيسية','Your starting point: journey, status card and shortcuts.','نقطة البداية: الرحلة وكارت الحالة والاختصارات.',[
 ('Your avatar and greeting; tap the avatar to open Profile.','صورتك والتحية؛ اضغط على الصورة لفتح حسابي.'),('Language button (globe).','زرار اللغة (الكورة الأرضية).'),('Theme button (moon/sun).','زرار المظهر (قمر/شمس).'),('Notifications bell: opens the Notifications page.','جرس الإشعارات: بيفتح صفحة الإشعارات.'),('Journey picker: early detection, under evaluation, diagnosed.','اختيار الرحلة: فحص مبكر، تحت التقييم، مشخّص.'),('Hero card with the breathing-lungs illustration; its colour follows your journey.','الكارت الرئيسي برسمة الرئة المتنفسة؛ لونه بيتبع رحلتك.'),('Vision Lab card.','كارت معمل الرؤية.'),('Quick actions: Risk check, Symptoms, Records, Doctor questions, Education.','اختصارات سريعة: تقييم المخاطر، الأعراض، السجلات، أسئلة الدكتور، التثقيف.'),('Daily tip card.','كارت نصيحة اليوم.'),('Article library: tap an article to read it.','مكتبة المقالات: اضغط على مقال لقراءته.'),('Floating robot button: previews a summary for the assistant (see Assistant).','زرار الروبوت العائم: بيعرض ملخص للمساعد (شوف المساعد).'),('Bottom bar: Home, My Health, Assistant, Care, Profile.','الشريط السفلي: الرئيسية، صحتي، المساعد، الرعاية، حسابي.')],
 [sec('Choosing your journey','اختيار رحلتك',pe='Your journey changes the hero card colour, what My Health emphasises and the app icon on your launcher. It is saved and restored next time.',pa='رحلتك بتغيّر لون الكارت الرئيسي وبتأثر على صحتي وعلى أيقونة التطبيق في الشاشة. بتتحفظ وبترجع تاني مرة.')])
page('tab-myhealth','tabs','My Health','صحتي','One place that gathers what you saved in the app.','مكان واحد بيجمع اللي حفظته في التطبيق.',[
 ('My risk factors card: add, edit or delete the risk factors that apply to you (for example smoking or family history).','كارت عوامل الخطر عندي: ضيف أو عدّل أو امسح عوامل الخطر اللي بتنطبق عليك (زي التدخين أو التاريخ العائلي).'),('Risk overview card: your last risk result and the risk factors you chose.','كارت نظرة على المخاطر: آخر نتيجة والعوامل اللي اخترتها.'),('Symptoms card: recent symptoms.','كارت الأعراض: آخر الأعراض.'),('Records card: recent medical records.','كارت السجلات: آخر السجلات الطبية.'),('Questions card: your doctor questions.','كارت الأسئلة: أسئلتك للدكتور.'),('Care card and a timeline built from your saved diagnosis, records, symptoms and completed follow-ups.','كارت الرعاية وخط زمني مبني من التشخيص والسجلات والأعراض والمتابعات المكتملة اللي حفظتها.'),('Quick add and edit card: add a question, a record or a symptom, or edit and delete the latest ones, without leaving My Health.','كارت الإضافة والتعديل السريع: ضيف سؤال أو سجل أو عرض، أو عدّل وامسح آخر العناصر من غير ما تسيب صحتي.'),('Tap a card to open the related screen and add or edit items.','اضغط على أي كارت لفتح الشاشة وإضافة أو تعديل عناصر.')],
 [sec('Empty state','لو مفيش بيانات',pe='If you have not saved anything yet, each card shows a hint on how to add the first item.',pa='لو لسه محفظتش حاجة، كل كارت بيعرض تلميح لإضافة أول عنصر.')])
page('tab-assistant','tabs','Assistant','المساعد','Ask lung-health questions and get educational answers.','اسأل أسئلة عن صحة الرئة وخد إجابات تعليمية.',[
 ('Welcome message with suggested questions.','رسالة ترحيب مع أسئلة مقترحة.'),('Message box: type your question.','خانة الرسالة: اكتب سؤالك.'),('Send button: nothing is sent until you press it.','زرار الإرسال: مفيش حاجة بتتبعت إلا لما تضغطه.'),('History button: opens earlier conversations.','زرار السجل: بيفتح المحادثات السابقة.'),('Shared-text preview: text coming from a "Share with assistant" button appears in the box for you to edit.','معاينة النص المشارك: النص اللي جاي من زرار "شارك مع المساعد" بيظهر في الخانة عشان تعدله.'),('Medical disclaimer under the answers.','تنبيه طبي تحت الإجابات.')],
 [sec('Share with assistant','المشاركة مع المساعد',pe='The round robot button on many screens puts a summary of that screen in the message box. You read it, edit or delete it, and send only if you want.',pa='زرار الروبوت الدايري في شاشات كتير بيحط ملخص الشاشة في خانة الرسالة. بتقراه وتعدله أو تمسحه، وتبعته لو حبيت.'),
  {'note':{'en':note_med[0],'ar':note_med[1]}}])
page('tab-care','tabs','My Care Journey','رحلتي العلاجية','Everything about your treatment path.','كل حاجة عن مسار علاجك.',[
 ('Overview: current status and what is next.','نظرة عامة: الحالة الحالية واللي جاي.'),('Diagnosis section.','قسم التشخيص.'),('Appointments list.','قائمة المواعيد.'),('Medications list with reminder times.','قائمة الأدوية بمواعيد التنبيه.'),('Side effects list.','قائمة الأعراض الجانبية.'),('Follow-ups list.','قائمة المتابعات.'),('Add (+) button in each section.','زرار الإضافة (+) في كل قسم.'),('Tap any item to edit or delete it.','اضغط على أي عنصر لتعديله أو حذفه.')],
 [sec('Adding an item','إضافة عنصر',se=['Tap + in the section.','Fill the form (date, time, notes; for medicines the reminder times).','Save. Reminders are set on your phone.'],sa=['اضغط + في القسم.','املأ النموذج (التاريخ والوقت والملاحظات؛ وفي الأدوية مواعيد التنبيه).','احفظ. التنبيهات بتتظبط على موبايلك.']),
  sec('Side effects severity','شدة الأعراض الجانبية',pe='Choose mild, moderate or severe for each side effect so you can tell your doctor.',pa='اختار خفيف أو متوسط أو شديد لكل عرض جانبي عشان تقول لدكتورك.')])
page('tab-profile','tabs','Profile','حسابي','Your account, settings and sign out.','حسابك وإعداداتك وتسجيل الخروج.',[
 ('Your photo, name and email.','صورتك واسمك وإيميلك.'),('Edit profile: change your display name.','تعديل الحساب: غيّر اسم العرض.'),('Journey chips: change your journey.','اختيارات الرحلة: غيّر رحلتك.'),('Language and theme switches.','مفاتيح اللغة والمظهر.'),('Medical records shortcut.','اختصار السجلات الطبية.'),('Privacy Policy: what data the app uses.','سياسة الخصوصية: البيانات اللي التطبيق بيستخدمها.'),('How to use the app: step-by-step guide with a button to this documentation.','إزاي تستخدم التطبيق: دليل خطوة بخطوة مع زرار لهذا التوثيق.'),('Sign out button.','زرار تسجيل الخروج.'),('Version text.','نص الإصدار.')])

# tools
page('vision-lab','tools','Vision Lab','معمل الرؤية','Pick a chest X-ray image and receive an AI analysis result.','اختار صورة أشعة صدر واستلم نتيجة تحليل بالذكاء الاصطناعي.',[
 ('Choose image button: pick an X-ray from your gallery.','زرار اختيار صورة: اختار الأشعة من المعرض.'),('Image preview.','معاينة الصورة.'),('Analyse button.','زرار التحليل.'),('Result panel: the finding and a confidence level.','لوحة النتيجة: النتيجة ودرجة الثقة.'),('Disclaimer.','التنبيه الطبي.')],
 [sec('Good to know','مهم تعرف',le=['The image you choose is sent for analysis only when you press Analyse.','The result is a help for discussion with your doctor, not a diagnosis.','Needs internet.'],la=['الصورة اللي تختارها بتتبعت للتحليل لما تضغط تحليل بس.','النتيجة مساعدة للنقاش مع دكتورك مش تشخيص.','محتاج إنترنت.'])])
page('risk','tools','Risk Assessment','تقييم المخاطر','Four short steps, then an educational result.','4 خطوات قصيرة وبعدها نتيجة تعليمية.',[
 ('Progress bar: step 1 of 4.','شريط التقدم: خطوة 1 من 4.'),('Question cards with choices.','كروت الأسئلة بالاختيارات.'),('Risk factors list: tick the ones that apply to you.','قائمة عوامل الخطر: علّم على اللي بتنطبق عليك.'),('Back and Next buttons.','زراري السابق والتالي.'),('Result page: level and advice.','صفحة النتيجة: المستوى والنصيحة.'),('Save result: keeps it in My Health.','حفظ النتيجة: بتتحفظ في صحتي.')])
page('education','tools','Education Hub','مركز التثقيف','Short articles about lung health, screening and treatment.','مقالات قصيرة عن صحة الرئة والفحص والعلاج.',[
 ('Category filters.','فلاتر التصنيف.'),('Article cards.','كروت المقالات.'),('Reader: scroll to read.','القارئ: اسحب للقراءة.'),('Back button.','زرار الرجوع.')])
page('symptoms','tools','Symptom Tracker','متتبع الأعراض','Log how you feel and spot warning signs.','سجّل حالتك واكتشف علامات الخطر.',[
 ('Add (+) button.','زرار الإضافة (+).'),('Add form: symptom, severity, frequency, date and notes.','نموذج الإضافة: العرض والشدة والتكرار والتاريخ والملاحظات.'),('Symptoms list, newest first. Tap to edit.','قائمة الأعراض الأحدث أولاً. اضغط للتعديل.'),('Red-flag alert: appears for serious symptoms (e.g. coughing blood).','تنبيه الخطر: بيظهر مع الأعراض الخطيرة (زي الكحة بدم).'),('Emergency button: opens a picker of numbers (default 123) and then the phone dialer. You can save your own contacts.','زرار الطوارئ: بيفتح اختيار أرقام (الافتراضي 123) وبعدين تطبيق الاتصال. تقدر تحفظ جهات اتصالك.'),('Export / share: a text summary to share.','تصدير / مشاركة: ملخص نصي للمشاركة.')],
 [{'note':{'en':'The app never dials by itself. It opens the dialer and you press call.','ar':'التطبيق عمره ما بيتصل لوحده. بيفتح تطبيق الاتصال وأنت بتضغط اتصال.'}}])
page('records','tools','Medical Records','السجلات الطبية','Keep tests, scans and visit notes in one list.','احتفظ بالتحاليل والأشعة وملاحظات الزيارات في قائمة واحدة.',[
 ('Filter chips by record type.','فلاتر حسب نوع السجل.'),('Record cards: title, date and status.','كروت السجلات: العنوان والتاريخ والحالة.'),('Add (+) button and form.','زرار الإضافة (+) والنموذج.'),('Tap a card to edit or delete.','اضغط على الكارت للتعديل أو الحذف.')])
page('questions','tools','Doctor Questions','أسئلة الدكتور','Write questions before your visit and tick them off.','اكتب أسئلتك قبل الزيارة وعلّم عليها.',[
 ('Tabs: Active and History.','تابات: النشطة والسجل.'),('Question cards with a tick box.','كروت الأسئلة مع مربع تعليم.'),('Add question box.','خانة إضافة سؤال.'),('Delete icon: removes the question; an Undo button appears.','أيقونة الحذف: بتمسح السؤال ويظهر زرار تراجع.'),('History keeps asked questions with the date.','السجل بيحتفظ بالأسئلة اللي اتسألت مع التاريخ.')])
page('notifications','tools','Notifications','الإشعارات','Everything coming up: reminders and appointments.','كل اللي جاي: التنبيهات والمواعيد.',[
 ('Today and upcoming sections.','قسمي النهاردة والقادم.'),('Each item shows the type, time and name.','كل عنصر بيعرض النوع والوقت والاسم.'),('Back button.','زرار الرجوع.')])
page('info-screens','tools','Privacy Policy and How to Use','سياسة الخصوصية وإزاي تستخدم','Two in-app pages, both opened from Profile.','صفحتين جوه التطبيق بيتفتحوا من حسابي.',[
 ('Privacy Policy: what data the app uses, what leaves the phone and your choices.','سياسة الخصوصية: البيانات اللي بيستخدمها التطبيق واللي بيخرج من الموبايل واختياراتك.'),('How to use: ten steps; each has an Open button to jump to the screen.','إزاي تستخدم: 10 خطوات؛ كل خطوة فيها زرار افتح للانتقال للشاشة.'),('"More details about the app" button: opens this documentation website.','زرار "تفاصيل أكتر عن التطبيق": بيفتح موقع التوثيق ده.')])
page('widgets','more','Home-screen widgets','ويدجت الشاشة الرئيسية','Six widgets in dark neon style, in Arabic and English.','6 ويدجت بالستايل الداكن النيون، بالعربي والإنجليزي.',None,[
 sec('Add a widget','إضافة ويدجت',se=['Long-press an empty spot on your home screen.','Choose Widgets and find STELLARIS.','Drag the widget you want.'],sa=['اضغط مطولاً على مكان فاضي في الشاشة الرئيسية.','اختار Widgets وابحث عن STELLARIS.','اسحب الويدجت اللي عايزه.']),
 sec('The six widgets','الويدجت الستة',le=['Next medicine or appointment (4x2) with a "taken" button.','Journey status (2x2): colour follows your status.','Quick symptom log (4x1).','Doctor questions count (2x2).','Daily tip (4x2).','Emergency shortcut (2x2 or 4x1): opens the dialer picker.'],la=['الدوا أو الموعد القادم (4x2) مع زرار "تم".','حالة الرحلة (2x2): اللون بيتبع حالتك.','تسجيل عرض سريع (4x1).','عدد أسئلة الدكتور (2x2).','نصيحة اليوم (4x2).','اختصار الطوارئ (2x2 أو 4x1): بيفتح اختيار الاتصال.'])])
page('icons','more','Launcher icon','أيقونة التطبيق','The app icon changes colour with your journey.','أيقونة التطبيق بتتغير لونها مع رحلتك.',None,[
 sec('Four icons','4 أيقونات',le=['Default','Early detection','Under evaluation','Diagnosed'],la=['الافتراضية','فحص مبكر','تحت التقييم','مشخّص'],ne='Some phones take a few seconds to refresh the icon, and some launchers do not support changing it.',na='بعض الموبايلات بتاخد ثواني لتحديث الأيقونة، وبعض اللانشرات مش بتدعم التغيير.')])
page('faq','more','FAQ','أسئلة شائعة','Quick answers.','إجابات سريعة.',None,[
 sec('Is it a diagnosis?','هل ده تشخيص؟',pe='No. Everything is educational. Talk to your doctor.',pa='لا. كل حاجة تعليمية. اتكلم مع دكتورك.'),
 sec('Does the app send my notes anywhere?','هل التطبيق بيبعت ملاحظاتي لأي مكان؟',pe='Your notes stay on your phone. Only what you choose to send (an assistant question, a Vision Lab image) is sent. See the Privacy Policy screen.',pa='ملاحظاتك بتفضل على موبايلك. اللي بيتبعت بس هو اللي بتختار تبعته (سؤال للمساعد أو صورة لمعمل الرؤية). شوف شاشة سياسة الخصوصية.'),
 sec('How do I delete my saved data?','إزاي أمسح بياناتي المحفوظة؟',pe='Delete items inside the app, or clear the app data in Android settings.',pa='امسح العناصر من جوه التطبيق أو امسح بيانات التطبيق من إعدادات أندرويد.'),
 sec('Reminders do not ring','التنبيهات مش بترن',pe='Allow notifications for STELLARIS in Android settings and check battery saving is not blocking it.',pa='اسمح بالإشعارات لستيلاريس من إعدادات أندرويد واتأكد إن توفير البطارية مش مانعه.')])
ui={'placeholder':{'en':'Real screenshot goes here','ar':'مكان لقطة الشاشة الحقيقية'},'search':{'en':'Search the docs','ar':'ابحث في الدليل'},'onpage':{'en':'On this page','ar':'في الصفحة'},'none':{'en':'No results','ar':'لا توجد نتائج'}}
open('assets/content.js','w').write('window.DOCS='+json.dumps({'ui':ui,'groups':G,'pages':P},ensure_ascii=False)+';')
print(len(P))
