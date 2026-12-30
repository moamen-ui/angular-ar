# Angular CLI

Angular CLI أداة تعمل من سطر الأوامر، تتيح لك إنشاء هياكل تطبيقات Angular وتطويرها واختبارها ونشرها وصيانتها مباشرةً من صدفة الأوامر (command shell).

يُنشر Angular CLI على npm باسم الـ package `@angular/cli`، ويتضمن ملفًا تنفيذيًا اسمه `ng`. الأوامر التي تستدعي `ng` يستخدم Angular CLI.

<docs-callout title="جرّب Angular دون إعداد محلي">

إذا كنت جديدًا على Angular، فقد ترغب في البدء بصفحة [جرّبه الآن!](tutorials/learn-angular)، التي تعرّفك بأساسيات Angular من خلال تطبيق متجر إلكتروني بسيط جاهز يمكنك فحصه وتعديله.
يستفيد هذا الدرس التعليمي المستقل من بيئة [StackBlitz](https://stackblitz.com) التفاعلية للتطوير عبر الإنترنت.
لا تحتاج إلى إعداد بيئتك المحلية حتى تصبح جاهزًا.

</docs-callout>

<docs-card-container>
  <docs-card title="البدء" link="ابدأ الآن" href="tools/cli/setup-local">
    ثبّت Angular CLI لإنشاء أول تطبيق لك وبنائه.
  </docs-card>
  <docs-card title="مرجع الأوامر" link="اعرف المزيد" href="cli">
    اكتشف أوامر CLI التي تجعلك أكثر إنتاجية مع Angular.
  </docs-card>
  <docs-card title="Schematics" link="اعرف المزيد" href="tools/cli/schematics">
    أنشئ schematics وشغّلها لتوليد ملفات المصدر في تطبيقك وتعديلها تلقائيًا.
  </docs-card>
  <docs-card title="Builders" link="اعرف المزيد" href="tools/cli/cli-builder">
    أنشئ builders وشغّلها لإجراء تحويلات معقدة من الشيفرة المصدرية إلى مُخرجات البناء المولَّدة.
  </docs-card>
</docs-card-container>

## صياغة لغة أوامر CLI {#cli-command-language-syntax}

يتبع Angular CLI على وجه التقريب اصطلاحات Unix/POSIX في صياغة (syntax) الخيارات.

### الخيارات المنطقية {#boolean-options}

للخيارات المنطقية (boolean) صيغتان: `--this-option` تضبط خيار سطر الأوامر (flag) على `true`، و`--no-this-option` تضبطه على `false`.
يمكنك أيضًا استخدام `--this-option=false` أو `--this-option=true`.
إذا لم تُمرَّر أي من الصيغتين، يبقى الخيار على حالته الافتراضية، كما هو موضح في التوثيق المرجعي.

### خيارات المصفوفات {#array-options}

يمكن تمرير خيارات المصفوفات (array) بصيغتين: `--option value1 value2` أو `--option value1 --option value2`.

### خيارات المفتاح/القيمة {#key-value-options}

تتوقع بعض الخيارات مثل `--define` مصفوفة (array) من أزواج `key=value` بوصفها قيمًا لها.
وكما هي الحال في خيارات المصفوفات، يمكن تمرير خيارات المفتاح/القيمة بصيغتين:
`--define 'KEY_1="value1"' KEY_2=true` أو `--define 'KEY_1="value1"' --define KEY_2=true`.

### المسارات النسبية {#relative-paths}

يمكن إعطاء الخيارات التي تحدد ملفات على شكل مسارات مطلقة، أو مسارات نسبية إلى مجلد العمل الحالي، وهو عادةً جذر الـ workspace أو جذر المشروع.
