# خدمات Angular

يوضح هذا الدرس التعليمي كيفية إنشاء خدمة (service) في Angular واستخدام حقن التبعيات (dependency injection) لتضمينها في تطبيقك.

<docs-video src="https://www.youtube.com/embed/-jRxG84AzCI?si=rieGfJawp9xJ00Sz"/>

## ما ستتعلمه {#what-youll-learn}

سيحتوي تطبيقك على خدمة تقرأ بيانات محلية ثابتة وتقدمها إلى تطبيقك.
في درس لاحق، ستحدّث الخدمة لتجلب البيانات من خدمة ويب.

## نظرة مفاهيمية على الخدمات {#conceptual-preview-of-services}

يقدم هذا الدرس التعليمي خدمات Angular وحقن التبعيات.

### خدمات Angular {#angular-services}

توفر لك _خدمات Angular_ طريقة لفصل بيانات تطبيق Angular ودواله التي يمكن أن تستخدمها مكوّنات (components) متعددة في تطبيقك.
ولكي تستخدم مكوّنات متعددة خدمة ما، يجب أن تكون الخدمة _قابلة للحقن_.
تصبح الخدمات القابلة للحقن التي يستخدمها مكوّن ما تبعيات (dependencies) لذلك المكوّن.
يعتمد المكوّن على تلك الخدمات ولا يمكنه العمل دونها.

### حقن التبعيات {#dependency-injection}

_حقن التبعيات_ هو الآلية التي تدير تبعيات مكوّنات التطبيق والخدمات التي يمكن للمكوّنات الأخرى استخدامها.

<docs-workflow>

<docs-step title="أنشئ خدمة جديدة لتطبيقك {#create-a-new-service-for-your-app}">
تنشئ هذه الخطوة خدمة قابلة للحقن لتطبيقك.

في لوحة **Terminal** في بيئة التطوير (IDE) لديك:

1. في مجلد مشروعك، انتقل إلى المجلد `first-app`.
1. في المجلد `first-app`، نفّذ هذا الأمر لإنشاء الخدمة الجديدة.

   ```shell
   ng generate service housingService --skip-tests
   ```

1. نفّذ `ng serve` لبناء التطبيق وتشغيله على `http://localhost:4200`.
1. تأكد من أن التطبيق يُبنى دون أخطاء.
   صحّح أي أخطاء قبل أن تنتقل إلى الخطوة التالية.
   </docs-step>

<docs-step title="أضف بيانات ثابتة إلى الخدمة الجديدة {#add-static-data-to-the-new-service}">
تضيف هذه الخطوة بعض البيانات النموذجية إلى خدمتك الجديدة.
في درس لاحق، ستستبدل البيانات الثابتة بواجهة ويب لجلب البيانات كما قد تفعل في تطبيق حقيقي.
أما الآن، فتستخدم الخدمة الجديدة في تطبيقك البيانات التي أُنشئت حتى الآن محليًا في `Home`.

في لوحة **Edit** في بيئة التطوير لديك:

1. في `src/app/home/home.ts`، انسخ من `Home` المتغير `baseUrl` والمتغير `housingLocationList` مع قيمته من نوع المصفوفة.
1. في `src/app/housing-service.ts`:
   1. داخل الصنف `HousingService`، الصق المتغيرات التي نسختها من `Home` في الخطوة السابقة.
   1. داخل الصنف `HousingService`، الصق هذه الدوال بعد البيانات التي نسختها للتو.
      تتيح هذه الدوال للتبعيات الوصول إلى بيانات الخدمة.

      <docs-code header="دوال الخدمة في src/app/housing-service.ts" path="adev/src/content/tutorials/first-app/steps/10-routing/src/app/housing-service.ts" visibleLines="[111,117]"/>

      ستحتاج إلى هذه الدوال في درس قادم. يكفي الآن أن تفهم أن هذه الدوال تُرجع إما `HousingLocation` محددًا حسب id أو القائمة كاملة.

   1. أضف استيرادًا على مستوى الملف لـ `HousingLocation`.

      <docs-code header="استيراد النوع HousingLocation في src/app/housing-service.ts" path="adev/src/content/tutorials/first-app/steps/10-routing/src/app/housing-service.ts" visibleLines="[2]"/>

1. تأكد من أن التطبيق يُبنى دون أخطاء.
   صحّح أي أخطاء قبل أن تنتقل إلى الخطوة التالية.
   </docs-step>

<docs-step title="احقن الخدمة الجديدة في `Home` {#inject-the-new-service-into-home}">
تحقن هذه الخطوة الخدمة الجديدة في `Home` ضمن تطبيقك حتى يتمكن من قراءة بيانات التطبيق من خدمة.
في درس لاحق، ستستبدل البيانات الثابتة بمصدر بيانات حي لجلب البيانات كما قد تفعل في تطبيق حقيقي.

في لوحة **Edit** في بيئة التطوير لديك، في `src/app/home/home.ts`:

1.  في أعلى `src/app/home/home.ts`، أضف `inject` إلى العناصر المستوردة من `@angular/core`. سيؤدي هذا إلى استيراد الدالة `inject` إلى الصنف `Home`.

      <docs-code language="angular-ts" header="تحديث src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/10-routing/src/app/home/home.ts" visibleLines="[1]"/>

1.  أضف استيرادًا جديدًا على مستوى الملف لـ `HousingService`:

      <docs-code language="angular-ts" header="إضافة الاستيراد إلى src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/10-routing/src/app/home/home.ts" visibleLines="[4]"/>

1.  من `Home`، احذف المتغير `baseUrl`، واحذف إدخالات المصفوفة `housingLocationList`، وأسند إلى `housingLocationList` قيمة مصفوفة فارغة (`[]`). بعد بضع خطوات ستحدّث الشيفرة لسحب البيانات من `HousingService`.

1.  في `Home`، أضف الشيفرة التالية لحقن الخدمة الجديدة وتهيئة بيانات التطبيق. `constructor` هو أول دالة تُنفَّذ عند إنشاء هذا المكوّن. ستُسند الشيفرة الموجودة في `constructor` إلى `housingLocationList` القيمة المُرجَعة من استدعاء `getAllHousingLocations`.

      <docs-code language="angular-ts" header="تهيئة البيانات من الخدمة في src/app/home/home.ts" path="adev/src/content/tutorials/first-app/steps/10-routing/src/app/home/home.ts" visibleLines="[23,30]"/>

1.  احفظ التغييرات في `src/app/home/home.ts` وتأكد من أن تطبيقك يُبنى دون أخطاء.
    صحّح أي أخطاء قبل أن تنتقل إلى الخطوة التالية.
    </docs-step>

</docs-workflow>

SUMMARY: في هذا الدرس، أضفت خدمة Angular إلى تطبيقك وحقنتها في الصنف `Home`.
وهذا يفصل طريقة حصول تطبيقك على بياناته.
في الوقت الحالي، تحصل الخدمة الجديدة على بياناتها من مصفوفة بيانات ثابتة.
في درس لاحق، ستعيد هيكلة الخدمة لتحصل على بياناتها من نقطة نهاية واجهة برمجية.

لمزيد من المعلومات حول الموضوعات التي يغطيها هذا الدرس، تفضل بزيارة:

<docs-pill-row>
  <docs-pill href="guide/di/creating-and-using-services" title="إنشاء خدمة قابلة للحقن"/>
  <docs-pill href="guide/di" title="حقن التبعيات في Angular"/>
  <docs-pill href="cli/generate/service" title="ng generate service"/>
  <docs-pill href="cli/generate" title="ng generate"/>
</docs-pill-row>
