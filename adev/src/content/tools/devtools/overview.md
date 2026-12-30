# نظرة عامة على DevTools

Angular DevTools هي إضافة للمتصفح توفر إمكانيات تصحيح أخطاء تطبيقات Angular وتحليل أدائها.

<docs-video src="https://www.youtube.com/embed/bavWOHZM6zE"/>

ثبّت Angular DevTools من [Chrome Web Store](https://chrome.google.com/webstore/detail/angular-developer-tools/ienfalfjdbdpebioblfackkekamfmbnh) أو من [Firefox Addons](https://addons.mozilla.org/firefox/addon/angular-devtools/).

يمكنك فتح أدوات المطور في Chrome أو Firefox على أي صفحة ويب بالضغط على <kbd>F12</kbd> أو <kbd><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd></kbd> (في Windows أو Linux)، و<kbd><kbd>Fn</kbd>+<kbd>F12</kbd></kbd> أو <kbd><kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>I</kbd></kbd> (في Mac).
بمجرد فتح أدوات المطور في المتصفح وتثبيت Angular DevTools، يمكنك العثور عليها تحت تبويب "Angular".

HELPFUL: صفحة التبويب الجديد في Chrome لا تشغّل الإضافات المثبتة، لذا لن يظهر تبويب Angular في أدوات المطور. زر أي صفحة أخرى لرؤيته.

<img src="assets/images/guide/devtools/devtools.png" alt="نظرة عامة على Angular DevTools تعرض شجرة الـ components لتطبيق.">

## افتح تطبيقك {#open-your-application}

عند فتح الإضافة، سترى أربعة تبويبات إضافية:

| التبويبات                                 | التفاصيل                                                                                            |
| :---------------------------------------- | :-------------------------------------------------------------------------------------------------- |
| [Components](tools/devtools/component)    | يتيح لك استكشاف الـ components والـ directives في تطبيقك ومعاينة حالتها (state) أو تعديلها. |
| [Profiler](tools/devtools/profiler)       | يتيح لك تحليل أداء تطبيقك وفهم موضع عنق الزجاجة في الأداء أثناء تنفيذ الـ change detection.                |
| [Injector Tree](tools/devtools/injectors) | يتيح لك عرض التسلسل الهرمي للـ environment injectors والـ element injectors بصريًا                                   |
| [Router Tree](tools/devtools/router)      | يتيح لك عرض شجرة الـ routing في تطبيقك بصريًا.                                                             |

يظهر أيضًا تبويب `Transfer State` عندما يستخدم التطبيق الـ hydration.

HELPFUL: إذا كنت تستخدم متصفحًا مبنيًا على Chromium، فقد يهمك [التكامل مع لوحة الأداء](/best-practices/profiling-with-chrome-devtools).

<img src="assets/images/guide/devtools/devtools-tabs.png" alt="لقطة شاشة لأعلى Angular DevTools توضح تبويبين في الزاوية العلوية اليسرى، أحدهما بعنوان 'Components' والآخر بعنوان 'Profiler'.">

في الزاوية العلوية اليمنى من Angular DevTools ستجد زر المعلومات الذي يفتح نافذة منبثقة.
تحتوي نافذة المعلومات المنبثقة، من بين أمور أخرى، على إصدار Angular الذي يعمل على الصفحة وكذلك إصدار DevTools.

### لم يُكتشف تطبيق Angular {#angular-application-not-detected}

إذا رأيت رسالة الخطأ "Angular application not detected" عند فتح Angular DevTools، فهذا يعني أنه لا يستطيع التواصل مع تطبيق Angular في الصفحة.
السبب الأكثر شيوعًا لذلك هو أن صفحة الويب التي تفحصها لا تحتوي على تطبيق Angular.
تحقق جيدًا من أنك تفحص صفحة الويب الصحيحة وأن تطبيق Angular يعمل.

### اكتشفنا تطبيقًا مبنيًا بإعداد الإنتاج {#we-detected-an-application-built-with-production-configuration}

إذا رأيت رسالة الخطأ "We detected an application built with production configuration. Angular DevTools only supports development builds."، فهذا يعني أنه عُثر على تطبيق Angular في الصفحة، لكن تصريفه (compile) جرى مع تحسينات الإنتاج.
عند التصريف للإنتاج، يزيل Angular CLI ميزات تصحيح أخطاء متنوعة لتقليل حجم JavaScript في الصفحة وتحسين الأداء. ويشمل ذلك الميزات اللازمة للتواصل مع DevTools.

لتشغيل DevTools، يلزمك تصريف تطبيقك مع تعطيل التحسينات. ويفعل `ng serve` ذلك افتراضيًا.
إذا احتجت إلى تصحيح أخطاء تطبيق منشور، فعطّل التحسينات في البناء باستخدام [خيار الإعداد `optimization`](reference/configs/workspace-config#optimization-configuration) (`{"optimization": false}`).
