# التواصل مع الـ service worker

تفعيل دعم الـ service worker لا يقتصر على تسجيل الـ service worker؛ بل يوفر أيضًا services يمكنك استخدامها للتفاعل مع الـ service worker والتحكم في الـ caching لتطبيقك.

## الـ service `SwUpdate` {#swupdate-service}

يتيح لك الـ service `SwUpdate` الوصول إلى أحداث (event) تشير إلى اكتشاف الـ service worker تحديثًا متاحًا لتطبيقك وتثبيته.

يدعم الـ service `SwUpdate` ثلاث عمليات منفصلة:

- تلقي تنبيهات عند _اكتشاف_ إصدار محدَّث على الخادم (server)، أو عندما يصبح _مثبَّتًا وجاهزًا_ للاستخدام محليًا، أو عند _فشل التثبيت_.
- الطلب من الـ service worker أن يتحقق من وجود تحديثات جديدة على الخادم.
- الطلب من الـ service worker أن يفعّل أحدث إصدار من التطبيق لعلامة التبويب الحالية.

### تحديثات الإصدار {#version-updates}

الخاصية `versionUpdates` من نوع `Observable` في `SwUpdate`، وتُصدر أربعة أنواع من الأحداث (event):

| أنواع الأحداث                    | التفاصيل                                                                                                                                                         |
| :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VersionDetectedEvent`           | يُصدَر عندما يكتشف الـ service worker إصدارًا جديدًا من التطبيق على الخادم ويوشك أن يبدأ تنزيله.                                                                        |
| `NoNewVersionDetectedEvent`      | يُصدَر عندما يتحقق الـ service worker من إصدار التطبيق على الخادم ولا يجد إصدارًا جديدًا.                                                                               |
| `VersionReadyEvent`              | يُصدَر عندما يتوفر إصدار جديد من التطبيق ليفعّله العملاء. ويمكن استخدامه لتنبيه المستخدم إلى توفر تحديث أو لمطالبته بإعادة تحميل الصفحة.                        |
| `VersionInstallationFailedEvent` | يُصدَر عندما يفشل تثبيت إصدار جديد. ويمكن استخدامه لأغراض التسجيل والمراقبة.                                                                                     |

<docs-code header="log-update.service.ts" path="adev/src/content/examples/service-worker-getting-started/src/app/log-update.service.ts" region="sw-update"/>

### التحقق من التحديثات {#checking-for-updates}

يمكنك أن تطلب من الـ service worker التحقق مما إذا كانت أي تحديثات قد نُشرت على الخادم (server).
يتحقق الـ service worker من التحديثات أثناء التهيئة ومع كل طلب (request) تنقّل، أي عندما ينتقل المستخدم من عنوان مختلف إلى تطبيقك.
ومع ذلك، قد تختار التحقق من التحديثات يدويًا إذا كان موقعك يتغير كثيرًا أو أردت أن تحدث التحديثات وفق جدول زمني.

افعل ذلك باستخدام الدالة `checkForUpdate()`:

<docs-code header="check-for-update.service.ts" path="adev/src/content/examples/service-worker-getting-started/src/app/check-for-update.service.ts"/>

تُرجع هذه الدالة (function) `Promise<boolean>` يشير إلى ما إذا كان هناك تحديث متاح للتفعيل.
قد يفشل التحقق، مما يؤدي إلى رفض `Promise`.

<docs-callout important title="الاستقرار وتسجيل الـ service worker">
لتجنب التأثير سلبًا في العرض الأولي للصفحة، ينتظر الـ service الخاص بالـ service worker في Angular افتراضيًا مدة تصل إلى 30 ثانية حتى يستقر التطبيق قبل تسجيل سكربت ServiceWorker.

إن الاستعلام المتكرر المستمر عن التحديثات، مثلًا باستخدام [setInterval()](https://developer.mozilla.org/docs/Web/API/WindowOrWorkerGlobalScope/setInterval) أو دالة [interval()](https://rxjs.dev/api/index/function/interval) في RxJS، يمنع التطبيق من الاستقرار، فلا يُسجَّل سكربت ServiceWorker في المتصفح إلا عند بلوغ الحد الأقصى البالغ 30 ثانية.

وينطبق هذا على أي نوع من الاستعلام المتكرر يقوم به تطبيقك.
راجع توثيق [isStable](api/core/ApplicationRef#isStable) لمزيد من المعلومات.

تجنب هذا التأخير بالانتظار أولًا حتى يستقر التطبيق، قبل البدء في الاستعلام المتكرر عن التحديثات، كما هو موضح في المثال السابق.
وبدلًا من ذلك، قد ترغب في تحديد [استراتيجية تسجيل](api/service-worker/SwRegistrationOptions#registrationStrategy) مختلفة لـ ServiceWorker.
</docs-callout>

### التحديث إلى أحدث إصدار {#updating-to-the-latest-version}

يمكنك تحديث علامة تبويب مفتوحة إلى أحدث إصدار بإعادة تحميل الصفحة حالما يصبح الإصدار الجديد جاهزًا.
ولتجنب مقاطعة تقدّم المستخدم، من المستحسن عمومًا أن تسأل المستخدم وتدعه يؤكد أنه لا مانع من إعادة تحميل الصفحة والتحديث إلى أحدث إصدار:

<docs-code header="prompt-update.service.ts" path="adev/src/content/examples/service-worker-getting-started/src/app/prompt-update.service.ts" region="sw-version-ready"/>

<docs-callout important title="أمان التحديث دون إعادة التحميل">
يؤدي استدعاء `activateUpdate()` إلى تحديث علامة التبويب إلى أحدث إصدار دون إعادة تحميل الصفحة، لكن هذا قد يعطّل التطبيق.

فقد يؤدي التحديث دون إعادة تحميل إلى عدم تطابق الإصدارات بين هيكل التطبيق (application shell) وموارد الصفحة الأخرى، مثل الأجزاء المحمّلة بأسلوب lazy، التي قد تتغير أسماء ملفاتها من إصدار إلى آخر.

لا تستخدم `activateUpdate()` إلا إذا كنت متأكدًا من أنه آمن لحالة استخدامك تحديدًا.
</docs-callout>

### معالجة حالة يتعذر التعافي منها {#handling-an-unrecoverable-state}

في بعض الحالات، قد يكون إصدار التطبيق الذي يستخدمه الـ service worker لخدمة عميل (client) ما في حالة (state) معطوبة لا يمكن التعافي منها دون إعادة تحميل الصفحة بالكامل.

على سبيل المثال، تخيّل السيناريو التالي:

1. يفتح أحد المستخدمين التطبيق أول مرة، ويحفظ الـ service worker أحدث إصدار من التطبيق في الـ cache.
   افترض أن أصول التطبيق المحفوظة في الـ cache تشمل `index.html` و`main.<main-hash-1>.js` و`lazy-chunk.<lazy-hash-1>.js`.

1. يغلق المستخدم التطبيق ولا يفتحه لفترة.
1. بعد مدة، يُنشر إصدار جديد من التطبيق على الخادم (server).
   يتضمن هذا الإصدار الأحدث الملفات `index.html` و`main.<main-hash-2>.js` و`lazy-chunk.<lazy-hash-2>.js`.

IMPORTANT: قيم التجزئة مختلفة الآن، لأن محتوى الملفات تغير. ولم يعد الإصدار القديم متاحًا على الخادم.

1. في هذه الأثناء، يقرر متصفح المستخدم إخلاء `lazy-chunk.<lazy-hash-1>.js` من الـ cache.
   فقد تقرر المتصفحات إخلاء موارد محددة (أو جميع الموارد) من الـ cache لاستعادة مساحة على القرص.

1. يفتح المستخدم التطبيق من جديد.
   يقدّم الـ service worker أحدث إصدار معروف له في هذه اللحظة، أي الإصدار القديم (`index.html` و`main.<main-hash-1>.js`).

1. في وقت لاحق، يطلب التطبيق الـ bundle المحمّل بأسلوب lazy، `lazy-chunk.<lazy-hash-1>.js`.
1. لا يستطيع الـ service worker العثور على الأصل في الـ cache (تذكّر أن المتصفح أخلاه).
   ولا يستطيع أيضًا جلبه من الخادم (لأن الخادم لم يعد لديه الآن سوى `lazy-chunk.<lazy-hash-2>.js` من الإصدار الأحدث).

في السيناريو السابق، لا يستطيع الـ service worker تقديم أصل يكون في العادة محفوظًا في الـ cache.
فذلك الإصدار المحدد من التطبيق معطوب، ولا سبيل إلى إصلاح حالة العميل دون إعادة تحميل الصفحة.
وفي مثل هذه الحالات، ينبّه الـ service worker العميل بإرسال حدث (event) `UnrecoverableStateEvent`.
اعمل subscribe في `SwUpdate#unrecoverable` لتتلقى التنبيه وتعالج هذه الأخطاء.

<docs-code header="handle-unrecoverable-state.service.ts" path="adev/src/content/examples/service-worker-getting-started/src/app/handle-unrecoverable-state.service.ts" region="sw-unrecoverable-state"/>

## المزيد عن الـ service workers في Angular {#more-on-angular-service-workers}

قد تهمك أيضًا المواضيع التالية:

<docs-pill-row>
  <docs-pill href="ecosystem/service-workers/push-notifications" title="الإشعارات الفورية"/>
  <docs-pill href="ecosystem/service-workers/devops" title="عمليات DevOps للـ service worker"/>
</docs-pill-row>
