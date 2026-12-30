# البدء مع الـ service workers

يشرح هذا المستند كيفية تفعيل دعم الـ service worker في Angular في المشاريع التي أنشأتها باستخدام [Angular CLI](tools/cli). ثم يستخدم مثالًا ليريك service worker أثناء العمل، موضحًا التحميل والـ caching الأساسي.

## إضافة service worker إلى مشروعك {#adding-a-service-worker-to-your-project}

لإعداد الـ service worker في Angular في مشروعك، نفّذ أمر CLI التالي:

```shell

ng add @angular/pwa

```

يُعِدّ الـ CLI تطبيقك لاستخدام الـ service workers عبر الإجراءات التالية:

1. يضيف الـ package `@angular/service-worker` إلى مشروعك.
1. يفعّل دعم بناء الـ service worker في الـ CLI.
1. يستورد الـ service worker ويسجّله ضمن الـ root providers الخاصة بالتطبيق.
1. يحدّث ملف `index.html`:
   - يضمّن فيه رابطًا لإضافة ملف `manifest.webmanifest`
   - يضيف وسم meta لـ `theme-color`
1. يثبّت ملفات الأيقونات لدعم Progressive Web App (PWA) المثبَّت.
1. ينشئ ملف إعداد الـ service worker المسمى [`ngsw-config.json`](ecosystem/service-workers/config)،
   الذي يحدد سلوكيات الـ caching وإعدادات أخرى.

الآن، ابنِ المشروع:

```shell

ng build

```

أصبح مشروع CLI الآن مُعَدًّا لاستخدام الـ service worker في Angular.

## الـ service worker أثناء العمل: جولة {#service-worker-in-action-a-tour}

يوضح هذا القسم service worker أثناء العمل،
باستخدام تطبيق تجريبي. لتفعيل دعم الـ service worker أثناء التطوير المحلي، استخدم إعداد الإنتاج بالأمر التالي:

```shell

ng serve --configuration=production

```

أو يمكنك استخدام [`http-server package`](https://www.npmjs.com/package/http-server) من
npm، وهو يدعم تطبيقات الـ service worker. شغّله دون تثبيت باستخدام:

```shell

npx http-server -p 8080 -c-1 dist/<project-name>/browser

```

سيقدّم هذا تطبيقك مع دعم الـ service worker على http://localhost:8080.

### التحميل الأول {#initial-load}

بينما يعمل الخادم (server) على المنفذ `8080`، وجّه متصفحك إلى `http://localhost:8080`.
ينبغي أن يُحمَّل تطبيقك بصورة طبيعية.

TIP: عند اختبار الـ service workers في Angular، يُستحسن استخدام نافذة تصفح خفي أو خاصة في متصفحك، لضمان ألا يقرأ الـ service worker من حالة (state) متبقية سابقة، مما قد يسبب سلوكًا غير متوقع.

HELPFUL: إذا لم تكن تستخدم HTTPS، فلن يُسجَّل الـ service worker إلا عند الوصول إلى التطبيق على `localhost`.

### محاكاة مشكلة في الشبكة {#simulating-a-network-issue}

لمحاكاة مشكلة في الشبكة، عطّل تفاعل تطبيقك مع الشبكة.

في Chrome:

1. اختر **Tools** > **Developer Tools** (من قائمة Chrome في الزاوية العلوية اليمنى).
1. انتقل إلى علامة التبويب **Network**.
1. اختر **Offline** من القائمة المنسدلة **Throttling**.

<img alt="خيار العمل دون اتصال محدَّد في علامة التبويب Network" src="assets/images/guide/service-worker/offline-option.png">

الآن لا يستطيع التطبيق الوصول إلى الشبكة.

بالنسبة إلى التطبيقات التي لا تستخدم الـ service worker في Angular، ستعرض إعادة التحميل الآن صفحة انقطاع الإنترنت في Chrome التي تقول "There is no Internet connection".

أما مع إضافة الـ service worker في Angular، فيتغير سلوك التطبيق.
فعند إعادة التحميل، تُحمَّل الصفحة بصورة طبيعية.

انظر إلى علامة التبويب Network للتحقق من أن الـ service worker نشط.

<img alt="الطلبات (request) معلَّمة على أنها من ServiceWorker" src="assets/images/guide/service-worker/sw-active.png">

HELPFUL: تظهر حالة (state) الطلبات في العمود "Size" على أنها `(ServiceWorker)`.
وهذا يعني أن الموارد لا تُحمَّل من الشبكة.
بل تُحمَّل من الـ cache الخاص بالـ service worker.

### ما الذي يُحفَظ في الـ cache؟ {#whats-being-cached}

لاحظ أن جميع الملفات التي يحتاجها المتصفح لعرض هذا التطبيق محفوظة في الـ cache.
فإعداد الـ boilerplate في `ngsw-config.json` مضبوط لحفظ الموارد المحددة في الـ cache التي يستخدمها الـ CLI:

- `index.html` (و`index.csr.html` للتطبيقات التي تستخدم الـ SSR أو الـ prerendering)
- `favicon.ico` و`manifest.webmanifest`
- مخرجات البناء (الـ bundles الخاصة بـ JS وCSS)
- الصور والخطوط في أي مكان ضمن مخرجات المتصفح (افتراضيًا `./dist/<project-name>/browser/`)

IMPORTANT: يتضمن ملف `ngsw-config.json` المُولَّد قائمة محدودة من امتدادات الخطوط والصور القابلة للحفظ في الـ cache. وقد ترغب في بعض الحالات في تعديل نمط glob ليناسب احتياجاتك.

### إجراء تغييرات على تطبيقك {#making-changes-to-your-application}

بعد أن رأيت كيف يحفظ الـ service worker تطبيقك في الـ cache، فالخطوة التالية هي فهم كيفية عمل التحديثات.
أجرِ تغييرًا على التطبيق، وراقب الـ service worker وهو يثبّت التحديث:

1. إذا كنت تختبر في نافذة تصفح خفي، فافتح علامة تبويب ثانية فارغة.
   يبقي هذا حالة (state) التصفح الخفي والـ cache قائمة أثناء اختبارك.

1. أغلق علامة تبويب التطبيق، لا النافذة.
   وينبغي أن يغلق هذا أدوات المطوّر أيضًا.

1. أوقف `http-server` (Ctrl-c).
1. افتح `src/app/app.html` لتحريره.
1. غيّر النص `Hello, {{ title() }}` إلى `Bienvenue à {{ title() }}!`.
1. ابنِ المشروع وشغّل الخادم (server) مرة أخرى:

```shell
    ng build
    npx http-server -p 8080 -c-1 dist/<project-name>/browser
```

### تحديث تطبيقك في المتصفح {#updating-your-application-in-the-browser}

انظر الآن كيف يتعامل المتصفح والـ service worker مع التطبيق المحدَّث.

1. افتح [http://localhost:8080](http://localhost:8080) مرة أخرى في النافذة نفسها.
   ماذا يحدث؟

   <img alt="ما زالت الصفحة تقول Welcome to Service Workers!" src="assets/images/guide/service-worker/welcome-msg-en.png">

   ما الخطأ الذي حدث؟
   _لا شيء في الحقيقة!_
   فالـ service worker في Angular يؤدي عمله ويقدّم إصدار التطبيق الذي **ثبّته**، رغم توفر تحديث.
   وحرصًا على السرعة، لا ينتظر الـ service worker التحقق من التحديثات قبل أن يقدّم التطبيق المحفوظ في الـ cache.

   انظر إلى سجلات `http-server` لترى الـ service worker وهو يطلب `/ngsw.json`.

   ```text
   [2023-09-07T00:37:24.372Z]  "GET /ngsw.json?ngsw-cache-bust=0.9365263935102124" "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
   ```

   هكذا يتحقق الـ service worker من وجود تحديثات.

1. أعد تحميل الصفحة.

   <img alt="تغيّر النص ليقول Bienvenue à app!" src="assets/images/guide/service-worker/welcome-msg-fr.png">

   ثبّت الـ service worker الإصدار المحدَّث من تطبيقك _في الخلفية_، وفي المرة التالية التي تُحمَّل فيها الصفحة أو يُعاد تحميلها، ينتقل الـ service worker إلى أحدث إصدار.

## إعداد الـ service worker {#service-worker-configuration}

تدعم الـ service workers في Angular خيارات إعداد شاملة عبر الواجهة `SwRegistrationOptions`، مما يوفر تحكمًا دقيقًا في سلوك التسجيل والـ caching وتنفيذ السكربت.

### تفعيل الـ service workers وتعطيلها {#enabling-and-disabling-service-workers}

يتحكم الخيار `enabled` فيما إذا كان الـ service worker سيُسجَّل وما إذا كانت الـ services المرتبطة به ستحاول التواصل معه.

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

### التحكم في الـ cache باستخدام updateViaCache {#cache-control-with-updateviacache}

يتحكم الخيار `updateViaCache` في كيفية رجوع المتصفح إلى الـ HTTP cache أثناء تحديثات الـ service worker. ويوفر هذا تحكمًا دقيقًا في وقت جلب المتصفح لسكربتات الـ service worker والـ modules المستوردة المحدَّثة.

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

- **`'imports'`** - يُرجَع إلى الـ HTTP cache عند جلب السكربتات التي يستوردها سكربت الـ service worker، لا عند جلب سكربت الـ service worker نفسه
- **`'all'`** - يُرجَع إلى الـ HTTP cache عند جلب سكربت الـ service worker والسكربتات التي يستوردها معًا
- **`'none'`** - لا يُرجَع إلى الـ HTTP cache عند جلب سكربت الـ service worker ولا السكربتات التي يستوردها

### دعم الـ ES modules عبر الخيار type {#es-module-support-with-type-option}

يتيح الخيار `type` تحديد نوع السكربت عند تسجيل الـ service workers، مما يوفر دعمًا لميزات الـ ES modules في سكربتات الـ service worker.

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

- **`'classic'`** (الافتراضي) - التنفيذ التقليدي لسكربت الـ service worker. ميزات الـ ES modules مثل `import` و`export` غير مسموح بها في السكربت
- **`'module'`** - يسجّل السكربت بوصفه ES module. ويسمح باستخدام صياغة `import`/`export` وميزات الـ modules

### التحكم في نطاق التسجيل {#registration-scope-control}

يحدد الخيار `scope` نطاق تسجيل الـ service worker، وهو ما يقرر مجموعة عناوين URL التي يمكنه التحكم فيها.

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

- يتحكم في عناوين URL التي يمكن للـ service worker اعتراضها وإدارتها
- يكون النطاق افتراضيًا هو المجلد الذي يحتوي على سكربت الـ service worker
- يُستخدم عند استدعاء `ServiceWorkerContainer.register()`

### إعداد استراتيجية التسجيل {#registration-strategy-configuration}

يحدد الخيار `registrationStrategy` متى سيُسجَّل الـ service worker في المتصفح، مما يتيح التحكم في توقيت التسجيل.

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
  المهلة مطلوبة. ودونها، تسجّل `'registerWhenStable'` الـ service worker فورًا.
- **`'registerImmediately'`** - تسجيل الـ service worker فورًا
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

يمكنك أيضًا توفير دالة (function) factory تُرجع observable لتخصيص توقيت التسجيل:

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

## المزيد عن الـ service workers في Angular {#more-on-angular-service-workers}

قد تهمك أيضًا المواضيع التالية:

<docs-pill-row>
  <docs-pill href="ecosystem/service-workers/config" title="ملف الإعداد"/>
  <docs-pill href="ecosystem/service-workers/communications" title="التواصل مع الـ service worker"/>
  <docs-pill href="ecosystem/service-workers/push-notifications" title="الإشعارات الفورية"/>
  <docs-pill href="ecosystem/service-workers/devops" title="عمليات DevOps للـ service worker"/>
  <docs-pill href="ecosystem/service-workers/app-shell" title="نمط هيكل التطبيق"/>
</docs-pill-row>
