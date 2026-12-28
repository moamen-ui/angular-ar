# البدء مع عوامل الخدمة

يشرح هذا المستند كيفية تفعيل دعم عامل الخدمة (service worker) في Angular في المشاريع التي أنشأتها باستخدام [Angular CLI](tools/cli). ثم يستخدم مثالًا ليريك عامل خدمة أثناء العمل، موضحًا التحميل والتخزين المؤقت الأساسي.

## إضافة عامل خدمة إلى مشروعك {#adding-a-service-worker-to-your-project}

لإعداد عامل الخدمة في Angular في مشروعك، نفّذ أمر CLI التالي:

```shell

ng add @angular/pwa

```

تُعِدّ CLI تطبيقك لاستخدام عوامل الخدمة عبر الإجراءات التالية:

1. تضيف الحزمة `@angular/service-worker` إلى مشروعك.
1. تفعّل دعم بناء عامل الخدمة في CLI.
1. تستورد عامل الخدمة وتسجّله ضمن مزوّدات (providers) جذر التطبيق.
1. تحدّث ملف `index.html`:
   - تضمّن فيه رابطًا لإضافة ملف `manifest.webmanifest`
   - تضيف وسم meta للخاصية `theme-color`
1. تثبّت ملفات الأيقونات لدعم Progressive Web App (PWA) المثبَّت.
1. تنشئ ملف إعداد عامل الخدمة المسمى [`ngsw-config.json`](ecosystem/service-workers/config)،
   الذي يحدد سلوكيات التخزين المؤقت وإعدادات أخرى.

الآن، ابنِ المشروع:

```shell

ng build

```

أصبح مشروع CLI الآن مُعَدّاً لاستخدام عامل الخدمة في Angular.

## عامل الخدمة أثناء العمل: جولة {#service-worker-in-action-a-tour}

يوضح هذا القسم عامل خدمة أثناء العمل،
باستخدام تطبيق تجريبي. لتفعيل دعم عامل الخدمة أثناء التطوير المحلي، استخدم إعداد الإنتاج بالأمر التالي:

```shell

ng serve --configuration=production

```

أو يمكنك استخدام [`http-server package`](https://www.npmjs.com/package/http-server) من
npm، وهي تدعم تطبيقات عامل الخدمة. شغّلها دون تثبيت باستخدام:

```shell

npx http-server -p 8080 -c-1 dist/<project-name>/browser

```

سيقدّم هذا تطبيقك مع دعم عامل الخدمة على http://localhost:8080.

### التحميل الأول {#initial-load}

بينما يعمل الخادم على المنفذ `8080`، وجّه متصفحك إلى `http://localhost:8080`.
ينبغي أن يُحمَّل تطبيقك بصورة طبيعية.

TIP: عند اختبار عوامل الخدمة في Angular، يُستحسن استخدام نافذة تصفح خفي أو خاصة في متصفحك، لضمان ألا يقرأ عامل الخدمة من حالة متبقية سابقة، مما قد يسبب سلوكًا غير متوقع.

HELPFUL: إذا لم تكن تستخدم HTTPS، فلن يُسجَّل عامل الخدمة إلا عند الوصول إلى التطبيق على `localhost`.

### محاكاة مشكلة في الشبكة {#simulating-a-network-issue}

لمحاكاة مشكلة في الشبكة، عطّل تفاعل تطبيقك مع الشبكة.

في Chrome:

1. اختر **Tools** > **Developer Tools** (من قائمة Chrome في الزاوية العلوية اليمنى).
1. انتقل إلى علامة التبويب **Network**.
1. اختر **Offline** من القائمة المنسدلة **Throttling**.

<img alt="خيار العمل دون اتصال محدَّد في علامة التبويب Network" src="assets/images/guide/service-worker/offline-option.png">

الآن لا يستطيع التطبيق الوصول إلى الشبكة.

بالنسبة إلى التطبيقات التي لا تستخدم عامل الخدمة في Angular، ستعرض إعادة التحميل الآن صفحة انقطاع الإنترنت في Chrome التي تقول "There is no Internet connection".

أما مع إضافة عامل الخدمة في Angular، فيتغير سلوك التطبيق.
فعند إعادة التحميل، تُحمَّل الصفحة بصورة طبيعية.

انظر إلى علامة التبويب Network للتحقق من أن عامل الخدمة نشط.

<img alt="الطلبات معلَّمة على أنها من ServiceWorker" src="assets/images/guide/service-worker/sw-active.png">

HELPFUL: تظهر حالة الطلبات في العمود "Size" على أنها `(ServiceWorker)`.
وهذا يعني أن الموارد لا تُحمَّل من الشبكة.
بل تُحمَّل من ذاكرة التخزين المؤقت لعامل الخدمة.

### ما الذي يُخزَّن مؤقتًا؟ {#whats-being-cached}

لاحظ أن جميع الملفات التي يحتاجها المتصفح لعرض هذا التطبيق مخزّنة مؤقتًا.
فالإعداد الأولي الجاهز (boilerplate) في `ngsw-config.json` مضبوط لتخزين الموارد المحددة التي تستخدمها CLI:

- `index.html` (و`index.csr.html` للتطبيقات التي تستخدم العرض من جهة الخادم (SSR) أو العرض المسبق)
- `favicon.ico` و`manifest.webmanifest`
- مخرجات البناء (حزم JS وCSS)
- الصور والخطوط في أي مكان ضمن مخرجات المتصفح (افتراضيًا `./dist/<project-name>/browser/`)

IMPORTANT: يتضمن ملف `ngsw-config.json` المُولَّد قائمة محدودة من امتدادات الخطوط والصور القابلة للتخزين المؤقت. وقد ترغب في بعض الحالات في تعديل نمط glob ليناسب احتياجاتك.

### إجراء تغييرات على تطبيقك {#making-changes-to-your-application}

بعد أن رأيت كيف يخزّن عامل الخدمة تطبيقك مؤقتًا، فالخطوة التالية هي فهم كيفية عمل التحديثات.
أجرِ تغييرًا على التطبيق، وراقب عامل الخدمة وهو يثبّت التحديث:

1. إذا كنت تختبر في نافذة تصفح خفي، فافتح علامة تبويب ثانية فارغة.
   يبقي هذا حالة التصفح الخفي وذاكرة التخزين المؤقت قائمة أثناء اختبارك.

1. أغلق علامة تبويب التطبيق، لا النافذة.
   وينبغي أن يغلق هذا أدوات المطوّر أيضًا.

1. أوقف `http-server` (Ctrl-c).
1. افتح `src/app/app.html` لتحريره.
1. غيّر النص `Hello, {{ title() }}` إلى `Bienvenue à {{ title() }}!`.
1. ابنِ المشروع وشغّل الخادم مرة أخرى:

```shell
    ng build
    npx http-server -p 8080 -c-1 dist/<project-name>/browser
```

### تحديث تطبيقك في المتصفح {#updating-your-application-in-the-browser}

انظر الآن كيف يتعامل المتصفح وعامل الخدمة مع التطبيق المحدَّث.

1. افتح [http://localhost:8080](http://localhost:8080) مرة أخرى في النافذة نفسها.
   ماذا يحدث؟

   <img alt="ما زالت الصفحة تقول Welcome to Service Workers!" src="assets/images/guide/service-worker/welcome-msg-en.png">

   ما الخطأ الذي حدث؟
   _لا شيء في الحقيقة!_
   فعامل الخدمة في Angular يؤدي عمله ويقدّم إصدار التطبيق الذي **ثبّته**، رغم توفر تحديث.
   وحرصًا على السرعة، لا ينتظر عامل الخدمة التحقق من التحديثات قبل أن يقدّم التطبيق الذي خزّنه.

   انظر إلى سجلات `http-server` لترى عامل الخدمة وهو يطلب `/ngsw.json`.

   ```text
   [2023-09-07T00:37:24.372Z]  "GET /ngsw.json?ngsw-cache-bust=0.9365263935102124" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
   ```

   هكذا يتحقق عامل الخدمة من وجود تحديثات.

1. أعد تحميل الصفحة.

   <img alt="تغيّر النص ليقول Bienvenue à app!" src="assets/images/guide/service-worker/welcome-msg-fr.png">

   ثبّت عامل الخدمة الإصدار المحدَّث من تطبيقك _في الخلفية_، وفي المرة التالية التي تُحمَّل فيها الصفحة أو يُعاد تحميلها، ينتقل عامل الخدمة إلى أحدث إصدار.

## إعداد عامل الخدمة {#service-worker-configuration}

تدعم عوامل الخدمة في Angular خيارات إعداد شاملة عبر الواجهة `SwRegistrationOptions`، مما يوفر تحكمًا دقيقًا في سلوك التسجيل والتخزين المؤقت وتنفيذ السكربت.

### تفعيل عوامل الخدمة وتعطيلها {#enabling-and-disabling-service-workers}

يتحكم الخيار `enabled` فيما إذا كان عامل الخدمة سيُسجَّل وما إذا كانت الخدمات المرتبطة به ستحاول التواصل معه.

```ts
import {ApplicationConfig, isDevMode} from '@angular/core';
import {provideServiceWorker} from '@angular/service-worker';

export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(), // Disable in development, enable in production
    }),
  ],
};
```

### التحكم في التخزين المؤقت باستخدام updateViaCache {#cache-control-with-updateviacache}

يتحكم الخيار `updateViaCache` في كيفية رجوع المتصفح إلى ذاكرة التخزين المؤقت لـ HTTP أثناء تحديثات عامل الخدمة. ويوفر هذا تحكمًا دقيقًا في وقت جلب المتصفح لسكربتات عامل الخدمة والوحدات المستوردة المحدَّثة.

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      updateViaCache: 'imports',
    }),
  ],
};
```

يقبل الخيار `updateViaCache` القيم التالية:

- **`'imports'`** - يُرجَع إلى ذاكرة التخزين المؤقت لـ HTTP عند جلب السكربتات التي يستوردها سكربت عامل الخدمة، لا عند جلب سكربت عامل الخدمة نفسه
- **`'all'`** - يُرجَع إلى ذاكرة التخزين المؤقت لـ HTTP عند جلب سكربت عامل الخدمة والسكربتات التي يستوردها معًا
- **`'none'`** - لا يُرجَع إلى ذاكرة التخزين المؤقت لـ HTTP عند جلب سكربت عامل الخدمة ولا السكربتات التي يستوردها

### دعم وحدات ES عبر الخيار type {#es-module-support-with-type-option}

يتيح الخيار `type` تحديد نوع السكربت عند تسجيل عوامل الخدمة، مما يوفر دعمًا لميزات وحدات ES في سكربتات عامل الخدمة.

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      type: 'module', // Enable ES module features
    }),
  ],
};
```

يقبل الخيار `type` القيم التالية:

- **`'classic'`** (الافتراضي) - التنفيذ التقليدي لسكربت عامل الخدمة. ميزات وحدات ES مثل `import` و`export` غير مسموح بها في السكربت
- **`'module'`** - يسجّل السكربت بوصفه وحدة ES. ويسمح باستخدام صياغة `import`/`export` وميزات الوحدات

### التحكم في نطاق التسجيل {#registration-scope-control}

يحدد الخيار `scope` نطاق تسجيل عامل الخدمة، وهو ما يقرر مجموعة عناوين URL التي يمكنه التحكم فيها.

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      scope: '/app/', // Service worker will only control URLs under /app/
    }),
  ],
};
```

- يتحكم في عناوين URL التي يمكن لعامل الخدمة اعتراضها وإدارتها
- يكون النطاق افتراضيًا هو المجلد الذي يحتوي على سكربت عامل الخدمة
- يُستخدم عند استدعاء `ServiceWorkerContainer.register()`

### إعداد استراتيجية التسجيل {#registration-strategy-configuration}

يحدد الخيار `registrationStrategy` متى سيُسجَّل عامل الخدمة في المتصفح، مما يتيح التحكم في توقيت التسجيل.

```ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
```

استراتيجيات التسجيل المتاحة:

- **`'registerWhenStable:timeout'`** (الافتراضي: `'registerWhenStable:30000'`) - التسجيل بمجرد استقرار التطبيق (أي لا توجد مهام micro-/macro-tasks معلّقة)، على ألا يتأخر عن المهلة المحددة بالمللي ثانية
  المهلة مطلوبة. ودونها، تسجّل `'registerWhenStable'` عامل الخدمة فورًا.
- **`'registerImmediately'`** - تسجيل عامل الخدمة فورًا
- **`'registerWithDelay:timeout'`** - التسجيل بعد تأخير بمقدار المهلة المحددة بالمللي ثانية

```ts
// Register immediately
export const immediateConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerImmediately',
    }),
  ],
};

// Register with a 5-second delay
export const delayedConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWithDelay:5000',
    }),
  ],
};
```

يمكنك أيضًا توفير دالة مصنع (factory) تُرجع كائنًا قابلًا للمراقبة (observable) لتخصيص توقيت التسجيل:

```ts
import {ApplicationConfig, isDevMode} from '@angular/core';
import {provideServiceWorker} from '@angular/service-worker';
import {timer} from 'rxjs';

export const customConfig: ApplicationConfig = {
  providers: [
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: () => timer(10_000), // Register after 10 seconds
    }),
  ],
};
```

## المزيد عن عوامل الخدمة في Angular {#more-on-angular-service-workers}

قد تهمك أيضًا المواضيع التالية:

<docs-pill-row>
  <docs-pill href="ecosystem/service-workers/config" title="ملف الإعداد"/>
  <docs-pill href="ecosystem/service-workers/communications" title="التواصل مع عامل الخدمة"/>
  <docs-pill href="ecosystem/service-workers/push-notifications" title="الإشعارات الفورية"/>
  <docs-pill href="ecosystem/service-workers/devops" title="عمليات DevOps لعامل الخدمة"/>
  <docs-pill href="ecosystem/service-workers/app-shell" title="نمط هيكل التطبيق (app shell)"/>
</docs-pill-row>
