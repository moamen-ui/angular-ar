# Arabic Angular docs: rules and terms
Simple, clear Modern Standard Arabic for developers, sentence by sentence but not word for word. Address the reader as «يمكنك / استخدم» (masculine singular imperative is the norm in Arabic docs). Western digits. Arabic punctuation (، ؛ ؟). No invisible direction marks. No additions, no summaries, nothing left out.

**Keep exactly as in English:** everything in code fences (comments too), inline `code`, <docs-code> content, URLs and link targets, file names, HTML/component tags and their attributes except the visible texts title="", header="", alt="", description="", label="", HTML comments, front matter keys, custom ids {#...}, and the words NOTE: TIP: IMPORTANT: HELPFUL: CRITICAL: SUMMARY: TLDR: QUESTION: TODO: at the start of a paragraph (the site turns them into boxes). Keep the same headings, lists, tables, blank lines and order. API names, product names (Angular, TypeScript, RxJS, Vite, Vitest, Node.js, CLI) stay Latin. Do not add {#id} to headings: a script does it at the end.
A term's first use in a page has the English in parentheses: الإشارة (signal). Later uses in Arabic only.

| English | Arabic |
|---|---|
| component | مكوّن، مكوّنات |
| directive (attribute, structural) | موجّه، موجّهات (موجّه سمة، موجّه بنيوي) |
| template | قالب، قوالب |
| signal, computed signal, linked signal | إشارة، إشارة محسوبة، إشارة مرتبطة |
| effect | تأثير |
| reactive, reactivity | تفاعلي، التفاعلية |
| service | خدمة |
| dependency injection, inject, injector, provider | حقن التبعيات، يحقن، حاقن، مزوّد |
| dependency | تبعية، تبعيات |
| pipe | أنبوب، أنابيب |
| binding (property, event, two-way) | ربط (ربط الخصائص، ربط الأحداث، الربط ثنائي الاتجاه) |
| interpolation | الاستيفاء النصي |
| input / output | مُدخل، مُدخلات / مُخرج، مُخرجات |
| property / attribute | خاصية / سمة |
| event, listener, handler | حدث، مستمع، معالج |
| decorator, metadata | مزخرِف، بيانات وصفية |
| selector | محدِّد |
| content projection, slot | إسقاط المحتوى، فتحة |
| lifecycle, hook | دورة الحياة، خطّاف |
| change detection | كشف التغييرات |
| router, route, routing, outlet | الموجِّه (Router)، مسار، التوجيه، منفذ |
| guard, resolver | حارس، محلِّل |
| lazy loading, deferrable views, @defer | التحميل الكسول، العروض المؤجلة |
| server-side rendering, hydration, prerendering | العرض من جهة الخادم (SSR)، الترطيب (hydration)، العرض المسبق |
| render, rendering | عرض (يعرض) |
| form, control, validation, validator | نموذج، عنصر تحكم، التحقق، مدقِّق |
| reactive / template-driven / signal forms | النماذج التفاعلية / المعتمدة على القالب / نماذج الإشارات |
| HTTP client, request, interceptor | عميل HTTP، طلب، معترِض |
| test, unit test, mock, harness | اختبار، اختبار وحدة، محاكاة، أداة تسخير الاختبار (harness) |
| build, builder, bundle | بناء، أداة بناء، حزمة |
| workspace, project, library, schematic | مساحة العمل، مشروع، مكتبة، مخطط توليد (schematic) |
| standalone | مستقل |
| tree shaking | إزالة الشيفرة غير المستخدمة (tree shaking) |
| observable, subscribe | كائن قابل للمراقبة (observable)، يشترك |
| async, asynchronous | غير متزامن |
| state | الحالة |
| host element | العنصر المضيف |
| view, view encapsulation | عرض (view)، تغليف العرض |
| accessibility | إمكانية الوصول |
| internationalization, localization | التدويل، التوطين |
| deprecated | مهمل |
| migration | ترحيل |
| runtime / compile time | وقت التشغيل / وقت الترجمة البرمجية (compile) |
| type, type-safe | نوع، آمن الأنواع |
| framework, application, web | إطار العمل، تطبيق، الويب |
| developer preview, experimental, stable | معاينة للمطورين، تجريبي، مستقر |
| default | الافتراضي |
| override | تجاوز (يتجاوز) |
| instance | نسخة (instance) |
| class (TS / CSS) | صنف / صنف CSS |
| boilerplate | شيفرة متكررة |
| code | الشيفرة |
| performance | الأداء |
| callback | دالة رد نداء (callback) |

## Decided after the first review (use these everywhere)
| English | Arabic |
|---|---|
| Angular, Angular CLI (gender) | masculine: يوفّر Angular، ينشئ Angular CLI |
| tanween | ًا before the alif: تلقائيًا (not تلقائياً) |
| debug, debugging (an error) | تصحيح الأخطاء (تصحيح الخطأ) |
| API; API reference | واجهة برمجية، واجهات برمجية؛ مرجع الواجهة البرمجية |
| configuration; configure | إعداد، إعدادات؛ يضبط |
| function; method | دالة، دوال؛ دالة (where both meet in a sentence: method = دالة الصنف) |
| compiler; compile; compile time | المصرِّف؛ يصرّف، التصريف؛ وقت التصريف |
| provider, plural | مزوّد، مزوّدات |
| directory, folder | مجلد |
| child route; URL segment; fragment | مسار فرعي؛ مقطع؛ جزء (fragment) |
| argument; parameter | وسيط، وسائط؛ معامل، معاملات |
| RxJS operator | عامل، عوامل |
| throw an error | يرمي خطأً |
| return | يُرجع |
| a promise resolves | يُنجَز الوعد (promise) |
| resolver's resolved data | البيانات التي يجلبها المحلِّل |
| destroy | تدمير، يُدمَّر |
| script | سكربت، سكربتات |
| syntax | صياغة |
| alias | اسم بديل |
| static (data, content, site) | ثابت |
| declare, declaration | يصرّح عن، تصريح |
| flag (CLI) | راية، رايات |
| schema | مخطط البيانات (schema) |
| breaking change | تغيير كاسر |
| tab, tabs (UI) | علامة تبويب، علامات تبويب |
| selection, select (UI) | تحديد، يحدد |
| bindings | عمليات الربط (not روابط) |
| host binding | ربط العنصر المضيف |
| form model; data model | نموذج البيانات |
| model signal, `model()` | إشارة `model` |
| validator function | دالة تحقق |
| fixture | تجهيزة الاختبار (fixture) |
| nullable | يقبل القيمة null |
| opacity | العتامة |
| streaming | البثّ |
| enable; disable | تفعيل؛ تعطيل |
| bootstrap | إقلاع التطبيق (bootstrap) |
| What's next | الخطوات التالية |

Visible texts of cards also become Arabic: `link="Learn more"` and `headerTitle="..."` (not when the value is a URL or path). Titles in a code fence line, {header: "..."}, stay as they are.
