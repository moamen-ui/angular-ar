# Arabic Angular docs: rules and terms

Simple, clear Modern Standard Arabic for developers: sentence by sentence, but not word for word. Nothing left out, nothing added. Speak to the reader as «استخدم»، «أنشئ»، «يمكنك». The rule for terms is the same on all our Arabic docs sites (first [ngrx-ar](https://github.com/moamen-ui/ngrx-ar/blob/main/TERMS.md)); the lists below are those of Angular.

## The three kinds of words

**1. Technical terms stay in English**, with the Arabic article and no Arabic translation or brackets: «الـ component»، «كل service»، «من الـ signals»، «للـ template».

- Angular: component, directive, attribute directive, structural directive, template, signal, computed signal, linked signal, effect, resource, service, dependency injection, injector, provider, injectable, injection token, injection context, pipe, module, decorator, metadata, selector, input, output, model input, query, content projection, slot, standalone, lifecycle hook, hook, change detection, zoneless, schematic, builder, workspace, bootstrap
- Templates: binding (property binding, event binding, two-way binding, host binding), interpolation, template reference variable, control flow, deferrable view, placeholder, trigger, host element, view, view encapsulation
- Router: router, route, routing, router outlet, outlet, guard, resolver, redirect, lazy loading, preloading, matrix parameters, query parameters, route parameters
- Forms: reactive forms, template-driven forms, signal forms, form control, control, form group, form array, form model, validator
- Rendering: server-side rendering, client-side rendering, prerendering, hydration, incremental hydration, event replay, hybrid rendering, SSR, SSG, CSR, streaming, stream
- HTTP and tests: interceptor, HTTP client, unit test runner, test bed, harness, fixture, mock, spy, stub
- General: observable, operator, promise, callback, side effect, plugin, package, bundle, bundler, cache, generic, boilerplate, memoized, root, debounce, eager, lazy, strict mode, tree shaking, subscribe, subscription, unsubscribe, immutable, immutability, serializable, serialization, migration, dependency, dependencies, factory, API, backend, IDE, CLI, DOM, token, wrapper, linter
- Widgets (Angular Aria, CDK): accordion, autocomplete, combobox, listbox, menu, menubar, multiselect, select, tabs, toolbar, grid, tree, dialog, popup, overlay, viewport, when the English names the widget; also as a title: «الـ combobox». A list or a table of data is «قائمة»، «جدول», a DOM tree «شجرة (tree)»

Plurals stay in English too: «الـ components»، «الـ signals»، «عدة directives». Verbs around them are Arabic: «يربط» (bind)، «يحقن» (inject)، «يعرض» (render)، «ينتقل» (navigate)، «يوفّر» (provide).

`input` and `output` are the terms of a component; a field of a form on the page is «حقل إدخال»، the data a user types «المدخلات». `effect`: the term of signals; "affects", "has the effect of" are ordinary Arabic («يؤثر»، «أثر»). `resource`: the term `resource()`; a resource on a server or a page of links is «مورد»، «موارد». `template` of a project ("starter template") is «قالب». `view`: the term; "view an example" is «اطّلع على». `trigger` and `placeholder`: the terms of `@defer`; the verb "trigger" is «يُطلق» or «يشغّل».

`subscribe`: «يعمل الـ component subscribe في الـ observable»، «يلغي الـ subscription». `immutable`: «كائن immutable»; `migration`: «الـ migration» (the verb "migrate" is «ينتقل إلى»); `dependency`: «الـ dependency»، «الـ dependencies». `hydration`: «أثناء الـ hydration»، «يعمل Angular hydrate للـ component».

The Arabic equivalents of these words stand only on the page «المصطلحات» (`reference/glossary`).

**2. General programming words are Arabic, with the English in brackets at the first use in each section** (a section is the text under one heading); after that Arabic alone in the same section. Every heading starts a new section, also `###` and `####`. Directly before a name in code («الدالة `inject`») the brackets may be left out; they then go on the next use without a name. No brackets in headings, table cells that repeat a word, or a word the page explains in the same sentence.

| English | Arabic |
|---|---|
| state; initial / local / shared state | الحالة (state)؛ الحالة الابتدائية / المحلية / المشتركة |
| function; pure function | دالة، دوال (function)؛ دالة نقية (pure function) |
| class; interface; type | صنف، أصناف (class)، also «صنف CSS (CSS class)»؛ واجهة، واجهات (interface)؛ نوع، أنواع (type) |
| method | دالة الصنف، دوال الصنف (method): only for a method of a class or object, and only where the sentence needs the word. It is heavy, so avoid it: name the method in code («استدعِ `ngOnInit`»، «يُرجع `get`…») or rephrase |
| argument; parameter | وسيط، وسائط (argument)؛ معامل، معاملات (parameter) |
| object; property; attribute; array; collection | كائن (object)؛ خاصية، خصائص (property)؛ سمة، سمات (attribute)؛ مصفوفة (array)؛ مجموعة (collection) |
| variable; constant; string; boolean; value | متغير (variable)؛ ثابت (constant)؛ سلسلة نصية (string)؛ قيمة منطقية (boolean)؛ قيمة |
| event; event handler; event listener | حدث، أحداث (event)؛ معالج الحدث (event handler)؛ مستمع الحدث (event listener) |
| element; node; tree; parent, child | عنصر (element)؛ عقدة (node)؛ شجرة (tree)؛ أب (parent)، ابن (child): «الـ component الأب (parent)»، «الـ route الابن (child)» |
| mutate, mutation | يعدّل القيمة نفسها (mutate)، تعديل القيمة نفسها (mutation) |
| lifecycle; runtime; build time; compile time | دورة الحياة (lifecycle)؛ وقت التشغيل (runtime)؛ وقت البناء (build time)؛ وقت التصريف (compile time) |
| request; response; server; client | طلب (request)؛ استجابة (response)؛ الخادم (server)؛ العميل (client) |
| asynchronous; synchronous; concurrent | غير متزامن (asynchronous)؛ متزامن (synchronous)؛ في الوقت نفسه (concurrent) |
| breaking change; deprecated; experimental; developer preview; stable | تغيير كاسر (breaking change)؛ مهمل (deprecated)؛ تجريبي (experimental)؛ معاينة للمطورين (developer preview)؛ مستقر (stable) |
| reactive, reactivity; declarative; imperative | تفاعلي (reactive)، التفاعلية (reactivity)؛ تصريحي (declarative)؛ أمري (imperative) |
| nested; inline; dynamic; static | متداخل (nested)؛ مضمّن (inline)؛ ديناميكي؛ ثابت (static) |
| framework; compiler; syntax; expression; statement | إطار العمل (framework)؛ المصرّف (compiler)؛ الصياغة (syntax)؛ تعبير (expression)؛ عبارة (statement) |
| type inference; type safety, type-safe; strongly typed | استنتاج الأنواع (type inference)؛ أمان الأنواع (type safety)، آمن الأنواع (type-safe)؛ محدد الأنواع (strongly typed) |
| validation; error handling; race condition | التحقق (validation)؛ معالجة الأخطاء؛ حالة تسابق (race condition) |
| unit test; integration test; end-to-end test | اختبار الوحدة (unit test)؛ اختبار التكامل (integration test)؛ اختبار شامل (end-to-end test) |
| internationalization; localization; accessibility | التدويل (internationalization)؛ التوطين (localization)؛ إمكانية الوصول (accessibility) |
| command; option; flag | أمر؛ خيار؛ خيار سطر الأوامر (flag), or خيار for a flag that is not on the command line |

**3. Ordinary words are Arabic without brackets:** state management إدارة الحالة، user interface واجهة المستخدم، application تطبيق، project مشروع، library مكتبة، example مثال، file ملف، folder مجلد، code الشيفرة، page صفحة، link رابط، button زر، form نموذج، browser متصفح، logic منطق، test اختبار، error خطأ، default الافتراضي، configuration الإعدادات، configure يضبط، performance الأداء، feature ميزة، instance نسخة، return يُرجع، throw يرمي، declare يصرّح عن، override يتجاوز، custom مخصص، production / development بيئة الإنتاج / التطوير، debugging تصحيح الأخطاء، documentation التوثيق، navigation التنقل، security الأمان، deployment النشر، environment البيئة. When the page has another right word for one of these, it stays.

A word in none of the lists: if developers normally say it in English, leave it in English; a rare word keeps the Arabic the page has, with its English in brackets at the first use in a section.

Package and product names stay English without «الـ»: Angular, Angular CLI, Angular Material, CDK, Signal Forms (as the name of the package), TypeScript, RxJS, Vite, Vitest, Karma, Node.js. Angular and Angular CLI are masculine: «يوفّر Angular…».

## One wording on all pages

| English | Always |
|---|---|
| the DOM | «الـ DOM»؛ after a noun without the article: «عقدة DOM»، «عنصر DOM» |
| two components, both components | «اثنان من الـ components»، «كلا الـ components» (no Arabic dual on an English word) |
| initial state; initial value | الحالة الابتدائية؛ القيمة الأولية |
| console; feature flag; waterfall; call stack; stack trace | وحدة التحكم (console)؛ English؛ English؛ «الـ call stack»؛ «الـ stack trace» |
| declare; define; trigger (verb); render (verb) | يصرّح عن؛ يعرّف؛ يُطلق; «يعرض»: «يعرض Angular الـ component»; the rendering strategies stay English |
| option; command | خيار؛ أمر, without brackets |
| arrow function; click handler | دالة سهمية (arrow function)؛ معالج النقر (click handler) |
| template expression; template statement | «تعبير (expression) في الـ template»؛ «عبارة (statement) في الـ template» |
| reactive context; reactive graph | «سياق تفاعلي (reactive context)»؛ «الرسم البياني التفاعلي (reactive graph)» |
| parent / child component, route, injector | «الـ component الأب (parent)»، «الـ routes الأبناء (child)»، «الـ injector الأب (parent)» |
| class decorator, field decorator | «الـ decorator الخاص بالصنف (class)» |
| provide in root | «توفير الـ service في الـ root» |
| schema; reducer; middleware; signal form; field state | English: «الـ schema»، «الـ reducer»؛ حالة الحقل (field state) |
| Signal Forms (the package) | masculine, without «الـ»: «يوفّر Signal Forms…» |
| lazy, eager | «بأسلوب lazy»: «يُحمَّل بأسلوب lazy» |
| dispatch an event; emit | «يعمل dispatch للحدث (event)»؛ يُصدر |
| UI component; client application | «الـ component في واجهة المستخدم»؛ تطبيق العميل (client) |
| syntax | الصياغة (syntax), not الصيغة |
| prerendered page | «الصفحة التي ينتجها الـ prerendering» |
| service worker; constructor; getter, setter; headless; SDK | English: «الـ service worker»، «الـ constructor» |
| trigger of a menu or combobox | «الـ trigger»؛ the verb: يُطلق، يشغّل |
| LLM / model provider | «الـ model provider» |
| view tree; signal graph; producer, consumer | «شجرة الـ view»؛ «الرسم البياني للـ signals»؛ المنتِج (producer)، المستهلك (consumer) |
| singleton; standalone word "item" | نسخة وحيدة (singleton)؛ عنصر، without «(element)» |
| view transition; animation | «الـ view transition»؛ الرسوم المتحركة |
| cached, caching | «محفوظ في الـ cache»؛ «الـ caching» |
| lazy-loaded route | «الـ route الذي يُحمَّل بأسلوب lazy» |
| standalone component | «الـ standalone component»، «component من نوع standalone» |
| build, serve (CLI) | يبني؛ يشغّل |

## Writing

- Western digits. Arabic punctuation (، ؛ ؟). Prose quotes «…». Tanween before the alif: «تلقائيًا».
- «الـ» and the English word have a space between them: «الـ component»، «بالـ signal»، «للـ service»، «والـ inputs». Without an article: «لـ Angular»، «بـ directive».
- English terms are masculine (الـ component يعرض، الـ service يوفّر); their plurals take the feminine singular (الـ components تعرض، هذه الـ signals). «دالة»، «حالة» and other Arabic words keep their own gender.
- "your component": usually «الـ component»؛ «الـ component الخاص بك» only where the sentence needs the owner. No Arabic ending on an English word.
- The English in brackets is the plain singular word, also after an Arabic plural: «الدوال (function)».
- `API`: «الـ API»، «الـ APIs», never واجهة: "API reference" «مرجع الـ API». «واجهة المستخدم» is the user interface only.
- A sentence or heading should not begin with inline code or an English word when an Arabic word can come first: «يوفّر Angular…»، «الدالة `inject`…».
- No direction marks, no «تم + مصدر» chains (write the verb), no English comma after an Arabic word.

## Marks

- Exactly as in English: code blocks, inline `code`, `<docs-code>`, link targets, heading ids `{#…}`, HTML and component tags with their attributes, HTML comments, front matter keys, table shape, number of list items and paragraphs, and the words NOTE: TIP: IMPORTANT: HELPFUL: CRITICAL: SUMMARY: TLDR: QUESTION: TODO: at the start of a paragraph. Code comments stay English.
- Translated: link texts, headings, table texts, and the visible attributes `title`, `header`, `alt`, `description`, `label`, `link="Learn more"`, `headerTitle` (not when the value is an address or a file name). Titles in a code fence line, `{header: "…"}`, stay as they are.
