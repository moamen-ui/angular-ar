# إضافة الاتصال عبر HTTP إلى تطبيقك

يوضح هذا الدرس التعليمي كيفية دمج HTTP والـ API في تطبيقك.

حتى هذه النقطة كان تطبيقك يقرأ البيانات من مصفوفة (array) ثابتة في service من Angular. الخطوة التالية هي استخدام خادم (server) JSON سيتصل به تطبيقك عبر HTTP. سيحاكي طلب (request) HTTP تجربة العمل مع بيانات قادمة من خادم.

<docs-video src="https://www.youtube.com/embed/5K10oYJ5Y-E?si=TiuNKx_teR9baO7k"/>

IMPORTANT: نوصي باستخدام بيئتك المحلية لهذه الخطوة من الدرس التعليمي.

## ما ستتعلمه {#what-youll-learn}

سيستخدم تطبيقك بيانات من خادم (server) JSON

<docs-workflow>

<docs-step title="اضبط خادم JSON {#configure-the-json-server}">
JSON Server أداة مفتوحة المصدر تُستخدم لإنشاء REST APIs من نوع mock. ستستخدمها لتقديم بيانات المواقع السكنية المخزنة حاليًا في الـ housing service.

1. ثبّت `json-server` من npm باستخدام الأمر التالي.

   ```bash
   npm install -g json-server
   ```

1. في المجلد الجذر لمشروعك، أنشئ ملفًا باسم `db.json`. هنا ستخزن البيانات الخاصة بـ `json-server`.

1. افتح `db.json` وانسخ الشيفرة التالية إلى الملف

   ```json
   {
     "locations": [
       {
         "id": 0,
         "name": "Acme Fresh Start Housing",
         "city": "Chicago",
         "state": "IL",
         "photo": "https://angular.dev/assets/images/tutorials/common/bernard-hermant-CLKGGwIBTaY-unsplash.jpg",
         "availableUnits": 4,
         "wifi": true,
         "laundry": true
       },
       {
         "id": 1,
         "name": "A113 Transitional Housing",
         "city": "Santa Monica",
         "state": "CA",
         "photo": "https://angular.dev/assets/images/tutorials/common/brandon-griggs-wR11KBaB86U-unsplash.jpg",
         "availableUnits": 0,
         "wifi": false,
         "laundry": true
       },
       {
         "id": 2,
         "name": "Warm Beds Housing Support",
         "city": "Juneau",
         "state": "AK",
         "photo": "https://angular.dev/assets/images/tutorials/common/i-do-nothing-but-love-lAyXdl1-Wmc-unsplash.jpg",
         "availableUnits": 1,
         "wifi": false,
         "laundry": false
       },
       {
         "id": 3,
         "name": "Homesteady Housing",
         "city": "Chicago",
         "state": "IL",
         "photo": "https://angular.dev/assets/images/tutorials/common/ian-macdonald-W8z6aiwfi1E-unsplash.jpg",
         "availableUnits": 1,
         "wifi": true,
         "laundry": false
       },
       {
         "id": 4,
         "name": "Happy Homes Group",
         "city": "Gary",
         "state": "IN",
         "photo": "https://angular.dev/assets/images/tutorials/common/krzysztof-hepner-978RAXoXnH4-unsplash.jpg",
         "availableUnits": 1,
         "wifi": true,
         "laundry": false
       },
       {
         "id": 5,
         "name": "Hopeful Apartment Group",
         "city": "Oakland",
         "state": "CA",
         "photo": "https://angular.dev/assets/images/tutorials/common/r-architecture-JvQ0Q5IkeMM-unsplash.jpg",
         "availableUnits": 2,
         "wifi": true,
         "laundry": true
       },
       {
         "id": 6,
         "name": "Seriously Safe Towns",
         "city": "Oakland",
         "state": "CA",
         "photo": "https://angular.dev/assets/images/tutorials/common/phil-hearing-IYfp2Ixe9nM-unsplash.jpg",
         "availableUnits": 5,
         "wifi": true,
         "laundry": true
       },
       {
         "id": 7,
         "name": "Hopeful Housing Solutions",
         "city": "Oakland",
         "state": "CA",
         "photo": "https://angular.dev/assets/images/tutorials/common/r-architecture-GGupkreKwxA-unsplash.jpg",
         "availableUnits": 2,
         "wifi": true,
         "laundry": true
       },
       {
         "id": 8,
         "name": "Seriously Safe Towns",
         "city": "Oakland",
         "state": "CA",
         "photo": "https://angular.dev/assets/images/tutorials/common/saru-robert-9rP3mxf8qWI-unsplash.jpg",
         "availableUnits": 10,
         "wifi": false,
         "laundry": false
       },
       {
         "id": 9,
         "name": "Capital Safe Towns",
         "city": "Portland",
         "state": "OR",
         "photo": "https://angular.dev/assets/images/tutorials/common/webaliser-_TPTXZd9mOo-unsplash.jpg",
         "availableUnits": 6,
         "wifi": true,
         "laundry": true
       }
     ]
   }
   ```

1. احفظ هذا الملف.

1. حان وقت اختبار إعداداتك. من سطر الأوامر، نفّذ الأوامر التالية في جذر مشروعك.

   ```bash
   json-server --watch db.json
   ```

1. في متصفح الويب، انتقل إلى `http://localhost:3000/locations` وتأكد من أن الاستجابة (response) تتضمن البيانات المخزنة في `db.json`.

إذا واجهت أي مشكلة في إعداداتك، فيمكنك العثور على مزيد من التفاصيل في [التوثيق الرسمي](https://www.npmjs.com/package/json-server).
</docs-step>

<docs-step title="حدّث الـ service لاستخدام خادم الويب بدلًا من المصفوفة المحلية {#update-service-to-use-web-server-instead-of-local-array}">
ضُبط مصدر البيانات، والخطوة التالية هي تحديث تطبيق الويب ليتصل به ويستخدم البيانات.

1.  في `src/app/housing-service.ts`، أجرِ التغييرات التالية:

1.  حدّث الشيفرة لإزالة الخاصية `housingLocationList` والمصفوفة (array) التي تحتوي على البيانات، وكذلك الخاصية `baseUrl`.

1.  أضف خاصية (property) نصية باسم `url` واضبط قيمتها على `'http://localhost:3000/locations'`

    <docs-code header="إضافة الخاصية url إلى housing-service.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src-final/app/housing-service.ts" visibleLines="[6]"/>

    ستؤدي هذه الشيفرة إلى أخطاء في بقية الملف، لأن باقي الشيفرة يعتمد على الخاصية `housingLocationList`. سنحدّث دوال (function) الـ service بعد ذلك.

1.  حدّث الدالة `getAllHousingLocations` لتستدعي خادم الويب الذي ضبطته.

     <docs-code header="تحديث الدالة getAllHousingLocations في housing-service.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src-final/app/housing-service.ts" visibleLines="[8,11]"/>

    تعتمد الشيفرة الآن على التنفيذ غير المتزامن (asynchronous) لإجراء طلب (request) **GET** عبر HTTP.

    HELPFUL: في هذا المثال، تستخدم الشيفرة `fetch`. لحالات الاستخدام الأكثر تقدمًا، فكّر في استخدام `HttpClient` الذي يوفره Angular.

1.  حدّث الدالة `getHousingLocationById` لتستدعي خادم الويب الذي ضبطته.

    HELPFUL: لاحظ أن عنوان URL في `fetch` يضيف الآن `id` بوصفه مقطعًا في المسار (`${this.url}/${id}`) لطلب الموقع الذي تطابق خاصيته `id` هذه القيمة.

     <docs-code header="تحديث الدالة getHousingLocationById في housing-service.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src-final/app/housing-service.ts" visibleLines="[13,17]"/>

1.  بعد اكتمال جميع التحديثات، يجب أن يطابق الـ service المحدّث الشيفرة التالية.

     <docs-code header="النسخة النهائية من housing-service.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src-final/app/housing-service.ts" visibleLines="[1,23]" />

</docs-step>

<docs-step title="حدّث الـ components لتستخدم استدعاءات غير متزامنة للـ housing service {#update-the-components-to-use-asynchronous-calls-to-the-housing-service}">
أصبح الخادم الآن يقرأ البيانات من طلب HTTP، لكن الـ components التي تعتمد على الـ service أصبحت تحتوي على أخطاء لأنها بُرمجت لاستخدام النسخة المتزامنة من الـ service.

1.  في `src/app/home/home.ts`، حدّث `constructor` ليستخدم النسخة غير المتزامنة الجديدة من الدالة `getAllHousingLocations`. ولأننا لم نستخدم الـ signals لحفظ الحالة (state)، عليك إشعار Angular بحدوث تغيير يتطلب مزامنة. استدعِ `this.changeDetectorRef.markForCheck()` للقيام بذلك.

      <docs-code header="تحديث constructor في home.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src-final/app/home/home.ts" visibleLines="[30,38]"/>

1.  في `src/app/details/details.ts`، حدّث `constructor` ليستخدم النسخة غير المتزامنة الجديدة من الدالة `getHousingLocationById`. وكما في السابق، يجب عليك أيضًا استدعاء `this.changeDetectorRef.markForCheck()` لإشعار Angular بالتغييرات.

      <docs-code header="تحديث constructor في details.ts" path="adev/src/content/tutorials/first-app/steps/14-http/src-final/app/details/details.ts" visibleLines="[60,66]"/>

1.  احفظ شيفرتك.

1.  افتح التطبيق في المتصفح وتأكد من أنه يعمل دون أي أخطاء.
    </docs-step>

</docs-workflow>

NOTE: يعتمد هذا الدرس على واجهة المتصفح البرمجية `fetch`. لدعم الـ interceptors، يرجى الرجوع إلى [توثيق الـ HTTP client](/guide/http)

SUMMARY: في هذا الدرس، استخدمت خادم ويب محليًا (`json-server`) ودوال service غير متزامنة لاسترجاع البيانات.

تهانينا! لقد أتممت هذا الدرس التعليمي بنجاح، وأنت جاهز لمواصلة رحلتك في بناء تطبيقات Angular أكثر تعقيدًا.

إذا رغبت في معرفة المزيد، ففكّر في إكمال بعض [الدروس التعليمية](tutorials) و[الأدلة](overview) الأخرى للمطورين في Angular.
