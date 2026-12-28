# عمليات الترحيل

تعرّف على كيفية ترحيل مشروع angular الحالي لديك إلى أحدث الميزات على نحو تدريجي.

<docs-card-container>
  <docs-card title="المكوّنات المستقلة" link="رحّل الآن" href="reference/migrations/standalone">
    توفّر المكوّنات (components) المستقلة (standalone) طريقة مبسّطة لبناء تطبيقات Angular. فهي تحدد تبعياتها (dependencies) مباشرة بدلًا من الحصول عليها عبر NgModules.
  </docs-card>
  <docs-card title="صياغة التحكم في التدفق" link="رحّل الآن" href="reference/migrations/control-flow">
    تتيح لك صياغة التحكم في التدفق المدمجة استخدام صياغة أكثر سلاسة، قريبة من JavaScript، مع تحقق أفضل من الأنواع. وهي تغني عن استيراد `CommonModule` لاستخدام وظائف مثل `*ngFor` و`*ngIf` و`*ngSwitch`.
  </docs-card>
  <docs-card title="الدالة inject()" link="رحّل الآن" href="reference/migrations/inject-function">
    توفّر دالة [`inject`](/api/core/inject) في Angular أنواعًا أكثر دقة وتوافقًا أفضل مع المزخرِفات (decorators) القياسية، مقارنةً بالحقن عبر الدالة البانية.
  </docs-card>
  <docs-card title="المسارات ذات التحميل الكسول" link="رحّل الآن" href="reference/migrations/route-lazy-loading">
    حوّل مسارات المكوّنات ذات التحميل الفوري إلى مسارات ذات تحميل كسول (lazy loading). ويتيح ذلك لعملية البناء تقسيم حزم الإنتاج إلى أجزاء أصغر، لتحميل قدر أقل من JavaScript عند التحميل الأولي للصفحة.
  </docs-card>
  <docs-card title="الواجهة `input()` الجديدة" link="رحّل الآن" href="reference/migrations/signal-inputs">
    حوّل حقول `@Input` الحالية إلى الواجهة البرمجية الجديدة لمُدخلات الإشارات (signals)، وقد أصبحت الآن جاهزة للإنتاج.
  </docs-card>
  <docs-card title="الدالة `output()` الجديدة" link="رحّل الآن" href="reference/migrations/outputs">
    حوّل الأحداث المخصصة الحالية المعرَّفة بـ `@Output` إلى الدالة output الجديدة، وقد أصبحت الآن جاهزة للإنتاج.
  </docs-card>
  <docs-card title="الاستعلامات بوصفها إشارات" link="رحّل الآن" href="reference/migrations/signal-queries">
    حوّل حقول الاستعلام الحالية المعتمدة على المزخرِفات إلى الواجهة البرمجية المحسّنة لاستعلامات الإشارات. وقد أصبحت الواجهة الآن جاهزة للإنتاج.
  </docs-card>
  <docs-card title="إزالة الاستيرادات غير المستخدمة" link="جرّبها الآن" href="reference/migrations/cleanup-unused-imports">
    أزل الاستيرادات غير المستخدمة في مشروعك.
  </docs-card>
  <docs-card title="الوسوم ذاتية الإغلاق" link="رحّل الآن" href="reference/migrations/self-closing-tags">
    حوّل قوالب المكوّنات لتستخدم الوسوم ذاتية الإغلاق حيثما أمكن.
  </docs-card>
  <docs-card title="من NgClass إلى ربط أصناف CSS" link="رحّل الآن" href="reference/migrations/ngclass-to-class">
      حوّل قوالب المكوّنات لتفضّل ربط أصناف CSS على موجّهات (directives) `NgClass` حيثما أمكن.
  </docs-card>
  <docs-card title="من NgStyle إلى ربط الأنماط" link="رحّل الآن" href="reference/migrations/ngstyle-to-style">
      حوّل قوالب المكوّنات لتفضّل ربط الأنماط على موجّهات `NgStyle` حيثما أمكن.
  </docs-card>
  <docs-card title="ترحيل RouterTestingModule" link="رحّل الآن" href="reference/migrations/router-testing-module-migration">
    حوّل استخدامات `RouterTestingModule` إلى `RouterModule` في إعدادات TestBed، وأضف `provideLocationMocks()` عند الحاجة.
  </docs-card>
  <docs-card title="من CommonModule إلى استيرادات مستقلة" link="رحّل الآن" href="reference/migrations/common-to-standalone">
    استبدل استيرادات `CommonModule` باستيرادات الموجّهات والأنابيب (pipes) المنفردة المستخدمة في القوالب حيثما أمكن.
  </docs-card>
  <docs-card title="من Injectable إلى Service" link="رحّل الآن" href="reference/migrations/injectable-to-service">
    حوّل أصناف `@Injectable` المؤهلة إلى المزخرِف `@Service`.
  </docs-card>
</docs-card-container>
