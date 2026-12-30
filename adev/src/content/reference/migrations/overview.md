# الـ migrations

تعرّف على كيفية الانتقال بمشروع angular الحالي لديك إلى أحدث الميزات على نحو تدريجي.

<docs-card-container>
  <docs-card title="الـ standalone components" link="رحّل الآن" href="reference/migrations/standalone">
    توفّر الـ standalone components طريقة مبسّطة لبناء تطبيقات Angular. فهي تحدد الـ dependencies الخاصة بها مباشرة بدلًا من الحصول عليها عبر NgModules.
  </docs-card>
  <docs-card title="صياغة الـ control flow" link="رحّل الآن" href="reference/migrations/control-flow">
    تتيح لك صياغة (syntax) الـ control flow المدمجة استخدام صياغة أكثر سلاسة، قريبة من JavaScript، مع تحقق أفضل من الأنواع (type). وهي تغني عن استيراد `CommonModule` لاستخدام وظائف مثل `*ngFor` و`*ngIf` و`*ngSwitch`.
  </docs-card>
  <docs-card title="الدالة inject()" link="رحّل الآن" href="reference/migrations/inject-function">
    توفّر دالة [`inject`](/api/core/inject) في Angular أنواعًا أكثر دقة وتوافقًا أفضل مع الـ decorators القياسية، مقارنةً بالحقن عبر الـ constructor.
  </docs-card>
  <docs-card title="الـ routes التي تُحمَّل بأسلوب lazy" link="رحّل الآن" href="reference/migrations/route-lazy-loading">
    حوّل الـ routes الخاصة بالـ components التي تُحمَّل بأسلوب eager إلى routes تُحمَّل بأسلوب lazy. ويتيح ذلك لعملية البناء تقسيم الـ bundles الخاصة بالإنتاج إلى أجزاء أصغر، لتحميل قدر أقل من JavaScript عند التحميل الأولي للصفحة.
  </docs-card>
  <docs-card title="الـ API الجديد `input()`" link="رحّل الآن" href="reference/migrations/signal-inputs">
    حوّل حقول `@Input` الحالية إلى الـ API الجديد للـ signal inputs، وقد أصبح الآن جاهزًا للإنتاج.
  </docs-card>
  <docs-card title="الدالة `output()` الجديدة" link="رحّل الآن" href="reference/migrations/outputs">
    حوّل الأحداث (event) المخصصة الحالية المعرَّفة بـ `@Output` إلى الدالة (function) output الجديدة، وقد أصبحت الآن جاهزة للإنتاج.
  </docs-card>
  <docs-card title="الـ queries بوصفها signals" link="رحّل الآن" href="reference/migrations/signal-queries">
    حوّل حقول الـ query الحالية المعتمدة على الـ decorators إلى الـ API المحسّن للـ signal queries. وقد أصبح الـ API الآن جاهزًا للإنتاج.
  </docs-card>
  <docs-card title="إزالة الاستيرادات غير المستخدمة" link="جرّبها الآن" href="reference/migrations/cleanup-unused-imports">
    أزل الاستيرادات غير المستخدمة في مشروعك.
  </docs-card>
  <docs-card title="الوسوم ذاتية الإغلاق" link="رحّل الآن" href="reference/migrations/self-closing-tags">
    حوّل الـ templates الخاصة بالـ components لتستخدم الوسوم ذاتية الإغلاق حيثما أمكن.
  </docs-card>
  <docs-card title="من NgClass إلى الـ class bindings" link="رحّل الآن" href="reference/migrations/ngclass-to-class">
      حوّل الـ templates الخاصة بالـ components لتفضّل الـ class bindings على الـ directives `NgClass` حيثما أمكن.
  </docs-card>
  <docs-card title="من NgStyle إلى الـ style bindings" link="رحّل الآن" href="reference/migrations/ngstyle-to-style">
      حوّل الـ templates الخاصة بالـ components لتفضّل الـ style bindings على الـ directives `NgStyle` حيثما أمكن.
  </docs-card>
  <docs-card title="الـ migration الخاص بـ RouterTestingModule" link="رحّل الآن" href="reference/migrations/router-testing-module-migration">
    حوّل استخدامات `RouterTestingModule` إلى `RouterModule` في إعدادات TestBed، وأضف `provideLocationMocks()` عند الحاجة.
  </docs-card>
  <docs-card title="من CommonModule إلى استيرادات standalone" link="رحّل الآن" href="reference/migrations/common-to-standalone">
    استبدل استيرادات `CommonModule` باستيرادات الـ directives والـ pipes المنفردة المستخدمة في الـ templates حيثما أمكن.
  </docs-card>
  <docs-card title="من Injectable إلى Service" link="رحّل الآن" href="reference/migrations/injectable-to-service">
    حوّل أصناف `@Injectable` المؤهلة إلى الـ decorator `@Service`.
  </docs-card>
</docs-card-container>
