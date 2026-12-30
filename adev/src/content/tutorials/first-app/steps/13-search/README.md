# إضافة ميزة البحث إلى تطبيقك

يوضح هذا الدرس التعليمي كيفية إضافة وظيفة بحث إلى تطبيق Angular الخاص بك.

سيتيح التطبيق للمستخدمين البحث في البيانات التي يقدمها تطبيقك وعرض النتائج المطابقة للعبارة المُدخلة فقط.

<docs-video src="https://www.youtube.com/embed/5K10oYJ5Y-E?si=TiuNKx_teR9baO7k&amp;start=457"/>

IMPORTANT: نوصي باستخدام بيئتك المحلية لهذه الخطوة من الدرس التعليمي.

## ما ستتعلمه {#what-youll-learn}

- سيستخدم تطبيقك بيانات من نموذج للبحث عن المواقع السكنية المطابقة
- سيعرض تطبيقك المواقع السكنية المطابقة فقط

<docs-workflow>

<docs-step title="حدّث خصائص الـ home component {#update-the-home-component-properties}">
في هذه الخطوة، ستحدّث الصنف `Home` لتخزين البيانات في خاصية (property) جديدة من نوع مصفوفة (array) ستستخدمها للتصفية.

1. في `src/app/home/home.ts`، أضف إلى الصنف (class) خاصية جديدة باسم `filteredLocationList`.

   <docs-code header="إضافة الخاصية filteredLocationList في home.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src/app/home/home.ts" visibleLines="[28]"/>

   تحتفظ `filteredLocationList` بالقيم التي تطابق معايير البحث التي أدخلها المستخدم.

1. يجب أن تحتوي `filteredLocationList` افتراضيًا على المجموعة الكاملة من قيم المواقع السكنية عند تحميل الصفحة. حدّث `constructor` الخاص بـ `Home` لتعيين القيمة.

   <docs-code header="تعيين قيمة filteredLocationList" path="adev/src/content/tutorials/first-app/steps/14-http/src/app/home/home.ts" visibleLines="[30,33]"/>

</docs-step>

<docs-step title="حدّث الـ template الخاص بالـ home component {#update-the-home-component-template}">
يحتوي `Home` بالفعل على حقل إدخال ستستخدمه لالتقاط ما يُدخله المستخدم. سيُستخدم ذلك النص لتصفية النتائج.

1. حدّث الـ template في `Home` ليتضمن template variable في العنصر `input` باسم `#filter`.

   <docs-code language="angular-ts" header="إضافة template variable إلى عنصر input في HTML ضمن home.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src/app/home/home.ts" visibleLines="[12]"/>
   يستخدم هذا المثال [الـ template reference variable](guide/templates) للوصول إلى العنصر `input` بوصفه قيمة له.

1. بعد ذلك، حدّث الـ template الخاص بالـ component لإرفاق معالج حدث (event handler) بالزر "Search".

   <docs-code language="angular-ts" header="ربط حدث النقر على الزر بدالة في home.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src/app/home/home.ts" visibleLines="[13]"/>

   من خلال الربط بالحدث `click` على العنصر `button`، يصبح بإمكانك استدعاء الدالة `filterResults`. وسيط (argument) الدالة (function) هو الخاصية `value` للـ template variable `filter`. وتحديدًا، هو الخاصية `.value` للعنصر `input` في HTML.

1. التحديث الأخير في الـ template يخص الـ directive `@for`. حدّث `@for` ليمرّ على قيم المصفوفة `filteredLocationList`.

   <docs-code language="angular-ts" header="تحديث الـ template directive @for في home.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src/app/home/home.ts" visibleLines="[17,19]"/>

</docs-step>

<docs-step title="نفّذ دالة معالج الحدث {#implement-the-event-handler-function}">
حُدِّث الـ template ليربط الدالة `filterResults` بالحدث `click`. مهمتك التالية هي تنفيذ الدالة `filterResults` في الصنف `Home`.

1.  حدّث الصنف `Home` ليتضمن تنفيذ الدالة `filterResults`.

    <docs-code header="إضافة تنفيذ الدالة filterResults" path="adev/src/content/tutorials/first-app/steps/14-http/src/app/home/home.ts" visibleLines="[35,44]"/>

    تستخدم هذه الدالة الدالة `filter` الخاصة بـ `Array` لمقارنة قيمة المعامل `text` بالخاصية `housingLocation.city`. يمكنك تحديث هذه الدالة لتطابق أي خاصية أو عدة خصائص، كتمرين ممتع.

1.  احفظ شيفرتك.

1.  حدّث صفحة المتصفح وتأكد من أنك تستطيع البحث في بيانات المواقع السكنية حسب المدينة عند النقر على الزر "Search" بعد إدخال نص.

       <img alt="نتائج بحث مصفّاة بناءً على إدخال المستخدم" src="assets/images/tutorials/first-app/homes-app-lesson-13-step-3.png">

    </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، استخدمت الـ template variables للتفاعل مع قيم الـ template، وأضفت وظيفة البحث باستخدام الـ event binding ودوال المصفوفات.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/templates" title="الـ template variables"/>
  <docs-pill href="guide/templates/event-listeners" title="معالجة الأحداث"/>
</docs-pill-row>
