# إنشاء مطابقات مسارات مخصصة

يدعم موجِّه Angular استراتيجية مطابقة قوية يمكنك استخدامها لمساعدة المستخدمين على التنقل في تطبيقك.
وتدعم استراتيجية المطابقة هذه المسارات الثابتة، والمسارات المتغيرة ذات المعاملات، ومسارات محرف البدل (wildcard)، وغيرها.
كما يمكنك بناء مطابقة أنماط مخصصة خاصة بك للحالات التي تكون فيها عناوين URL أكثر تعقيدًا.

في هذا الدرس التعليمي، ستبني مطابِق مسارات (route matcher) مخصصًا باستخدام `UrlMatcher` من Angular.
يبحث هذا المطابِق في عنوان URL عن معرّف حساب على X (Twitter سابقًا).

## الأهداف {#objectives}

تنفيذ `UrlMatcher` الخاص بـ Angular لإنشاء مطابِق مسارات مخصص.

## إنشاء تطبيق نموذجي {#create-a-sample-application}

باستخدام Angular CLI، أنشئ تطبيقًا جديدًا باسم _angular-custom-route-match_.
وإضافةً إلى إطار تطبيق Angular الافتراضي، ستنشئ أيضًا مكوّنًا باسم _profile_.

1. أنشئ مشروع Angular جديدًا باسم _angular-custom-route-match_.

   ```shell
   ng new angular-custom-route-match
   ```

   عندما يظهر لك السؤال `Would you like to add Angular routing?`، اختر `Y`.

   وعندما يظهر لك السؤال `Which stylesheet format would you like to use?`، اختر `CSS`.

   بعد لحظات قليلة، يصبح المشروع الجديد `angular-custom-route-match` جاهزًا.

1. من الطرفية، انتقل إلى المجلد `angular-custom-route-match`.
1. أنشئ مكوّنًا باسم _profile_.

   ```shell
   ng generate component profile
   ```

1. في محرر الشيفرة، حدد موقع الملف `profile.html` وضع شيفرة HTML التالية مكان المحتوى المؤقت فيه.

   <docs-code header="profile.html" path="adev/src/content/examples/routing-with-urlmatcher/src/app/profile/profile.html"/>

1. في محرر الشيفرة، حدد موقع الملف `app.html` وضع شيفرة HTML التالية مكان المحتوى المؤقت فيه.

   <docs-code header="app.html" path="adev/src/content/examples/routing-with-urlmatcher/src/app/app.html"/>

## إعداد المسارات في تطبيقك {#configure-your-routes-for-your-application}

بعد أن أصبح إطار تطبيقك جاهزًا، تحتاج بعد ذلك إلى إضافة إمكانيات التوجيه إلى الملف `app.config.ts`.
وضمن هذه العملية، ستنشئ مطابِق URL مخصصًا يبحث في العنوان عن معرّف حساب على X.
ويُعرَف هذا المعرّف بالرمز `@` الذي يسبقه.

1. في محرر الشيفرة، افتح الملف `app.config.ts`.
1. أضف عبارة `import` لكل من `provideRouter` و`withComponentInputBinding` من Angular، وكذلك لمسارات التطبيق.

   ```ts
   import {provideRouter, withComponentInputBinding} from '@angular/router';

   import {routes} from './app.routes';
   ```

1. في مصفوفة المزوّدات (providers)، أضف العبارة `provideRouter(routes, withComponentInputBinding())`.

1. عرّف مطابِق المسارات المخصص بإضافة الشيفرة التالية إلى مسارات التطبيق.

   <docs-code header="app.routes.ts" path="adev/src/content/examples/routing-with-urlmatcher/src/app/app.routes.ts" region="matcher"/>

هذا المطابِق المخصص دالة تنفذ المهام التالية:

- يتحقق المطابِق من أن المصفوفة تحتوي على مقطع واحد فقط
- يستخدم المطابِق تعبيرًا نمطيًا للتأكد من تطابق صيغة اسم المستخدم
- إذا حدث تطابق، تُرجع الدالة عنوان URL بأكمله، وتعرّف معامل مسار باسم `username` بوصفه جزءًا من نص المسار
- إذا لم يحدث تطابق، تُرجع الدالة `null` ويتابع الموجِّه البحث عن مسارات أخرى تطابق العنوان

HELPFUL: يتصرف مطابِق URL المخصص مثل أي تعريف مسار آخر. عرّف المسارات الفرعية أو المسارات ذات التحميل الكسول كما تفعل مع أي مسار آخر.

## قراءة معاملات المسار {#reading-the-route-parameters}

بعد تجهيز المطابِق المخصص، يمكنك الآن ربط معامل المسار في المكوّن `profile`.

في محرر الشيفرة، افتح الملف `profile.ts` وأنشئ مُدخلًا `input` يطابق المعامل `username`.
لقد أضفنا سابقًا الميزة `withComponentInputBinding`
إلى `provideRouter`. ويسمح هذا للموجِّه `Router` بربط المعلومات مباشرةً بمكوّنات المسار.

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

تمنحك مطابقة الأنماط باستخدام موجِّه Angular مرونة كبيرة عندما تكون في تطبيقك عناوين URL ديناميكية.
لمعرفة المزيد عن موجِّه Angular، انظر الموضوعات التالية:

<docs-pill-row>
  <docs-pill href="guide/routing/common-router-tasks" title="التوجيه والتنقل داخل التطبيق"/>
  <docs-pill href="api/router/Router" title="واجهة Router API"/>
</docs-pill-row>

HELPFUL: يستند هذا المحتوى إلى مقال [Custom Route Matching with the Angular Router](https://medium.com/@brandontroberts/custom-route-matching-with-the-angular-router-fbdd48665483) بقلم [Brandon Roberts](https://x.com/brandontroberts).
