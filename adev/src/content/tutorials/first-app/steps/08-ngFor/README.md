# استخدم @for لسرد الكائنات في الـ component

يوضح هذا الدرس التعليمي كيفية استخدام كتلة `@for` في templates Angular لعرض البيانات المتكررة ديناميكيًا في الـ template.

<docs-video src="https://www.youtube.com/embed/eM3zi_n7lNs?si=MIl5NcRxvcLjYt5f&amp;start=477"/>

NOTE: يعرض هذا الفيديو صياغة (syntax) أقدم، لكن المفاهيم الأساسية لا تزال صالحة.

## ما ستتعلمه {#what-youll-learn}

- ستكون قد أضفت مجموعة بيانات إلى التطبيق
- سيعرض تطبيقك قائمة بعناصر (element) من مجموعة البيانات الجديدة باستخدام `@for`

## نظرة مفاهيمية على `@for` {#conceptual-preview-of-for}

في Angular، تُعد `@for` نوعًا (type) محددًا من [كتل الـ control flow](/guide/templates/control-flow) يُستخدم لتكرار البيانات ديناميكيًا في الـ template. في JavaScript العادية تستخدم حلقة for، وتوفر `@for` وظيفة مشابهة للـ templates في Angular.

يمكنك استخدام `@for` للتكرار على المصفوفات (array) وحتى على القيم غير المتزامنة (asynchronous). في هذا الدرس، ستضيف مصفوفة بيانات جديدة للتكرار عليها.

للاطلاع على شرح أكثر تعمقًا، ارجع إلى دليل [الـ control flow](guide/templates/control-flow#repeat-content-with-the-for-block).

<docs-workflow>

<docs-step title="أضف بيانات المساكن إلى `Home` {#add-housing-data-to-the-home}">

لا يوجد في `Home` سوى موقع سكني واحد. في هذه الخطوة، ستضيف مصفوفة من إدخالات `HousingLocation`.

1. في `src/app/home/home.ts`، أزل الخاصية `housingLocation` من الصنف `Home`.
1. حدّث الصنف `Home` ليحتوي على خاصية باسم `housingLocationList`. حدّث الشيفرة لتطابق الشيفرة التالية:
   <docs-code language="angular-ts"  header="إضافة الخاصية housingLocationList في home.ts" path="adev/src/content/tutorials/first-app/steps/09-services/src/app/home/home.ts" visibleLines="[26,127]"/>

   IMPORTANT: لا تُزل الـ decorator `@Component`، فستحدّث تلك الشيفرة في خطوة قادمة.

</docs-step>

<docs-step title="حدّث الـ template `Home` لاستخدام `@for` {#update-the-home-template-to-use-for}">
أصبحت لدى التطبيق الآن مجموعة بيانات يمكنك استخدامها لعرض الإدخالات في المتصفح باستخدام كتلة `@for`.

1. حدّث وسم `<app-housing-location>` في شيفرة الـ template إلى ما يلي:
   <docs-code language="angular-ts"  header="إضافة @for إلى الـ template Home في home.ts" path="adev/src/content/tutorials/first-app/steps/09-services/src/app/home/home.ts" visibleLines="[15,19]"/>

   لاحظ أنه في الشيفرة `[housingLocation] = "housingLocation"` أصبحت القيمة `housingLocation` تشير الآن إلى المتغير (variable) المستخدم في كتلة `@for`. قبل هذا التغيير، كانت تشير إلى الخاصية (property) الموجودة في الصنف `Home`.

1. احفظ جميع التغييرات.

1. حدّث صفحة المتصفح وتأكد من أن التطبيق يعرض الآن شبكة من المواقع السكنية.

<section class="lightbox">
<img alt="إطار متصفح لتطبيق homes-app يعرض الشعار ومربع إدخال نص للتصفية وزر البحث وشبكة من بطاقات المواقع السكنية" src="assets/images/tutorials/first-app/homes-app-lesson-08-step-2.png">
</section>

</docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، استخدمت كتلة `@for` لتكرار البيانات ديناميكيًا في templates Angular. كما أضفت مصفوفة بيانات جديدة لاستخدامها في تطبيق Angular. يعرض التطبيق الآن قائمة من المواقع السكنية في المتصفح ديناميكيًا.

بدأ التطبيق يأخذ شكله، عمل رائع.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/templates/control-flow" title="كتل الـ control flow"/>
  <docs-pill href="guide/templates/control-flow#repeat-content-with-the-for-block" title="دليل @for"/>
  <docs-pill href="/api/core/@for" title="@for"/>
</docs-pill-row>
