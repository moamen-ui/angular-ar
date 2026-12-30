# نظرة عامة على الـ service worker في Angular

IMPORTANT: الـ service worker في Angular أداة أساسية للـ caching، تقدّم دعمًا بسيطًا للعمل دون اتصال بمجموعة محدودة من الميزات. لن نقبل أي ميزات جديدة غير إصلاحات الأمان. وللحصول على إمكانات أكثر تقدمًا في الـ caching والعمل دون اتصال، نوصي باستكشاف الـ APIs الأصلية للمتصفح مباشرة.

توسّع الـ service workers نموذج نشر الويب التقليدي، وتمكّن التطبيقات من تقديم تجربة استخدام بموثوقية وأداء يضاهيان الشيفرة المكتوبة لتعمل على نظام التشغيل والعتاد لديك.
وإضافة service worker إلى تطبيق Angular إحدى خطوات تحويل التطبيق إلى [Progressive Web App](https://web.dev/progressive-web-apps/) (تُعرف أيضًا باسم PWA).

الـ service worker في أبسط صوره سكربت يعمل في متصفح الويب ويدير الـ caching لتطبيق ما.

تعمل الـ service workers بوصفها وكيلًا (proxy) للشبكة.
فهي تعترض جميع طلبات (request) HTTP الصادرة من التطبيق، ويمكنها اختيار طريقة الاستجابة لها.
يمكنها مثلًا الاستعلام من cache محلي وتسليم استجابة (response) محفوظة في الـ cache إن توفرت.
ولا يقتصر عمل الوكيل على الطلبات المُرسلة عبر الـ APIs البرمجية مثل `fetch`، بل يشمل أيضًا الموارد المشار إليها في HTML، وحتى الطلب الأول لملف `index.html`.
وبذلك يكون الـ caching القائم على الـ service worker قابلًا للبرمجة بالكامل، ولا يعتمد على ترويسات الـ caching التي يحددها الخادم (server).

وعلى خلاف السكربتات الأخرى التي يتكون منها التطبيق، مثل الـ bundle الخاص بتطبيق Angular، يبقى الـ service worker محفوظًا بعد أن يغلق المستخدم علامة التبويب.
وفي المرة التالية التي يحمّل فيها ذلك المتصفح التطبيق، يُحمَّل الـ service worker أولًا، ويمكنه اعتراض كل طلب للموارد اللازمة لتحميل التطبيق.
وإذا صُمم الـ service worker لذلك، فيمكنه _تلبية تحميل التطبيق كاملًا دون الحاجة إلى الشبكة_.

وحتى عبر شبكة سريعة وموثوقة، قد يسبب زمن الذهاب والإياب تأخيرًا ملحوظًا عند تحميل التطبيق.
واستخدام service worker لتقليل الاعتماد على الشبكة يمكن أن يحسّن تجربة المستخدم كثيرًا.

## الـ service workers في Angular {#service-workers-in-angular}

تطبيقات Angular، بوصفها تطبيقات ذات صفحة واحدة، مهيأة تمامًا للاستفادة من مزايا الـ service workers. ويأتي Angular مزودًا بتنفيذ للـ service worker. ويمكن لمطوري Angular الاستفادة من الـ service worker هذا ومن الموثوقية والأداء الأفضل اللذين يقدمهما، دون الحاجة إلى البرمجة على الـ APIs منخفضة المستوى.

صُمم الـ service worker في Angular لتحسين تجربة المستخدم النهائي عند استخدام تطبيق عبر اتصال شبكة بطيء أو غير موثوق، مع تقليل مخاطر تقديم محتوى قديم أيضًا.

ولتحقيق ذلك، يتبع الـ service worker في Angular الإرشادات التالية:

- الـ caching لتطبيق ما يشبه تثبيت تطبيق أصلي.
  يُحفظ التطبيق في الـ cache وحدةً واحدة، وتُحدَّث جميع ملفاته معًا.

- يستمر التطبيق قيد التشغيل في العمل بالإصدار نفسه من جميع الملفات.
  فلا يبدأ فجأة في استلام ملفات محفوظة في الـ cache من إصدار أحدث، وهي على الأرجح غير متوافقة.

- عندما يعيد المستخدمون تحميل التطبيق، يرون أحدث إصدار محفوظ بالكامل في الـ cache.
  وتحمّل علامات التبويب الجديدة أحدث شيفرة محفوظة في الـ cache.

- تحدث التحديثات في الخلفية، بعد وقت قصير نسبيًا من نشر التغييرات.
  ويستمر تقديم الإصدار السابق من التطبيق إلى أن يُثبَّت التحديث ويصبح جاهزًا.

- يوفّر الـ service worker استهلاك النطاق الترددي حيثما أمكن.
  فلا تُنزَّل الموارد إلا إذا تغيرت.

ولدعم هذه السلوكيات، يحمّل الـ service worker في Angular ملف _بيان (manifest)_ من الخادم (server).
يصف هذا الملف، المسمى `ngsw.json` (لا تخلط بينه وبين [بيان تطبيق الويب](https://developer.mozilla.org/docs/Web/Manifest))، الموارد المطلوب حفظها في الـ cache، ويتضمن قيم التجزئة (hashes) لمحتويات كل ملف.
وعند نشر تحديث للتطبيق، تتغير محتويات البيان، فيعلم الـ service worker أنه ينبغي تنزيل إصدار جديد من التطبيق وحفظه في الـ cache.
ويُولَّد هذا البيان من ملف إعداد يولّده الـ CLI يسمى `ngsw-config.json`.

تثبيت الـ service worker في Angular سهل بقدر [تنفيذ أمر من Angular CLI](ecosystem/service-workers/getting-started#adding-a-service-worker-to-your-project).
وإضافةً إلى تسجيل الـ service worker في المتصفح، يجعل هذا الأمر أيضًا بعض الـ services متاحة للحقن، وهي تتفاعل مع الـ service worker ويمكن استخدامها للتحكم فيه.
يمكن للتطبيق مثلًا أن يطلب إشعاره عند توفر تحديث جديد، أو أن يطلب من الـ service worker التحقق من وجود تحديثات على الخادم.

## قبل أن تبدأ {#before-you-start}

للاستفادة من جميع ميزات الـ service workers في Angular، استخدم أحدث إصدارات Angular و[Angular CLI](tools/cli).

لكي تُسجَّل الـ service workers، يجب الوصول إلى التطبيق عبر HTTPS وليس HTTP.
تتجاهل المتصفحات الـ service workers في الصفحات المقدَّمة عبر اتصال غير آمن.
والسبب أن الـ service workers قوية جدًا، لذا يلزم قدر إضافي من العناية لضمان عدم العبث بسكربت الـ service worker.

وهناك استثناء واحد لهذه القاعدة: لتسهيل التطوير المحلي، _لا_ تشترط المتصفحات اتصالًا آمنًا عند الوصول إلى تطبيق على `localhost`.

### دعم المتصفحات {#browser-support}

للاستفادة من الـ service worker في Angular، يجب أن يعمل تطبيقك في متصفح ويب يدعم الـ service workers عمومًا.
والـ service workers مدعومة حاليًا في أحدث إصدارات Chrome وFirefox وEdge وSafari وOpera وUC Browser (إصدار Android) وSamsung Internet.
أما متصفحات مثل IE وOpera Mini فلا تدعم الـ service workers.

إذا كان المستخدم يصل إلى تطبيقك بمتصفح لا يدعم الـ service workers، فلن يُسجَّل الـ service worker، ولن يحدث السلوك المرتبط به، مثل إدارة الـ cache للعمل دون اتصال والإشعارات الفورية (push notifications).
وعلى وجه التحديد:

- لا ينزّل المتصفح سكربت الـ service worker ولا ملف البيان `ngsw.json`
- تُرجع المحاولات الفعلية للتفاعل مع الـ service worker، مثل استدعاء `SwUpdate.checkForUpdate()`، promises مرفوضة
- لا تُطلَق أحداث (event) الـ observables في الـ services المرتبطة، مثل `SwUpdate.versionUpdates`

يُوصى بشدة بأن تتأكد من أن تطبيقك يعمل حتى دون دعم الـ service worker في المتصفح.
فعلى الرغم من أن المتصفح غير الداعم يتجاهل الـ caching الخاص بالـ service worker، فإنه يظل يبلّغ عن أخطاء إذا حاول التطبيق التفاعل مع الـ service worker.
فاستدعاء `SwUpdate.checkForUpdate()` مثلًا يُرجع promises مرفوضة.
ولتجنب مثل هذا الخطأ، تحقق مما إذا كان الـ service worker في Angular مفعّلًا باستخدام `SwUpdate.isEnabled`.

لمعرفة المزيد عن المتصفحات الأخرى الجاهزة للـ service workers، راجع صفحة [Can I Use](https://caniuse.com/#feat=serviceworkers) و[توثيق MDN](https://developer.mozilla.org/docs/Web/API/Service_Worker_API).

## موارد ذات صلة {#related-resources}

تتناول بقية المقالات في هذا القسم تنفيذ Angular للـ service workers تحديدًا.

<docs-pill-row>
  <docs-pill href="ecosystem/service-workers/config" title="ملف الإعداد"/>
  <docs-pill href="ecosystem/service-workers/communications" title="التواصل مع الـ service worker"/>
  <docs-pill href="ecosystem/service-workers/push-notifications" title="الإشعارات الفورية"/>
  <docs-pill href="ecosystem/service-workers/devops" title="عمليات DevOps للـ service worker"/>
  <docs-pill href="ecosystem/service-workers/app-shell" title="نمط هيكل التطبيق"/>
</docs-pill-row>

لمزيد من المعلومات عن الـ service workers عمومًا، راجع [Service Workers: an Introduction](https://developers.google.com/web/fundamentals/primers/service-workers).

ولمزيد من المعلومات عن دعم المتصفحات، راجع قسم [دعم المتصفحات](https://developers.google.com/web/fundamentals/primers/service-workers/#browser_support) في [Service Workers: an Introduction](https://developers.google.com/web/fundamentals/primers/service-workers)، ومقالة Jake Archibald بعنوان [Is Serviceworker ready?](https://jakearchibald.github.io/isserviceworkerready)، وموقع [Can I Use](https://caniuse.com/serviceworkers).

للاطلاع على توصيات وأمثلة إضافية، راجع:

<docs-pill-row>
  <docs-pill href="https://web.dev/precaching-with-the-angular-service-worker" title="الـ precaching باستخدام الـ service worker في Angular"/>
  <docs-pill href="https://web.dev/creating-pwa-with-angular-cli" title="إنشاء PWA باستخدام Angular CLI"/>
</docs-pill-row>

## الخطوة التالية {#next-step}

للبدء في استخدام الـ service workers في Angular، راجع [البدء مع الـ service workers](ecosystem/service-workers/getting-started).
