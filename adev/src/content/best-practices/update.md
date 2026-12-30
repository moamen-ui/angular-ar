# إبقاء مشاريع Angular محدَّثة

مثل الويب ومنظومته بأكملها، يتحسن Angular باستمرار.
يوازن Angular بين التحسين المستمر والتركيز القوي على الاستقرار وجعل التحديثات سهلة ومباشرة.
يتيح لك إبقاء تطبيق Angular محدَّثًا الاستفادة من أحدث الميزات المتقدمة، إضافةً إلى التحسينات وإصلاحات الأخطاء.

يحتوي هذا المستند على معلومات وموارد تساعدك على إبقاء تطبيقات Angular ومكتباتها محدَّثة.

لمعلومات عن سياسة الإصدارات وممارساتنا — بما فيها ممارسات الدعم والإهمال (deprecation)، وكذلك جدول الإصدارات — راجع [إصدارات Angular وإطلاقها](reference/releases 'إصدارات Angular وإطلاقها').

HELPFUL: إذا كنت تستخدم AngularJS حاليًا، فراجع [الترقية من AngularJS](https://angular.io/guide/upgrade 'الترقية من AngularJS').
_AngularJS_ هو الاسم المستخدم لكل إصدارات v1.x من Angular.

## تلقي إشعارات بالإصدارات الجديدة {#getting-notified-of-new-releases}

لتلقي إشعار عند توفر إصدارات جديدة، تابع [@angular](https://x.com/angular '@angular على X') على X (تويتر سابقًا) أو اشترك في [مدونة Angular](https://blog.angular.dev 'مدونة Angular').

## التعرف على الميزات الجديدة {#learning-about-new-features}

ما الجديد؟ وما الذي تغيّر؟ ننشر أهم ما تحتاج إلى معرفته في مدونة Angular ضمن [إعلانات الإصدارات](https://blog.angular.dev/ 'مدونة Angular - إعلانات الإصدارات').

لمراجعة قائمة كاملة بالتغييرات، منظمة حسب الإصدار، راجع [سجل تغييرات Angular](https://github.com/angular/angular/blob/main/CHANGELOG.md 'سجل تغييرات Angular').

## التحقق من إصدار Angular لديك {#checking-your-version-of-angular}

للتحقق من إصدار Angular في تطبيقك، استخدم الأمر `ng version` من داخل مجلد مشروعك.

## معرفة الإصدار الحالي من Angular {#finding-the-current-version-of-angular}

يظهر أحدث إصدار مستقر من Angular [على npm](https://www.npmjs.com/package/@angular/core 'Angular على npm') تحت "Version". على سبيل المثال، `16.2.4`.

يمكنك أيضًا معرفة أحدث إصدار من Angular باستخدام أمر CLI [`ng update`](cli/update).
افتراضيًا، يسرد [`ng update`](cli/update) (دون وسائط (argument) إضافية) التحديثات المتاحة لك.

## تحديث بيئتك وتطبيقاتك {#updating-your-environment-and-apps}

لجعل التحديث غير معقد، نوفر تعليمات كاملة في [دليل تحديث Angular](update-guide) التفاعلي.

يقدم دليل تحديث Angular تعليمات تحديث مخصصة، بناءً على الإصدار الحالي والإصدار المستهدف اللذين تحددهما.
ويتضمن مسارات تحديث أساسية ومتقدمة تناسب مدى تعقيد تطبيقاتك.
ويتضمن أيضًا معلومات استكشاف الأخطاء وإصلاحها وأي تغييرات يدوية موصى بها لمساعدتك على تحقيق أقصى استفادة من الإصدار الجديد.

للتحديثات البسيطة، أمر CLI [`ng update`](cli/update) هو كل ما تحتاجه.
دون وسائط (argument) إضافية، يسرد [`ng update`](cli/update) التحديثات المتاحة لك ويقدم خطوات موصى بها لتحديث تطبيقك إلى أحدث إصدار.

يصف [إصدارات Angular وإطلاقها](reference/releases#angular-versioning 'ممارسات إطلاق Angular، الإصدارات') مستوى التغيير الذي يمكنك توقعه استنادًا إلى رقم إصدار كل إطلاق.
ويصف أيضًا مسارات التحديث المدعومة.

## ملخص الموارد {#resource-summary}

- إعلانات الإصدارات:
  [مدونة Angular - إعلانات الإصدارات](https://blog.angular.dev/ 'إعلانات مدونة Angular عن الإصدارات الأخيرة')

- تفاصيل الإصدارات:
  [سجل تغييرات Angular](https://github.com/angular/angular/blob/main/CHANGELOG.md 'سجل تغييرات Angular')

- تعليمات التحديث:
  [دليل تحديث Angular](update-guide)

- مرجع أمر التحديث:
  [مرجع أمر `ng update` في Angular CLI](cli/update)

- ممارسات الإصدارات والإطلاق والدعم والإهمال (deprecation):
  [إصدارات Angular وإطلاقها](reference/releases 'إصدارات Angular وإطلاقها')
