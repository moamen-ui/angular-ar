# الأمان

يصف هذا الموضوع وسائل الحماية المدمجة في Angular ضد ثغرات تطبيقات الويب وهجماتها الشائعة، مثل هجمات البرمجة النصية العابرة للمواقع.
ولا يتناول الأمان على مستوى التطبيق، مثل المصادقة والتفويض.

لمزيد من المعلومات عن الهجمات ووسائل الحد منها الموصوفة أدناه، راجع [دليل مشروع أمان تطبيقات الويب المفتوح (OWASP)](https://www.owasp.org/index.php/Category:OWASP_Guide_Project).

<a id="report-issues"></a>

<docs-callout title="الإبلاغ عن الثغرات">

للإبلاغ عن ثغرة أمنية في Angular، استخدم خاصية الإبلاغ الخاص عن الثغرات في GitHub (GitHub Private Vulnerability Reporting) على المستودع المعني، حتى يمكن تنسيق الإصلاحات والنشرات الأمنية قبل الإفصاح العلني. لا تفتح بلاغات (issues) أو طلبات دمج عامة بشأن الثغرات الأمنية.

- إطار العمل (framework) Angular (`angular/angular`): [أبلغ عن ثغرة](https://github.com/angular/angular/security/advisories/new) ([سياسة الأمان](https://github.com/angular/angular/blob/main/SECURITY.md))
- Angular CLI و`@angular/ssr` (`angular/angular-cli`): [أبلغ عن ثغرة](https://github.com/angular/angular-cli/security/advisories/new) ([سياسة الأمان](https://github.com/angular/angular-cli/blob/main/SECURITY.md))
- Angular Material وCDK وAria (`angular/components`): [أبلغ عن ثغرة](https://github.com/angular/components/security/advisories/new) ([سياسة الأمان](https://github.com/angular/components/blob/main/SECURITY.md))

برنامج Google [لمكافآت ثغرات البرمجيات مفتوحة المصدر](https://bughunters.google.com/about/rules/open-source/google-open-source-software-vulnerability-reward-program-rules) متوقف مؤقتًا حاليًا فيما يخص ثغرات المنتجات، لكن ما زال يمكن إرسال بلاغات ثغرات سلسلة التوريد [هنا](https://bughunters.google.com/report).

لمزيد من المعلومات عن كيفية تعامل Google مع مشكلات الأمان، راجع [فلسفة الأمان في Google](https://www.google.com/about/appsecurity).

</docs-callout>

## أفضل الممارسات {#best-practices}

فيما يلي بعض أفضل الممارسات لضمان أمان تطبيق Angular الخاص بك.

1. **واكب أحدث إصدارات مكتبات Angular** - تحصل مكتبات Angular على تحديثات منتظمة، وقد تصلح هذه التحديثات عيوبًا أمنية اكتُشفت في الإصدارات السابقة. راجع [سجل التغييرات](https://github.com/angular/angular/blob/main/CHANGELOG.md) الخاص بـ Angular لمعرفة التحديثات المتعلقة بالأمان.
2. **لا تعدّل نسختك من Angular** - تميل الإصدارات الخاصة والمخصصة من Angular إلى التخلف عن الإصدار الحالي، وقد لا تتضمن إصلاحات وتحسينات أمنية مهمة. بدلًا من ذلك، شارك تحسيناتك على Angular مع المجتمع وقدّم طلب دمج.
3. **تجنّب الـ APIs الخاصة بـ Angular الموسومة في التوثيق بأنها "_Security Risk_"** - لمزيد من المعلومات، راجع قسم [الوثوق بالقيم الآمنة](#trusting-safe-values) في هذه الصفحة.

## منع البرمجة النصية العابرة للمواقع (XSS) {#preventing-cross-site-scripting-xss}

تمكّن [البرمجة النصية العابرة للمواقع](https://en.wikipedia.org/wiki/Cross-site_scripting) المهاجمين من حقن شيفرة خبيثة في صفحات الويب.
ويمكن لهذه الشيفرة بعدئذٍ، على سبيل المثال، أن تسرق بيانات المستخدم وبيانات تسجيل الدخول، أو أن تنفّذ إجراءات تنتحل شخصية المستخدم.
وهذه واحدة من أكثر الهجمات شيوعًا على الويب.

لصد هجمات XSS، يجب أن تمنع الشيفرة الخبيثة من دخول نموذج كائن المستند (DOM).
على سبيل المثال، إذا تمكّن المهاجمون من خداعك لإدراج وسم `<script>` في الـ DOM، فيمكنهم تشغيل أي شيفرة يريدونها على موقعك.
ولا يقتصر الهجوم على وسوم `<script>`؛ فكثير من العناصر (element) والخصائص (property) في الـ DOM تسمح بتنفيذ الشيفرة، مثل `<img alt="" onerror="...">` و`<a href="javascript:...">`.
إذا دخلت إلى الـ DOM بيانات يتحكم فيها المهاجم، فتوقّع ثغرات أمنية.

### نموذج الأمان في Angular ضد البرمجة النصية العابرة للمواقع {#angulars-cross-site-scripting-security-model}

لصد ثغرات XSS بصورة منهجية، يعامل Angular جميع القيم على أنها غير موثوقة افتراضيًا.
وعند إدراج قيمة في الـ DOM من الـ template binding أو الـ interpolation، يعقّم Angular القيم غير الموثوقة ويُهرِّبها (escape).
إذا كانت القيمة قد عُقّمت مسبقًا خارج Angular وتُعدّ آمنة، فأبلغ Angular بذلك بوسم [القيمة بأنها موثوقة](#trusting-safe-values).

وخلافًا للقيم المستخدمة في العرض، تُعدّ الـ templates في Angular موثوقة افتراضيًا، وينبغي معاملتها على أنها شيفرة قابلة للتنفيذ.
لا تُنشئ الـ templates أبدًا بدمج مُدخلات المستخدم مع صياغة (syntax) الـ templates.
فذلك يمكّن المهاجمين من [حقن أي شيفرة يريدونها](https://en.wikipedia.org/wiki/Code_injection) في تطبيقك.
لمنع هذه الثغرات، استخدم دائمًا [مصرِّف (compiler) الـ templates المسبق (AOT)](#use-the-aot-template-compiler) الافتراضي في عمليات النشر الإنتاجية.

ويمكن توفير طبقة حماية إضافية باستخدام سياسة أمان المحتوى (Content security policy) والأنواع الموثوقة (Trusted Types).
تعمل ميزتا منصة الويب هاتان على مستوى الـ DOM، وهو أكثر الأماكن فاعلية لمنع مشكلات XSS. ففي هذا المستوى لا يمكن تجاوزهما باستخدام APIs أخرى أدنى مستوى.
ولهذا السبب، يُنصح بشدة بالاستفادة من هاتين الميزتين. ولفعل ذلك، اضبط [سياسة أمان المحتوى](#content-security-policy) للتطبيق وفعّل [فرض الأنواع الموثوقة](#enforcing-trusted-types).

### التعقيم وسياقات الأمان {#sanitization-and-security-contexts}

_التعقيم_ هو فحص قيمة غير موثوقة وتحويلها إلى قيمة يكون إدراجها في الـ DOM آمنًا.
وفي كثير من الحالات، لا يغيّر التعقيم القيمة إطلاقًا.
ويعتمد التعقيم على السياق.
فعلى سبيل المثال، قد تكون قيمة غير ضارة في CSS خطيرة في عنوان URL.

يعرّف Angular سياقات الأمان التالية:

| سياقات الأمان     | التفاصيل                                                        |
| :---------------- | :-------------------------------------------------------------- |
| HTML              | يُستخدم عند تفسير قيمة على أنها HTML، مثلًا عند الربط بـ `innerHtml`. |
| Style             | يُستخدم عند ربط CSS بالخاصية `style`.                            |
| URL               | يُستخدم لخصائص عناوين URL، مثل `<a href>`.                        |
| Resource URL      | عنوان URL يُحمَّل ويُنفَّذ بوصفه شيفرة، مثلًا في `<script src>`.        |

يعقّم Angular القيم غير الموثوقة الخاصة بـ HTML وعناوين URL. أما تعقيم عناوين URL للموارد فغير ممكن لأنها قد تحتوي على أي شيفرة كانت.
وفي وضع التطوير، يطبع Angular تحذيرًا في وحدة التحكم (console) عندما يضطر إلى تغيير قيمة أثناء التعقيم.

### مثال على التعقيم {#sanitization-example}

يربط الـ template التالي قيمة `htmlSnippet` مرتين: مرةً باستيفائها داخل محتوى عنصر (element)، ومرةً بربطها بالخاصية `innerHTML` لعنصر:

<docs-code header="inner-html-binding.component.html" path="adev/src/content/examples/security/src/app/inner-html-binding.component.html"/>

يُهرَّب المحتوى المستوفى دائمًا؛ فلا يُفسَّر HTML، ويعرض المتصفح أقواس الزاوية في المحتوى النصي للعنصر.

ولكي يُفسَّر HTML، اربطه بخاصية (property) HTML مثل `innerHTML`.
وانتبه إلى أن ربط قيمة قد يتحكم فيها مهاجم بـ `innerHTML` يسبب عادةً ثغرة XSS.
فعلى سبيل المثال، يمكن تشغيل JavaScript بالطريقة التالية:

<docs-code header="inner-html-binding.component.ts (class)" path="adev/src/content/examples/security/src/app/inner-html-binding.component.ts" region="class"/>

يتعرّف Angular على القيمة بوصفها غير آمنة ويعقّمها تلقائيًا، فيزيل عنصر `script` لكنه يُبقي المحتوى الآمن مثل عنصر `<b>`.

<img alt="لقطة شاشة تعرض قيم HTML المستوفاة والمربوطة" src="assets/images/guide/security/binding-inner-html.png#small">

### الاستخدام المباشر للـ DOM APIs واستدعاءات التعقيم الصريحة {#direct-use-of-the-dom-apis-and-explicit-sanitization-calls}

ما لم تفرض الأنواع الموثوقة، لا تحميك الـ DOM APIs المدمجة في المتصفح تلقائيًا من الثغرات الأمنية.
فعلى سبيل المثال، تحتوي `document`، والعقدة (node) المتاحة عبر `ElementRef`، وكثير من الـ APIs التابعة لجهات خارجية، على دوال (function) غير آمنة.
وكذلك إذا تعاملت مع مكتبات أخرى تعدّل الـ DOM، فالأرجح أنك لن تحصل على التعقيم التلقائي نفسه الذي توفره الـ interpolations في Angular.
تجنّب التعامل المباشر مع الـ DOM واستخدم الـ templates في Angular بدلًا من ذلك حيثما أمكن.

وفي الحالات التي لا مفر فيها من ذلك، استخدم دوال التعقيم المدمجة في Angular.
عقّم القيم غير الموثوقة باستخدام الدالة [DomSanitizer.sanitize](api/platform-browser/DomSanitizer#sanitize) مع قيمة `SecurityContext` المناسبة.
وتقبل هذه الدالة أيضًا القيم التي وُسمت بأنها موثوقة باستخدام دوال `bypassSecurityTrust`، ولا تعقّمها، كما هو [موصوف أدناه](#trusting-safe-values).

### الوثوق بالقيم الآمنة {#trusting-safe-values}

تحتاج التطبيقات أحيانًا حقًا إلى تضمين شيفرة قابلة للتنفيذ، أو عرض `<iframe>` من عنوان URL ما، أو بناء عناوين URL قد تكون خطيرة.
ولمنع التعقيم التلقائي في هذه المواقف، أبلغ Angular بأنك فحصت القيمة، وتحققت من طريقة إنشائها، وتأكدت من أنها آمنة.
لكن _كن حذرًا_.
فإذا وثقت بقيمة قد تكون خبيثة، فأنت تُدخل ثغرة أمنية إلى تطبيقك.
وإذا ساورك الشك، فاستعن بمراجع أمني محترف.

لوسم قيمة بأنها موثوقة، احقن (inject) `DomSanitizer` واستدعِ إحدى الدوال التالية:

- `bypassSecurityTrustHtml`
- `bypassSecurityTrustScript`
- `bypassSecurityTrustStyle`
- `bypassSecurityTrustUrl`
- `bypassSecurityTrustResourceUrl`

تذكّر أن كون القيمة آمنة يعتمد على السياق، لذا اختر السياق المناسب لاستخدامك المقصود للقيمة.
تخيّل أن الـ template التالي يحتاج إلى ربط عنوان URL باستدعاء `javascript:alert(...)`:

<docs-code header="bypass-security.component.html (URL)" path="adev/src/content/examples/security/src/app/bypass-security.component.html" region="URL"/>

يعقّم Angular عنوان URL تلقائيًا في الأحوال العادية، ويعطّل الشيفرة الخطيرة، ويسجّل هذا الإجراء في وحدة التحكم (console) في وضع التطوير.
ولمنع ذلك، سِم قيمة URL بأنها عنوان URL موثوق باستخدام استدعاء `bypassSecurityTrustUrl`:

<docs-code header="bypass-security.component.ts (trust-url)" path="adev/src/content/examples/security/src/app/bypass-security.component.ts" region="trust-url"/>

<img alt="لقطة شاشة تعرض مربع تنبيه أُنشئ من عنوان URL موثوق" src="assets/images/guide/security/bypass-security-component.png#medium">

إذا احتجت إلى تحويل مُدخلات المستخدم إلى قيمة موثوقة، فاستخدم دالة في الـ component.
يتيح الـ template التالي للمستخدمين إدخال معرّف مقطع فيديو على YouTube وتحميل الفيديو المقابل في `<iframe>`.
وتنتمي السمة `<iframe src>` إلى سياق أمان عناوين URL للموارد، لأن مصدرًا غير موثوق يمكنه، على سبيل المثال، تهريب تنزيلات ملفات قد يشغّلها مستخدمون لا يشكّون في شيء.
ولمنع ذلك، استدعِ دالة في الـ component لبناء عنوان URL موثوق للفيديو، مما يجعل Angular يسمح بالربط بـ `<iframe src>`:

<docs-code header="bypass-security.component.html (iframe)" path="adev/src/content/examples/security/src/app/bypass-security.component.html" region="iframe"/>

<docs-code header="bypass-security.component.ts (trust-video-url)" path="adev/src/content/examples/security/src/app/bypass-security.component.ts" region="trust-video-url"/>

### سياسة أمان المحتوى {#content-security-policy}

سياسة أمان المحتوى \(CSP\) هي أسلوب دفاع متعدد الطبقات لمنع XSS.
ولتفعيل CSP، اضبط خادم (server) الويب لديك ليُرجع ترويسة HTTP مناسبة باسم `Content-Security-Policy`.
اقرأ المزيد عن سياسة أمان المحتوى في [دليل أساسيات الويب](https://developers.google.com/web/fundamentals/security/csp) على موقع Google Developers.

الحد الأدنى من السياسة المطلوبة لتطبيق Angular جديد تمامًا هو:

```txt
default-src 'self'; style-src 'self' 'nonce-randomNonceGoesHere'; script-src 'self' 'nonce-randomNonceGoesHere';
```

عند تقديم تطبيق Angular، ينبغي أن يضمّن الخادم في ترويسة HTTP لكل طلب (request) رقمًا يُستخدم لمرة واحدة (nonce) مولَّدًا عشوائيًا.
ويجب أن تزوّد Angular بهذا الـ nonce حتى يتمكن إطار العمل (framework) من عرض عناصر `<style>`.
ويمكنك ضبط الـ nonce لـ Angular بإحدى الطرق التالية:

1. اضبط السمة `ngCspNonce` على عنصر (element) التطبيق الجذري على الصورة `<app ngCspNonce="randomNonceGoesHere"></app>`. استخدم هذا الأسلوب إذا كان لديك وصول إلى نظام templating من جهة الخادم يستطيع إضافة الـ nonce إلى الترويسة وإلى `index.html` معًا عند بناء الاستجابة (response).
1. وفّر الـ nonce باستخدام الـ injection token `CSP_NONCE`. استخدم هذا الأسلوب إذا كان لديك وصول إلى الـ nonce في وقت التشغيل (runtime) وتريد أن تتمكن من حفظ `index.html` في الـ cache.

```ts
import {CSP_NONCE} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {AppComponent} from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    {
      provide: CSP_NONCE,
      useValue: globalThis.myRandomNonceValue,
    },
  ],
});
```

<docs-callout title="قيم nonce فريدة">

تأكد دائمًا من أن قيم nonce التي توفرها <strong>فريدة لكل طلب</strong> وأنها غير قابلة للتنبؤ أو التخمين.
فإذا استطاع مهاجم التنبؤ بقيم nonce المستقبلية، أمكنه الالتفاف على وسائل الحماية التي توفرها CSP.

ولا يُنصح عمومًا بتوليد الـ nonce على الخادم الأصلي عند استخدام شبكة توصيل محتوى (CDN)، لأن الاستجابات كثيرًا ما تُحفظ في الـ cache. فإذا ولّد الخادم nonce وحفظت شبكة CDN استجابة HTML تلك في الـ cache، فسيتلقى كل زائر لاحق القيمة "الفريدة" نفسها، مما يتيح للمهاجم اكتشاف القيمة الثابتة وتجاوز وسائل حماية CSP.

وللحفاظ على سلامة خاصية "الاستخدام لمرة واحدة" في الـ nonce، يُفضَّل توليده في طبقة الحافة (Edge)، مثل شبكة CDN، قبيل تسليم المحتوى إلى المستخدم.

</docs-callout>

NOTE: إذا أردت [تضمين CSS الحرج](/tools/cli/build#critical-css-inlining) لتطبيقك، فلا يمكنك استخدام الـ token `CSP_NONCE`. اضبط بدلًا من ذلك السمة `ngCspNonce` على عنصر التطبيق الجذري (باستخدام الـ nonce نفسه في كلٍّ من `style-src` و`script-src`)، أو راجع [الاستضافة الثابتة دون nonce لكل استجابة](#static-hosting-without-per-response-nonces) إذا لم تستطع توليد nonce لكل طلب (لا يحسب `security.autoCsp` قيم التجزئة إلا للنصوص البرمجية المضمّنة (inline)، لا للأنماط).

NOTE: إذا كنت تستخدم الـ server-side rendering (SSR)، فاضبط السمة `ngCspNonce` على عنصر التطبيق الجذري بدلًا من الاعتماد على الـ token `CSP_NONCE`. فالـ token لا ينطبق إلا على العناصر التي ينشئها Angular في وقت التشغيل، لا على النصوص البرمجية التي تضيفها Angular CLI إلى HTML في وقت البناء (build time)، مثل نص [الـ event replay](/guide/hydration#capturing-and-replaying-events). ولاستخدام nonce فريد لكل طلب، اضبط `ngCspNonce` على قيمة نائبة، واجعل خادمك أو طبقة الحافة تستبدلها في كل استجابة بالـ nonce المأخوذ من ترويسة CSP.

إذا لم تستطع توليد قيم nonce في مشروعك، فيمكنك السماح بالأنماط المضمّنة بإضافة `'unsafe-inline'` إلى قسم `style-src` في ترويسة CSP.

| الأقسام                                          | التفاصيل                                                                                                                                                                                                                                                                                                                                                      |
| :----------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `default-src 'self';`                            | يسمح للصفحة بتحميل جميع مواردها المطلوبة من المصدر (origin) نفسه.                                                                                                                                                                                                                                                                                              |
| `style-src 'self' 'nonce-randomNonceGoesHere';`  | يسمح للصفحة بتحميل الأنماط العامة من المصدر نفسه \(`'self'`\)، والأنماط التي يدرجها Angular باستخدام `nonce-randomNonceGoesHere`.                                                                                                                                                                                                                              |
| `script-src 'self' 'nonce-randomNonceGoesHere';` | يسمح للصفحة بتحميل JavaScript من المصدر نفسه \(`'self'`\)، والنصوص البرمجية التي تدرجها Angular CLI باستخدام `nonce-randomNonceGoesHere`. وهو مطلوب فقط عند تفعيل تضمين CSS الحرج أو سلامة الموارد الفرعية (التي تحقن خريطة استيراد للتحقق من الأجزاء المستوردة ديناميكيًا)، وكلاهما يضيف نصوصًا برمجية مضمّنة إلى `index.html`.                                 |

لا يحتاج Angular نفسه إلا إلى هذه الإعدادات ليعمل بصورة صحيحة.
ومع نمو مشروعك، قد تحتاج إلى توسيع إعدادات CSP لتلائم ميزات إضافية خاصة بتطبيقك.

#### الاستضافة الثابتة دون nonce لكل استجابة {#static-hosting-without-per-response-nonces}

إذا كانت بيئة الاستضافة أو شبكة CDN لديك تستطيع استبدال token نائب في HTML المحفوظ في الـ cache عند الحافة (مثلًا باستخدام SSI أو ESI أو دالة (function) حافة)، فيمكنك بناء `index.html` بقيمة نائبة في `ngCspNonce` (مثل `<app ngCspNonce="__CSP_NONCE__"></app>`) ثم استبدالها بـ nonce فريد في كل استجابة (response).

أما إذا نشرت تطبيقك على مضيف ثابت (static) يقدّم `index.html` دون تغيير ودون تحويل عند الحافة، فلا تكتب nonce ثابتًا في الشيفرة. واستخدم بدلًا من ذلك أحد الأساليب التالية:

##### حساب تجزئة النصوص البرمجية المضمّنة باستخدام `autoCsp` {#hash-inline-scripts-with-autocsp}

اضبط الخيار `security.autoCsp` على `true` في [إعدادات الـ workspace](reference/configs/workspace-config#extra-build-and-test-options).
يحسب Angular CLI في وقت البناء (build time) قيمة تجزئة (hash) لكل سكربت مضمّن (inline) في `index.html`، بما في ذلك السكربتات التي يضيفها تضمين CSS الحرج وسلامة الموارد الفرعية.
ويستبدل CLI عناصر `<script src>` بسكربت للتحميل محسوبة تجزئته، ويضيف وسم `<meta>` في بداية `<head>`:

```txt
script-src 'strict-dynamic' 'sha256-...' https: 'unsafe-inline'; object-src 'none'; base-uri 'self';
```

ولأن قيم التجزئة تعتمد على محتوى النصوص البرمجية فقط، يبقى `index.html` صالحًا لكل زائر ويمكن حفظه في الـ cache.
وتتجاهل المتصفحات التي تدعم قيم التجزئة و`'strict-dynamic'` المصدرين الاحتياطيين `https:` و`'unsafe-inline'`.

للسياسة التي يولّدها `autoCsp` القيود التالية:

- لا تغطي سوى النصوص البرمجية. ويجب أن تضبط `style-src` على حدة.
- تتجاهل المتصفحات بعض التوجيهات، مثل `frame-ancestors` و`report-uri` و`sandbox`، عندما تظهر في وسم `<meta>`. أرسل هذه التوجيهات في ترويسة HTTP باسم `Content-Security-Policy`.
- عندما تكون للصفحة سياسات متعددة، يفرضها المتصفح جميعًا. فإذا كنت ترسل أيضًا ترويسة CSP، فاحذف `script-src` و`default-src` كليهما من الترويسة حتى لا يحجبا النصوص البرمجية المضمّنة ذات قيم التجزئة.
- لا يمكنك استخدام `autoCsp` مع الـ server-side rendering.

##### تجنّب النصوص البرمجية المضمّنة {#avoid-inline-scripts}

لا تضيف Angular CLI نصوصًا برمجية مضمّنة (inline) إلى `index.html` إلا لتضمين CSS الحرج ولسلامة الموارد الفرعية (التي تُصدر خريطة استيراد تحمل الـ metadata الخاص بالسلامة عند استيراد الـ modules ديناميكيًا).
فإذا ضبطت `optimization.styles.inlineCritical` على `false` وتركت `subresourceIntegrity` معطّلًا، فلن يحتوي `index.html` على سكربتات مضمّنة. ويمكنك عندئذٍ ضبط ترويسة `Content-Security-Policy` بالقيمة `script-src 'self'`.

NOTE: قد يؤدي تعطيل تضمين CSS الحرج إلى إبطاء العرض الأولي لتطبيقك، ويؤدي تعطيل سلامة الموارد الفرعية إلى إزالة فحوص سلامة النصوص البرمجية.

##### ضبط الأنماط للاستضافة الثابتة {#configure-styles-for-static-hosting}

يُدرج Angular عناصر `<style>` لأنماط الـ components في وقت التشغيل (runtime)، ويضيف تضمين CSS الحرج عنصر `<style>` إلى `index.html`.
ولا يغطي `autoCsp` ولا تعطيل النصوص البرمجية المضمّنة (inline) هذه الأنماط. فمن دون nonce لكل استجابة (response)، اسمح بها بإضافة `'unsafe-inline'` إلى `style-src`.
على سبيل المثال، إذا كان بناؤك يتجنب النصوص البرمجية المضمّنة، فاضبط مضيفك لإرسال الترويسة التالية:

```txt
default-src 'self'; style-src 'self' 'unsafe-inline';
```

وإذا كنت تستخدم `autoCsp`، فأرسل `style-src 'self' 'unsafe-inline'` في ترويسة HTTP دون `default-src` أو `script-src`.

وقد تتطلب شيفرة تطبيقك والمكتبات التابعة لجهات خارجية توجيهات إضافية في كلتا الحالتين.

### فرض الأنواع الموثوقة {#enforcing-trusted-types}

يُوصى باستخدام [الأنواع الموثوقة (Trusted Types)](https://w3c.github.io/trusted-types/dist/spec/) وسيلةً للمساعدة في تأمين تطبيقاتك من هجمات البرمجة النصية العابرة للمواقع.
والأنواع الموثوقة ميزة في [منصة الويب](https://en.wikipedia.org/wiki/Web_platform) يمكنها مساعدتك على منع هجمات البرمجة النصية العابرة للمواقع بفرض ممارسات برمجية أكثر أمانًا.
ويمكن للأنواع الموثوقة أيضًا أن تساعد على تبسيط تدقيق شيفرة التطبيق.

<docs-callout title="الأنواع الموثوقة">

قد لا تكون الأنواع الموثوقة متاحة بعد في جميع المتصفحات التي يستهدفها تطبيقك.
وإذا شُغّل تطبيقك المفعِّل للأنواع الموثوقة في متصفح لا يدعمها، فتبقى ميزات التطبيق محفوظة. ويظل تطبيقك محميًا من XSS بواسطة DomSanitizer الخاص بـ Angular.
راجع [caniuse.com/trusted-types](https://caniuse.com/trusted-types) لمعرفة دعم المتصفحات الحالي.

</docs-callout>

لفرض الأنواع الموثوقة على تطبيقك، يجب أن تضبط خادم (server) الويب الخاص بالتطبيق ليرسل ترويسات HTTP تتضمن إحدى سياسات Angular التالية:

| السياسات                 | التفاصيل                                                                                                                                                                                                                                                                                                |
| :----------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `angular`                | تُستخدم هذه السياسة في شيفرة داخلية في Angular خضعت لمراجعة أمنية، وهي مطلوبة ليعمل Angular عند فرض الأنواع الموثوقة. وتُعدّ أي قيم templates مضمّنة (inline) أو محتوى عقّمه Angular آمنة وفق هذه السياسة.                                                                                                                  |
| `angular#bundler`        | يستخدم الـ bundler في Angular CLI هذه السياسة عند إنشاء ملفات الأجزاء التي تُحمَّل بأسلوب lazy.                                                                                                                                                                                                                          |
| `angular#unsafe-bypass`  | تُستخدم هذه السياسة للتطبيقات التي تستخدم أيًّا من دوال (function) [DomSanitizer](api/platform-browser/DomSanitizer) في Angular التي تتجاوز الأمان، مثل `bypassSecurityTrustHtml`. ويجب على أي تطبيق يستخدم هذه الدوال أن يفعّل هذه السياسة.                                                                                 |
| `angular#unsafe-jit`     | يستخدم هذه السياسةَ [المصرِّف (compiler) الفوري (JIT)](api/core/Compiler). ويجب أن تفعّلها إذا كان تطبيقك يتعامل مباشرة مع مصرِّف JIT أو يعمل في وضع JIT باستخدام [platform browser dynamic](api/platform-browser-dynamic/platformBrowserDynamic).                                                                            |
| `angular#unsafe-upgrade` | يستخدم الـ package [@angular/upgrade](api/upgrade/static/UpgradeModule) هذه السياسة. ويجب أن تفعّلها إذا كان تطبيقك هجينًا مع AngularJS.                                                                                                                                                                         |

ينبغي أن تضبط ترويسات HTTP الخاصة بالأنواع الموثوقة في المواضع التالية:

- البنية التحتية التي تقدّم التطبيق في الإنتاج
- Angular CLI \(`ng serve`\)، باستخدام الخاصية `headers` في ملف `angular.json`، للتطوير المحلي والاختبار الشامل (end-to-end test)
- Karma \(`ng test`\)، باستخدام الخاصية `customHeaders` في ملف `karma.config.js`، لاختبار الوحدة (unit test)

فيما يلي مثال على ترويسة مضبوطة خصيصًا للأنواع الموثوقة وAngular:

```html
Content-Security-Policy: trusted-types angular; require-trusted-types-for 'script';
```

مثال على ترويسة مضبوطة خصيصًا للأنواع الموثوقة ولتطبيقات Angular التي تستخدم أيًّا من دوال Angular في [DomSanitizer](api/platform-browser/DomSanitizer) التي تتجاوز الأمان:

```html
Content-Security-Policy: trusted-types angular angular#unsafe-bypass; require-trusted-types-for
'script';
```

فيما يلي مثال على ترويسة مضبوطة خصيصًا للأنواع الموثوقة ولتطبيقات Angular التي تستخدم JIT:

```html
Content-Security-Policy: trusted-types angular angular#unsafe-jit; require-trusted-types-for
'script';
```

فيما يلي مثال على ترويسة مضبوطة خصيصًا للأنواع الموثوقة ولتطبيقات Angular التي تستخدم الـ lazy loading للـ modules:

```html
Content-Security-Policy: trusted-types angular angular#bundler; require-trusted-types-for 'script';
```

<docs-callout title="مساهمات المجتمع">

لمعرفة المزيد عن استكشاف أخطاء إعدادات الأنواع الموثوقة وإصلاحها، قد يفيدك المرجع التالي:

[منع ثغرات البرمجة النصية العابرة للمواقع القائمة على DOM باستخدام الأنواع الموثوقة](https://web.dev/trusted-types/#how-to-use-trusted-types)

</docs-callout>

### استخدم مصرِّف الـ templates AOT {#use-the-aot-template-compiler}

يمنع مصرِّف (compiler) الـ templates AOT فئة كاملة من الثغرات تُسمى حقن الـ template، ويحسّن أداء التطبيق تحسينًا كبيرًا.
ومصرِّف الـ templates AOT هو المصرِّف الافتراضي الذي تستخدمه تطبيقات Angular CLI، وينبغي أن تستخدمه في جميع عمليات النشر الإنتاجية.

والبديل عن مصرِّف AOT هو مصرِّف JIT الذي يصرّف الـ templates إلى شيفرة templates قابلة للتنفيذ داخل المتصفح في وقت التشغيل (runtime).
ويثق Angular بشيفرة الـ templates، لذا فإن توليد الـ templates وترجمتها ديناميكيًا، ولا سيما الـ templates التي تحتوي على بيانات المستخدم، يلتف على وسائل الحماية المدمجة في Angular. وهذا نمط أمني مضاد (anti-pattern).
للحصول على معلومات عن بناء النماذج ديناميكيًا بطريقة آمنة، راجع دليل [النماذج الديناميكية](guide/forms/dynamic-forms).

### الحماية من XSS من جهة الخادم {#server-side-xss-protection}

يكون HTML المبني على الخادم (server) عرضة لهجمات الحقن.
فحقن شيفرة الـ templates في تطبيق Angular مماثل لحقن شيفرة قابلة للتنفيذ في التطبيق:
إذ يمنح المهاجم تحكمًا كاملًا في التطبيق.
ولمنع ذلك، استخدم على الخادم لغة templating تُهرِّب القيم تلقائيًا لمنع ثغرات XSS.
ولا تُنشئ الـ templates في Angular من جهة الخادم باستخدام لغة templating. فهذا ينطوي على خطر كبير يتمثل في إدخال ثغرات حقن الـ template.

## ثغرات على مستوى HTTP {#http-level-vulnerabilities}

يتضمن Angular دعمًا مدمجًا للمساعدة على منع ثغرتين شائعتين في HTTP، هما تزوير الطلبات عبر المواقع \(CSRF أو XSRF\) وتضمين النصوص البرمجية عبر المواقع \(XSSI\).
ويجب الحد من كلتيهما على جهة الخادم (server) في المقام الأول، لكن Angular يوفر أدوات مساعدة لتسهيل التكامل على جهة العميل (client).

### تزوير الطلبات عبر المواقع {#cross-site-request-forgery}

في تزوير الطلبات عبر المواقع \(CSRF أو XSRF\)، يخدع المهاجم المستخدم ليزور صفحة ويب مختلفة \(مثل `evil.com`\) تحتوي على شيفرة خبيثة. وترسل هذه الصفحة سرًا طلبًا (request) خبيثًا إلى خادم (server) الويب الخاص بالتطبيق \(مثل `example-bank.com`\).

افترض أن المستخدم مسجّل الدخول إلى التطبيق على `example-bank.com`.
ثم يفتح رسالة بريد إلكتروني وينقر رابطًا إلى `evil.com`، فيُفتح في علامة تبويب جديدة.

ترسل صفحة `evil.com` فورًا طلبًا خبيثًا إلى `example-bank.com`.
وربما يكون طلبًا لتحويل أموال من حساب المستخدم إلى حساب المهاجم.
ويرسل المتصفح تلقائيًا ملفات تعريف الارتباط (cookies) الخاصة بـ `example-bank.com`، ومنها ملف تعريف ارتباط المصادقة، مع هذا الطلب.

فإذا كان خادم `example-bank.com` يفتقر إلى الحماية من XSRF، فلن يستطيع التمييز بين طلب مشروع من التطبيق والطلب المزوّر من `evil.com`.

ولمنع ذلك، يجب أن يتأكد التطبيق من أن طلب المستخدم صادر من التطبيق الحقيقي، لا من موقع مختلف.
ويجب أن يتعاون الخادم والعميل (client) لإحباط هذا الهجوم.

في أحد الأساليب الشائعة لمكافحة XSRF، يرسل خادم التطبيق token مصادقة أُنشئ عشوائيًا في ملف تعريف ارتباط.
وتقرأ شيفرة العميل ملف تعريف الارتباط وتضيف ترويسة طلب مخصصة تحمل الـ token في جميع الطلبات التالية.
ويقارن الخادم قيمة ملف تعريف الارتباط المستلمة بقيمة ترويسة الطلب، ويرفض الطلب إذا كانت القيمتان مفقودتين أو غير متطابقتين.

وهذا الأسلوب فعّال لأن جميع المتصفحات تطبّق _سياسة المصدر نفسه (same origin policy)_.
فالشيفرة القادمة من الموقع الذي ضُبطت عليه ملفات تعريف الارتباط هي وحدها التي تستطيع قراءة ملفات تعريف الارتباط من ذلك الموقع وضبط ترويسات مخصصة على الطلبات المرسلة إليه.
ويعني ذلك أن تطبيقك وحده يستطيع قراءة الـ token الخاص بملف تعريف الارتباط هذا وضبط الترويسة المخصصة.
أما الشيفرة الخبيثة على `evil.com` فلا تستطيع.

### أمان XSRF/CSRF في `HttpClient` {#httpclient-xsrf-csrf-security}

يدعم `HttpClient` [آلية شائعة](https://en.wikipedia.org/wiki/Cross-site_request_forgery#Cookie-to-header_token) تُستخدم لمنع هجمات XSRF. فعند تنفيذ طلبات (request) HTTP، يقرأ الـ interceptor الـ token من ملف تعريف ارتباط، اسمه افتراضيًا `XSRF-TOKEN`، ويضبطه في ترويسة HTTP باسم `X-XSRF-TOKEN`. ولأن الشيفرة التي تعمل على نطاقك هي وحدها التي تستطيع قراءة ملف تعريف الارتباط، يمكن للـ backend أن يتيقن من أن طلب HTTP جاء من تطبيق العميل (client) الخاص بك لا من مهاجم.

افتراضيًا، يرسل الـ interceptor هذه الترويسة مع جميع الطلبات التي تغيّر البيانات (مثل `POST`) إلى عناوين URL النسبية وعناوين المصدر نفسه، لكن ليس مع طلبات `GET` أو `HEAD` أو `QUERY`.

<docs-callout helpful title="لماذا لا تُحمى طلبات GET؟">
لا تلزم الحماية من CSRF إلا للطلبات التي يمكن أن تغيّر الحالة (state) على الـ backend. وهجمات CSRF بطبيعتها تعبر حدود النطاقات، وستمنع [سياسة المصدر نفسه](https://developer.mozilla.org/docs/Web/Security/Same-origin_policy) في الويب الصفحة المهاجمة من الحصول على نتائج طلبات `GET` المصادَق عليها.
</docs-callout>

للاستفادة من ذلك، يحتاج خادمك (server) إلى ضبط token في ملف تعريف ارتباط جلسة يمكن لـ JavaScript قراءته باسم `XSRF-TOKEN`، إما عند تحميل الصفحة أو عند أول طلب GET. وفي الطلبات اللاحقة يستطيع الخادم التحقق من تطابق ملف تعريف الارتباط مع ترويسة HTTP `X-XSRF-TOKEN`، وبذلك يتأكد من أن الشيفرة التي تعمل على نطاقك هي وحدها التي يمكن أن تكون قد أرسلت الطلب. ويجب أن يكون الـ token فريدًا لكل مستخدم وأن يتمكن الخادم من التحقق منه؛ فهذا يمنع العميل من اختلاق الـ tokens الخاصة به. ولمزيد من الأمان، اجعل الـ token خلاصة (digest) لملف تعريف ارتباط المصادقة الخاص بموقعك مع ملح (salt).

لمنع التعارض في البيئات التي تتشارك فيها عدة تطبيقات Angular النطاق أو النطاق الفرعي نفسه، امنح كل تطبيق اسمًا فريدًا لملف تعريف الارتباط.

<docs-callout important title="لا يدعم HttpClient سوى النصف الخاص بالعميل من نظام الحماية من XSRF">
  يجب ضبط خدمة الـ backend لديك لتعيين ملف تعريف الارتباط لصفحتك، وللتحقق من وجود الترويسة في جميع الطلبات المؤهلة. وإهمال ذلك يجعل الحماية الافتراضية في Angular بلا أثر.
</docs-callout>

### ضبط أسماء مخصصة لملف تعريف الارتباط والترويسة {#configure-custom-cookie-header-names}

إذا كانت خدمة الـ backend لديك تستخدم أسماء مختلفة لملف تعريف الارتباط أو لترويسة الـ XSRF token، فاستخدم `withXsrfConfiguration` لتجاوز القيم الافتراضية.

أضفه إلى استدعاء `provideHttpClient` على النحو التالي:

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withXsrfConfiguration({
        cookieName: 'CUSTOM_XSRF_TOKEN',
        headerName: 'X-Custom-Xsrf-Header',
      }),
    ),
  ],
};
```

### تعطيل الحماية من XSRF {#disabling-xsrf-protection}

إذا لم تكن آلية الحماية المدمجة من XSRF مناسبة لتطبيقك، فيمكنك تعطيلها باستخدام الميزة `withNoXsrfProtection`:

```ts
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withNoXsrfProtection())],
};
```

للحصول على معلومات عن CSRF لدى مشروع أمان تطبيقات الويب المفتوح \(OWASP\)، راجع [تزوير الطلبات عبر المواقع (CSRF)](https://owasp.org/www-community/attacks/csrf) و[ورقة المرجع السريع لمنع تزوير الطلبات عبر المواقع](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).
وتُعدّ ورقة جامعة Stanford البحثية [Robust Defenses for Cross-Site Request Forgery](https://seclab.stanford.edu/websec/csrf/csrf.pdf) مصدرًا غنيًا بالتفاصيل.

راجع أيضًا [محاضرة Dave Smith عن XSRF في AngularConnect 2016](https://www.youtube.com/watch?v=9inczw6qtpY 'Cross Site Request Funkery Securing Your Angular Apps From Evil Doers').

### تضمين النصوص البرمجية عبر المواقع (XSSI) {#cross-site-script-inclusion-xssi}

يمكن لتضمين النصوص البرمجية عبر المواقع، المعروف أيضًا بثغرة JSON، أن يتيح لموقع المهاجم قراءة البيانات من الـ API الذي يُرجع JSON.
ويعمل الهجوم على المتصفحات القديمة بتجاوز الـ constructors المدمجة لكائنات (object) JavaScript، ثم تضمين عنوان URL للـ API باستخدام وسم `<script>`.

ولا ينجح هذا الهجوم إلا إذا كان JSON المُرجَع قابلًا للتنفيذ بوصفه JavaScript.
ويمكن للخوادم (server) منع الهجوم بإضافة بادئة إلى جميع استجابات (response) JSON لجعلها غير قابلة للتنفيذ، وجرى العرف على استخدام السلسلة النصية (string) المعروفة `")]}',\n"`.

تتعرّف مكتبة `HttpClient` في Angular على هذا العرف وتزيل تلقائيًا السلسلة `")]}',\n"` من جميع الاستجابات قبل متابعة تحليلها.

لمزيد من المعلومات، راجع قسم XSSI في [منشور مدونة أمان الويب من Google](https://security.googleblog.com/2011/05/website-security-for-webmasters.html).

## منع تزوير الطلبات من جهة الخادم (SSRF) {#preventing-server-side-request-forgery-ssrf}

يتضمن Angular تحققًا (validation) صارمًا من الترويسات `Host` و`Forwarded` و`X-Forwarded-Host` و`X-Forwarded-Proto` و`X-Forwarded-Prefix` و`X-Forwarded-Port` في مسار معالجة الطلبات (request)، لمنع [تزوير الطلبات من جهة الخادم](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/SSRF) القائم على الترويسات.

قواعد التحقق هي:

- يُتحقق من `Host` و`X-Forwarded-Host` والمعامل `host` في ترويسة `Forwarded` مقابل قائمة سماح صارمة، ولا يمكن أن تحتوي على فواصل المسارات.
- يجب أن تكون ترويسة `X-Forwarded-Port` رقمية.
- يجب أن تكون ترويسة `X-Forwarded-Proto` والمعامل `proto` في ترويسة `Forwarded` إما `http` أو `https`.
- يجب أن تبدأ ترويسة `X-Forwarded-Prefix` بـ `/` وألا تحتوي إلا على أحرف وأرقام وشرطات وشرطات سفلية، تفصل بينها شرطات مائلة مفردة.
- افتراضيًا، تُعامل ترويسة `Forwarded` وجميع ترويسات `X-Forwarded-*` على أنها غير موثوقة وتُزال من الطلب. وللإبقاء عليها، يجب السماح بها صراحةً بضبط `trustProxyHeaders`.

تؤدي الترويسات غير الصالحة إلى تسجيل خطأ، وتُزال من الطلب ترويسات الوكيل غير المسموح بها. أما الطلبات ذات أسماء المضيفين غير المعروفة فتنتج عنها استجابة `400 Bad Request`.

NOTE: يتحقق معظم موفّري الخدمات السحابية وموفّري CDN تلقائيًا من هذه الترويسات قبل أن يصل الطلب إلى الخادم (server) الأصلي للتطبيق. ويقلل هذا الترشيح المدمج سطح الهجوم الفعلي تقليلًا كبيرًا.

### ضبط المضيفين المسموح بهم {#configuring-allowed-hosts}

للسماح بأسماء مضيفين معينة، تحتاج إلى إضافتها إلى قائمة السماح. وهذا أمر بالغ الأهمية لضمان أن يعمل تطبيقك بشكل صحيح وآمن عند نشره. وتدعم الأنماط أحرف البدل والمنافذ الاختيارية لمطابقة مرنة للمضيفين.

يمكنك ضبط الخيار `allowedHosts` في ملف `angular.json`:

```json {hideCopy}
{
  // ...
  "projects": {
    "your-project-name": {
      // ...
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "security": {
              "allowedHosts": [
                "example.com",
                "*.example.com" // allows all subdomains of example.com
              ]
            }
            // ... other options
          }
        }
      }
    }
  }
}
```

ويمكنك أيضًا ضبط `allowedHosts` عند تهيئة محرك التطبيق:

```typescript
const appEngine = new AngularAppEngine({
  allowedHosts: ['example.com', '*.trusted-example.com'],
});

const nodeAppEngine = new AngularNodeAppEngine({
  allowedHosts: ['example.com', '*.trusted-example.com'],
});
```

وفي نسخة Node.js، أي `AngularNodeAppEngine`، يمكنك أيضًا توفير متغير (variable) البيئة `NG_ALLOWED_HOSTS` (قائمة مفصولة بفواصل) للسماح بالمضيفين.

```bash {hideDollar}
export NG_ALLOWED_HOSTS="example.com,*.trusted-example.com"
```

#### تقييد المنافذ {#restricting-ports}

يؤدي حذف المنفذ من إدخال في `allowedHosts` إلى السماح بالطلبات (request) على أي منفذ لذلك المضيف. ولقصر الطلبات على منافذ محددة، ألحق `:port` بالإدخال:

- `example.com:443`: يسمح بـ `example.com` على المنفذ `443` فقط (بما في ذلك طلبات `https://example.com` الافتراضية).
- `*.example.com:8443`: يسمح بأي نطاق فرعي لـ `example.com` على المنفذ `8443` فقط.
- `[::1]:4200`: يسمح بعنوان الاسترجاع IPv6 على المنفذ `4200` فقط.
- `localhost:*`: يسمح بـ `localhost` على أي منفذ.
- `*:8443`: يسمح بأي مضيف على المنفذ `8443`.

IMPORTANT: يمكنك استخدام `*` قيمةً في `allowedHosts` للسماح بجميع أسماء المضيفين، لكن هذا غير مستحسن عمومًا ويشكل خطرًا أمنيًا. فقبول أي ترويسة مضيف قد يعرّض تطبيقك لحقن ترويسة المضيف ولهجمات [تزوير الطلبات من جهة الخادم (SSRF)](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/SSRF). وينبغي ألا يُستخدم هذا الإعداد إلا عندما يجري التحقق (validation) من ترويستي `Host` و`X-Forwarded-Host` في طبقة أخرى، مثل موازن الأحمال أو الوكيل العكسي. ولأمان أفضل، نوصي باستخدام قائمة صريحة بالمضيفين المسموح بهم كلما أمكن. راجع [GHSA-x288-3778-4hhx](https://github.com/angular/angular-cli/security/advisories/GHSA-x288-3778-4hhx) لمزيد من التفاصيل.

### ضبط ترويسات الوكيل الموثوقة {#configuring-trusted-proxy-headers}

افتراضيًا، يتجاهل Angular ترويسة `Forwarded` القياسية وجميع ترويسات `X-Forwarded-*`. فإذا كان تطبيقك خلف وكيل عكسي موثوق (مثل موازن أحمال) يضبط هذه الترويسات، فيمكنك ضبط Angular ليثق بها.

وإذا كانت ترويسة `Forwarded` موثوقة، يُستخرج منها المعاملان `host` و`proto`، وتكون لهما الأولوية على ترويستي `x-forwarded-host` و`x-forwarded-proto` المقابلتين.

يمكنك ضبط `trustProxyHeaders` عند تهيئة محرك التطبيق:

```typescript
const appEngine = new AngularAppEngine({
  trustProxyHeaders: ['forwarded'], // Trust the standard Forwarded header
});

const appEngine = new AngularAppEngine({
  trustProxyHeaders: ['x-forwarded-host', 'x-forwarded-proto'], // Trust non-standard headers
});

const nodeAppEngine = new AngularNodeAppEngine({
  trustProxyHeaders: true, // Trust standard Forwarded and all X-Forwarded-* headers
});
```

وفي نسخة Node.js، أي `AngularNodeAppEngine`، يمكنك أيضًا توفير متغير (variable) البيئة `NG_TRUST_PROXY_HEADERS` (وقيمته قائمة ترويسات مفصولة بفواصل) للسماح باستخدام هذه الترويسات.

```bash {hideDollar}
export NG_TRUST_PROXY_HEADERS="X-FORWARDED-HOST,X-FORWARDED-PREFIX"
```

IMPORTANT: لا تفعّل `trustProxyHeaders` إلا إذا كان تطبيقك خلف وكيل موثوق يتحقق من هذه الترويسات بصرامة أو يتجاوز قيمها. وإلا فيمكن للمهاجمين انتحال هذه الترويسات لشن هجمات [تزوير الطلبات من جهة الخادم (SSRF)](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/SSRF).

## تدقيق تطبيقات Angular {#auditing-angular-applications}

يجب أن تتبع تطبيقات Angular مبادئ الأمان نفسها التي تتبعها تطبيقات الويب العادية، ويجب تدقيقها على هذا الأساس.
أما الـ APIs الخاصة بـ Angular التي ينبغي تدقيقها في المراجعة الأمنية، مثل دوال [_bypassSecurityTrust_](#trusting-safe-values)، فهي موسومة في التوثيق بأنها حساسة أمنيًا.
