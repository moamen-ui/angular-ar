# إنشاء مطابقات مخصصة للـ routes

يدعم الـ router في Angular استراتيجية مطابقة قوية يمكنك استخدامها لمساعدة المستخدمين على التنقل في تطبيقك.
وتدعم استراتيجية المطابقة هذه الـ routes الثابتة، والـ routes المتغيرة ذات المعاملات (parameters)، والـ routes ذات محرف البدل (wildcard)، وغيرها.
كما يمكنك بناء مطابقة أنماط مخصصة خاصة بك للحالات التي تكون فيها عناوين URL أكثر تعقيدًا.

في هذا الدرس التعليمي، ستبني route matcher مخصصًا باستخدام `UrlMatcher` من Angular.
يبحث هذا المطابِق في عنوان URL عن معرّف حساب على X (Twitter سابقًا).

## الأهداف {#objectives}

تنفيذ `UrlMatcher` الخاص بـ Angular لإنشاء route matcher مخصص.

## إنشاء تطبيق نموذجي {#create-a-sample-application}

باستخدام Angular CLI، أنشئ تطبيقًا جديدًا باسم _angular-custom-route-match_.
وإضافةً إلى إطار تطبيق Angular الافتراضي، ستنشئ أيضًا component باسم _profile_.

1. أنشئ مشروع Angular جديدًا باسم _angular-custom-route-match_.

   ```shell
   ng new angular-custom-route-match
   ```

   عندما يظهر لك السؤال `Would you like to add Angular routing?`، اختر `Y`.

   وعندما يظهر لك السؤال `Which stylesheet format would you like to use?`، اختر `CSS`.

   بعد لحظات قليلة، يصبح المشروع الجديد `angular-custom-route-match` جاهزًا.

1. من الطرفية، انتقل إلى المجلد `angular-custom-route-match`.
1. أنشئ component باسم _profile_.

   ```shell
   ng generate component profile
   ```

1. في محرر الشيفرة، حدد موقع الملف `profile.html` وضع شيفرة HTML التالية مكان المحتوى المؤقت فيه.

   <docs-code header="profile.html" path="adev/src/content/examples/routing-with-urlmatcher/src/app/profile/profile.html"/>

1. في محرر الشيفرة، حدد موقع الملف `app.html` وضع شيفرة HTML التالية مكان المحتوى المؤقت فيه.

   <docs-code header="app.html" path="adev/src/content/examples/routing-with-urlmatcher/src/app/app.html"/>

## إعداد الـ routes في تطبيقك {#configure-your-routes-for-your-application}

بعد أن أصبح إطار تطبيقك جاهزًا، تحتاج بعد ذلك إلى إضافة إمكانيات الـ routing إلى الملف `app.config.ts`.
وضمن هذه العملية، ستنشئ مطابِق URL مخصصًا يبحث في العنوان عن معرّف حساب على X.
ويُعرَف هذا المعرّف بالرمز `@` الذي يسبقه.

1. في محرر الشيفرة، افتح الملف `app.config.ts`.
1. أضف عبارة `import` لكل من `provideRouter` و`withComponentInputBinding` من Angular، وكذلك لـ routes التطبيق.

   ```ts
   import {provideRouter, withComponentInputBinding} from '@angular/router';

   import {routes} from './app.routes';
   ```

1. في مصفوفة (array) الـ providers، أضف العبارة `provideRouter(routes, withComponentInputBinding())`.

1. عرّف الـ route matcher المخصص بإضافة الشيفرة التالية إلى الـ routes الخاصة بالتطبيق.

   <docs-code header="app.routes.ts" path="adev/src/content/examples/routing-with-urlmatcher/src/app/app.routes.ts" region="matcher"/>

هذا المطابِق المخصص دالة (function) تنفذ المهام التالية:

- يتحقق المطابِق من أن المصفوفة تحتوي على مقطع واحد فقط
- يستخدم المطابِق تعبيرًا نمطيًا للتأكد من تطابق صيغة اسم المستخدم
- إذا حدث تطابق، تُرجع الدالة عنوان URL بأكمله، وتعرّف route parameter باسم `username` بوصفه جزءًا من نص المسار
- إذا لم يحدث تطابق، تُرجع الدالة `null` ويتابع الـ router البحث عن routes أخرى تطابق العنوان

HELPFUL: يتصرف مطابِق URL المخصص مثل أي تعريف route آخر. عرّف الـ routes الأبناء (child) أو الـ routes التي تُحمَّل بأسلوب lazy كما تفعل مع أي route آخر.

## قراءة الـ route parameters {#reading-the-route-parameters}

بعد تجهيز المطابِق المخصص، يمكنك الآن ربط الـ route parameter في الـ component `profile`.

في محرر الشيفرة، افتح الملف `profile.ts` وأنشئ `input` يطابق المعامل `username`.
لقد أضفنا سابقًا الميزة `withComponentInputBinding`
إلى `provideRouter`. ويسمح هذا للـ `Router` بربط المعلومات مباشرةً بـ components الـ routes.

```ts
username = input.required<string>();
```

## اختبار مطابِق URL المخصص {#test-your-custom-url-matcher}

بعد أن أصبحت الشيفرة جاهزة، يمكنك الآن اختبار مطابِق URL المخصص.

1. من نافذة الطرفية، شغّل الأمر `ng serve`.

   ```shell
   ng serve
   ```

1. افتح المتصفح على `http://localhost:4200`.

   يُفترض أن ترى صفحة ويب واحدة تحتوي على جملة نصها `Navigate to my profile`.

1. انقر على الرابط التشعبي **my profile**.

   تظهر على الصفحة جملة جديدة نصها `Hello, Angular!`.

## الخطوات التالية {#next-steps}

تمنحك مطابقة الأنماط باستخدام الـ router في Angular مرونة كبيرة عندما تكون في تطبيقك عناوين URL ديناميكية.
لمعرفة المزيد عن الـ router في Angular، انظر الموضوعات التالية:

<docs-pill-row>
  <docs-pill href="guide/routing/common-router-tasks" title="الـ routing والتنقل داخل التطبيق"/>
  <docs-pill href="api/router/Router" title="الـ Router API"/>
</docs-pill-row>

HELPFUL: يستند هذا المحتوى إلى مقال [Custom Route Matching with the Angular Router](https://medium.com/@brandontroberts/custom-route-matching-with-the-angular-router-fbdd48665483) بقلم [Brandon Roberts](https://x.com/brandontroberts).
