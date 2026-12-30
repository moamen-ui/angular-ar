# الـ hydration

## ما هو الـ hydration {#what-is-hydration}

الـ hydration هو العملية التي تستعيد على العميل (client) التطبيق الذي جرى عرضه بالـ server-side rendering. ويشمل ذلك أمورًا مثل إعادة استخدام بنى DOM التي عرضها الخادم (server)، والحفاظ على حالة التطبيق (state)، ونقل بيانات التطبيق التي سبق أن جلبها الخادم، وعمليات أخرى.

## لماذا الـ hydration مهم؟ {#why-is-hydration-important}

يحسّن الـ hydration أداء التطبيق لأنه يتجنب العمل الإضافي اللازم لإعادة إنشاء عقد (node) DOM. وبدلًا من ذلك، يحاول Angular مطابقة عناصر (element) DOM الموجودة مع بنية التطبيق في وقت التشغيل (runtime)، ويعيد استخدام عقد DOM متى أمكن. ويؤدي هذا إلى تحسّن في الأداء يمكن قياسه باستخدام إحصاءات [Core Web Vitals (CWV)](https://web.dev/learn-core-web-vitals/)، مثل تقليل First Input Delay ([FID](https://web.dev/fid/)) وLargest Contentful Paint ([LCP](https://web.dev/lcp/))، وكذلك Cumulative Layout Shift ([CLS](https://web.dev/cls/)). كما يؤثر تحسين هذه الأرقام في أمور مثل أداء SEO.

بدون تفعيل الـ hydration، ستدمّر تطبيقات Angular التي تُعرض بالـ server-side rendering الـ DOM الخاص بالتطبيق وتعيد عرضه، وقد يؤدي ذلك إلى وميض مرئي في واجهة المستخدم. ويمكن أن تؤثر إعادة العرض هذه سلبًا في [Core Web Vitals](https://web.dev/learn-core-web-vitals/) مثل [LCP](https://web.dev/lcp/) وتسبب انزياحًا في التخطيط. أما تفعيل الـ hydration فيسمح بإعادة استخدام الـ DOM الموجود ويمنع الوميض.

## كيف تفعّل الـ hydration في Angular {#how-do-you-enable-hydration-in-angular}

لا يمكن تفعيل الـ hydration إلا للتطبيقات التي تُعرض بالـ server-side rendering (SSR). اتبع [دليل Angular SSR](guide/ssr) لتفعيل الـ server-side rendering أولًا.

### باستخدام Angular CLI {#using-angular-cli}

إذا كنت قد استخدمت Angular CLI لتفعيل SSR (إما بتفعيله أثناء إنشاء التطبيق أو لاحقًا عبر `ng add @angular/ssr`)، فمن المفترض أن تكون الشيفرة التي تفعّل الـ hydration مضمَّنة بالفعل في تطبيقك.

### الإعداد اليدوي {#manual-setup}

إذا كان لديك إعداد مخصص ولم تستخدم Angular CLI لتفعيل SSR، فيمكنك تفعيل الـ hydration يدويًا بفتح الـ component الرئيسي لتطبيقك أو الـ module واستيراد `provideClientHydration` من `@angular/platform-browser`. ثم تضيف ذلك الـ provider إلى قائمة الـ providers الخاصة بالـ bootstrap في تطبيقك.

```typescript
import {
  bootstrapApplication,
  provideClientHydration,
} from '@angular/platform-browser';
...

bootstrapApplication(App, {
  providers: [provideClientHydration()]
});
```

وبدلًا من ذلك، إذا كنت تستخدم NgModules، فأضف `provideClientHydration` إلى قائمة الـ providers في الـ root module لتطبيقك.

```typescript
import {provideClientHydration} from '@angular/platform-browser';
import {NgModule} from '@angular/core';

@NgModule({
  declarations: [App],
  exports: [App],
  bootstrap: [App],
  providers: [provideClientHydration()],
})
export class AppModule {}
```

IMPORTANT: تأكد من تضمين استدعاء `provideClientHydration()` أيضًا في مجموعة الـ providers المستخدمة لعمل bootstrap للتطبيق على **الخادم** (server). في التطبيقات ذات بنية المشروع الافتراضية (التي ينشئها الأمر `ng new`)، يكفي إضافة الاستدعاء إلى الـ root `AppModule`، لأن الـ server module يستورد هذا الـ module. وإذا كنت تستخدم إعدادًا مخصصًا، فأضف استدعاء `provideClientHydration()` إلى قائمة الـ providers في إعداد الـ bootstrap على الخادم.

### التحقق من تفعيل الـ hydration {#verify-that-hydration-is-enabled}

بعد أن تضبط الـ hydration وتشغّل خادمك (server)، حمّل تطبيقك في المتصفح.

HELPFUL: ستحتاج على الأرجح إلى إصلاح مواضع التلاعب المباشر بالـ DOM قبل أن يعمل الـ hydration بالكامل، إما بالانتقال إلى البنى التي يوفرها Angular أو باستخدام `ngSkipHydration`. راجع [القيود](#constraints) و[التلاعب المباشر بالـ DOM](#direct-dom-manipulation) و[كيفية تخطي الـ hydration لـ components معينة](#how-to-skip-hydration-for-particular-components) لمزيد من التفاصيل.

أثناء تشغيل التطبيق في وضع التطوير، يمكنك التأكد من تفعيل الـ hydration بفتح أدوات المطور في متصفحك وعرض وحدة التحكم (console). من المفترض أن ترى رسالة تتضمن إحصاءات متعلقة بالـ hydration، مثل عدد الـ components والعقد (node) التي جرى عمل hydrate لها. ويحسب Angular هذه الإحصاءات بناءً على جميع الـ components المعروضة في الصفحة، بما فيها الـ components القادمة من مكتبات الطرف الثالث.

يمكنك أيضًا استخدام [إضافة المتصفح Angular DevTools](tools/devtools) لمعرفة حالة الـ hydration للـ components في الصفحة. وتتيح Angular DevTools كذلك تفعيل overlay يبيّن أي أجزاء الصفحة جرى عمل hydrate لها. وإذا وقع خطأ عدم تطابق في الـ hydration، فستُبرز DevTools أيضًا الـ component الذي سبّب الخطأ.

## التقاط الأحداث وإعادة تشغيلها {#capturing-and-replaying-events}

عندما يُعرض التطبيق على الخادم (server)، يصبح مرئيًا في المتصفح بمجرد تحميل HTML الناتج. وقد يفترض المستخدمون أن بإمكانهم التفاعل مع الصفحة، لكن مستمعو الأحداث (event listener) لا يُربطون إلا بعد اكتمال الـ hydration. تلتقط ميزة event replay جميع الأحداث (event) التي تقع قبل الـ hydration، ثم تعيد تشغيلها بعد اكتمال الـ hydration.

تُفعَّل ميزة event replay مع [الـ incremental hydration](guide/incremental-hydration). وإذا ألغيت الـ incremental hydration باستخدام `withNoIncrementalHydration()`، فلا يزال بإمكانك تفعيل ميزة event replay باستخدام الدالة `withEventReplay()`:

```typescript
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration,
  bootstrapApplication,
} from '@angular/platform-browser';

bootstrapApplication(App, {
  providers: [provideClientHydration(withNoIncrementalHydration(), withEventReplay())],
});
```

### كيف تعمل ميزة event replay {#how-event-replay-works}

تحسّن ميزة event replay تجربة المستخدم بالتقاط أحداث (event) المستخدم التي وقعت قبل اكتمال عملية الـ hydration. ثم يُعاد تشغيل تلك الأحداث، بما يضمن عدم ضياع أي من ذلك التفاعل.

تنقسم ميزة event replay إلى ثلاث مراحل رئيسية:

- **التقاط تفاعلات المستخدم**<br>
  قبل **الـ hydration**، تلتقط ميزة event replay جميع التفاعلات التي قد يجريها المستخدم وتخزّنها، مثل النقرات وغيرها من أحداث المتصفح الأصلية.

- **تخزين الأحداث**<br>
  يحتفظ **Event Contract** في الذاكرة بجميع التفاعلات المسجَّلة في الخطوة السابقة، بما يضمن عدم ضياعها قبل إعادة تشغيلها لاحقًا.

- **إعادة إطلاق الأحداث**<br>
  بمجرد اكتمال **الـ hydration**، يعيد Angular استدعاء الأحداث الملتقطة.

تدعم ميزة event replay _أحداث المتصفح الأصلية_، مثل `click` و`mouseover` و`focusin`. وإذا أردت معرفة المزيد عن JSAction، المكتبة التي تقوم عليها ميزة event replay، فيمكنك قراءة المزيد [في ملف readme](https://github.com/angular/angular/tree/main/packages/core/primitives/event-dispatch#readme).

تضمن هذه الميزة تجربة مستخدم متسقة، إذ تمنع تجاهل ما يقوم به المستخدم من إجراءات قبل الـ hydration.

## القيود {#constraints}

يفرض الـ hydration على تطبيقك بعض القيود التي لا توجد عند عدم تفعيله. يجب أن تكون لتطبيقك بنية DOM المولَّدة نفسها على الخادم (server) وعلى العميل (client). إذ تتوقع عملية الـ hydration أن تكون لشجرة (tree) DOM البنية نفسها في الموضعين. ويشمل ذلك أيضًا المسافات البيضاء وعقد (node) التعليقات التي ينتجها Angular أثناء العرض على الخادم. ويجب أن تكون تلك المسافات البيضاء والعقد موجودة في HTML الذي تولّده عملية الـ server-side rendering.

IMPORTANT: **يجب ألا** يُعدَّل HTML الناتج عن عملية الـ server-side rendering أثناء انتقاله بين الخادم والعميل.

إذا لم تتطابق بنيتا شجرة DOM على الخادم والعميل، فستواجه عملية الـ hydration مشكلات في محاولة مطابقة ما كان متوقعًا مع ما هو موجود فعلًا في الـ DOM. وأكثر الأسباب شيوعًا هي الـ components التي تتلاعب بالـ DOM مباشرة باستخدام الـ DOM APIs الأصلية.

### التلاعب المباشر بالـ DOM {#direct-dom-manipulation}

إذا كانت لديك components تتلاعب بالـ DOM باستخدام الـ DOM APIs الأصلية، أو تستخدم `innerHTML` أو `outerHTML`، فستواجه عملية الـ hydration أخطاء. ومن الحالات المحددة التي يسبب فيها التلاعب بالـ DOM مشكلة: الوصول إلى `document`، والاستعلام عن عناصر (element) معينة، وحقن عقد (node) إضافية باستخدام `appendChild`. كما يؤدي فصل عقد DOM ونقلها إلى مواضع أخرى إلى حدوث أخطاء.

وسبب ذلك أن Angular لا يعلم بهذه التغييرات في الـ DOM ولا يستطيع معالجتها أثناء عملية الـ hydration. فسيتوقع Angular بنية معينة، لكنه سيجد بنية مختلفة عند محاولة عمل hydrate. وسيؤدي عدم التطابق هذا إلى فشل الـ hydration ورمي خطأ عدم تطابق DOM ([انظر أدناه](#errors)).

من الأفضل أن تعيد هيكلة الـ component لتجنب هذا النوع من التلاعب بالـ DOM. حاول استخدام الـ APIs الخاصة بـ Angular لإنجاز هذا العمل، إن استطعت. وإذا لم تستطع إعادة هيكلة هذا السلوك، فاستخدم السمة `ngSkipHydration` ([الموصوفة أدناه](#how-to-skip-hydration-for-particular-components)) إلى أن تتمكن من إعادة الهيكلة إلى حل متوافق مع الـ hydration.

### بنية HTML صالحة {#valid-html-structure}

هناك حالات قليلة قد يؤدي فيها template خاص بـ component لا تكون بنية HTML فيه صالحة إلى خطأ عدم تطابق DOM أثناء الـ hydration.

فيما يلي بعض أكثر حالات هذه المشكلة شيوعًا.

- `<table>` بدون `<tbody>`
- `<div>` داخل `<p>`
- `<a>` داخل `<a>` آخر

إذا لم تكن متأكدًا من صلاحية HTML لديك، فيمكنك استخدام [مدقق صياغة (syntax)](https://validator.w3.org/) للتحقق منه.

NOTE: مع أن معيار HTML لا يشترط وجود العنصر `<tbody>` داخل الجداول، فإن المتصفحات الحديثة تنشئ تلقائيًا عنصر `<tbody>` في الجداول التي لا تصرّح به. وبسبب هذا التباين، صرّح دائمًا بعنصر `<tbody>` صراحةً في الجداول لتجنب أخطاء الـ hydration.

### إعداد الحفاظ على المسافات البيضاء {#preserve-whitespaces-configuration}

عند استخدام ميزة الـ hydration، نوصي باستخدام القيمة الافتراضية `false` للخيار `preserveWhitespaces`. وإذا لم يكن هذا الإعداد موجودًا في tsconfig لديك، فستكون قيمته `false` ولا يلزم أي تغيير. أما إذا اخترت تفعيل الحفاظ على المسافات البيضاء بإضافة `preserveWhitespaces: true` إلى tsconfig، فمن المحتمل أن تواجه مشكلات في الـ hydration. وهذا الإعداد غير مدعوم دعمًا كاملًا بعد.

HELPFUL: تأكد من ضبط هذا الإعداد **بشكل متسق** في `tsconfig.server.json` لبناء الخادم (server) وفي `tsconfig.app.json` لبناء المتصفح. فاختلاف القيمة سيؤدي إلى تعطّل الـ hydration.

إذا اخترت ضبط هذا الإعداد في tsconfig، فنوصي بضبطه في `tsconfig.app.json` فقط، إذ يرثه منه `tsconfig.server.json` افتراضيًا.

### لا تزال تنفيذات Zone.js المخصصة أو الخاملة غير مدعومة {#custom-or-noop-zonejs-are-not-yet-supported}

يعتمد الـ hydration على إشعار من Zone.js عندما يصبح مستقرًا داخل التطبيق، ليتمكن Angular من بدء عملية الـ serialization على الخادم (server)، أو عملية التنظيف بعد الـ hydration على العميل (client) لإزالة عقد (node) DOM التي بقيت دون استخدام (unclaimed).

قد يؤدي توفير تنفيذ مخصص أو «خامل» (noop) لـ Zone.js إلى اختلاف توقيت حدث (event) الاستقرار «stable»، فيُطلق الـ serialization أو التنظيف في وقت أبكر أو أبعد مما ينبغي. وهذا الإعداد غير مدعوم دعمًا كاملًا بعد، وقد تحتاج إلى ضبط توقيت حدث `onStable` في تنفيذ Zone.js المخصص.

## الأخطاء {#errors}

هناك عدة أخطاء متعلقة بالـ hydration قد تواجهها، تتراوح بين عدم تطابق العقد (node) وحالات استخدام `ngSkipHydration` على عقدة مضيفة غير صالحة. وأكثر حالات الأخطاء شيوعًا ناتجة عن التلاعب المباشر بالـ DOM باستخدام الـ APIs الأصلية، مما يجعل الـ hydration عاجزًا عن العثور على بنية شجرة (tree) DOM المتوقعة التي عرضها الخادم (server) أو مطابقتها على العميل (client). أما الحالة الأخرى التي قد تواجه فيها هذا النوع من الأخطاء فقد ذُكرت سابقًا في قسم [بنية HTML صالحة](#valid-html-structure). لذا تأكد من أن HTML في الـ templates يستخدم بنية صالحة، وستتجنب حالة الخطأ هذه.

للاطلاع على مرجع كامل للأخطاء المتعلقة بالـ hydration، زر [دليل مرجع الأخطاء](/errors).

## كيفية تخطي الـ hydration لـ components معينة {#how-to-skip-hydration-for-particular-components}

قد لا تعمل بعض الـ components كما ينبغي مع تفعيل الـ hydration بسبب بعض المشكلات المذكورة آنفًا، مثل [التلاعب المباشر بالـ DOM](#direct-dom-manipulation). وكحل التفافي، يمكنك إضافة السمة (attribute) `ngSkipHydration` إلى وسم الـ component لتخطي عمل hydrate للـ component بأكمله.

```angular-html
<app-example ngSkipHydration />
```

وبدلًا من ذلك، يمكنك ضبط `ngSkipHydration` كـ host binding.

```typescript
@Component({
  ...
  host: {ngSkipHydration: 'true'},
})
class ExampleComponent {}
```

ستجبر السمة `ngSkipHydration` Angular على تخطي عمل hydrate للـ component بأكمله والـ components الأبناء (child) له. ويعني استخدام هذه السمة أن الـ component سيتصرف كما لو أن الـ hydration غير مفعّل، أي أنه سيدمّر نفسه ويعيد عرض نفسه.

HELPFUL: سيعالج هذا مشكلات العرض، لكنه يعني أنك لن تحصل على فوائد الـ hydration في هذا الـ component (والـ components الأبناء له). وستحتاج إلى تعديل تنفيذ الـ component لتجنب الأنماط التي تعطّل الـ hydration (أي التلاعب المباشر بالـ DOM) حتى تتمكن من إزالة توصيف تخطي الـ hydration.

لا يمكن استخدام السمة `ngSkipHydration` إلا على العقد (node) المضيفة للـ components. ويرمي Angular خطأً إذا أُضيفت هذه السمة إلى عقد أخرى.

ضع في اعتبارك أن إضافة السمة `ngSkipHydration` إلى الـ root component لتطبيقك ستعطّل عمليًا الـ hydration في تطبيقك كله. توخَّ الحذر والتروي عند استخدام هذه السمة. فهي مقصودة لتكون حلًا التفافيًا أخيرًا. وينبغي اعتبار الـ components التي تعطّل الـ hydration أخطاءً برمجية يجب إصلاحها.

## توقيت الـ hydration واستقرار التطبيق {#hydration-timing-and-application-stability}

استقرار التطبيق جزء مهم من عملية الـ hydration. فالـ hydration وأي عمليات تليه لا تحدث إلا بعد أن يُبلّغ التطبيق عن استقراره. وهناك عدة طرق قد يتأخر بها الاستقرار. ومن أمثلتها ضبط الـ timeouts والـ intervals، والـ promises التي لم تُحسم، والمهام الدقيقة (microtask) المعلّقة. وفي تلك الحالات، قد تواجه خطأ [التطبيق يظل غير مستقر](errors/NG0506)، الذي يشير إلى أن تطبيقك لم يبلغ بعد حالة الاستقرار بعد مرور 10 ثوانٍ. وإذا وجدت أن الـ hydration في تطبيقك لا يحدث فورًا، فانظر فيما يؤثر في استقرار التطبيق وأعد الهيكلة لتجنب التسبب في هذا التأخير.

### تصحيح أخطاء استقرار التطبيق {#debugging-application-stability}

تساعد الأداة `provideStabilityDebugging` على تحديد سبب عجز تطبيقك عن الاستقرار. وتتوفر هذه الأداة افتراضيًا في وضع التطوير عند استخدام `provideClientHydration`. ويمكنك أيضًا إضافتها يدويًا إلى الـ providers الخاصة بالتطبيق لاستخدامها في الـ bundles الخاصة بالإنتاج أو عند استخدام SSR بدون hydration، على سبيل المثال. وتسجّل هذه الميزة معلومات في وحدة التحكم (console) إذا استغرق استقرار التطبيق وقتًا أطول من المتوقع.

```typescript
import {provideStabilityDebugging} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import 'zone.js/plugins/task-tracking'; // Use if you have Zone.js with `provideZoneChangeDetection`

bootstrapApplication(App, {
  providers: [provideStabilityDebugging()],
});
```

عند تفعيلها، تسجّل الأداة المهام المعلّقة (`PendingTasks`) في وحدة التحكم. وإذا كان تطبيقك يستخدم Zone.js، فيمكنك أيضًا استيراد `zone.js/plugins/task-tracking` لمعرفة المهام الكبيرة (macrotask) التي تمنع Angular Zone من الاستقرار. ويوفر هذا الـ plugin الـ stack trace لإنشاء المهمة الكبيرة، مما يساعدك فعليًا على تحديد مصدر التأخير.

IMPORTANT: لا يزيل Angular الـ task tracking plugin في zone.js ولا هذه الأداة من الـ bundles الخاصة بالإنتاج. لا تستخدمهما إلا لتصحيح الأخطاء المؤقت المتعلق بمشكلات الاستقرار أثناء التطوير، بما في ذلك تصحيح أخطاء نسخ الإنتاج المحسَّنة.

## I18N

HELPFUL: افتراضيًا، يتخطى Angular عمل hydrate للـ components التي تستخدم كتل i18n، أي أنه يعيد عرض تلك الـ components من الصفر.

لتفعيل الـ hydration لكتل i18n، يمكنك إضافة [`withI18nSupport`](/api/platform-browser/withI18nSupport) إلى استدعاء `provideClientHydration`.

```typescript
import {
  bootstrapApplication,
  provideClientHydration,
  withI18nSupport,
} from '@angular/platform-browser';
...

bootstrapApplication(App, {
  providers: [provideClientHydration(withI18nSupport())]
});
```

## اتساق العرض بين جهة الخادم وجهة العميل {#consistent-rendering-across-server-side-and-client-side}

تجنب إدخال كتل `@if` وغيرها من العبارات الشرطية التي تعرض محتوى مختلفًا أثناء الـ server-side rendering عنه أثناء الـ client-side rendering، مثل استخدام كتلة `@if` مع دالة Angular `isPlatformBrowser`. فهذه الاختلافات في العرض تسبب انزياحات في التخطيط، مما يؤثر سلبًا في تجربة المستخدم النهائي وفي Core Web Vitals.

## مكتبات الطرف الثالث التي تتلاعب بالـ DOM {#third-party-libraries-with-dom-manipulation}

هناك عدد من مكتبات الطرف الثالث التي تعتمد على التلاعب بالـ DOM لتتمكن من العرض. ومخططات D3 مثال بارز على ذلك. كانت هذه المكتبات تعمل بدون hydration، لكنها قد تسبب أخطاء عدم تطابق DOM عند تفعيل الـ hydration. وفي الوقت الحالي، إذا واجهت أخطاء عدم تطابق DOM عند استخدام إحدى هذه المكتبات، فيمكنك إضافة السمة `ngSkipHydration` إلى الـ component الذي يعرض باستخدام تلك المكتبة.

## سكربتات الطرف الثالث التي تتلاعب بالـ DOM {#third-party-scripts-with-dom-manipulation}

كثير من سكربتات الطرف الثالث، مثل أدوات تتبع الإعلانات والتحليلات، تعدّل الـ DOM قبل أن يحدث الـ hydration. وقد تسبب هذه السكربتات أخطاء hydration لأن الصفحة لم تعد تطابق البنية التي يتوقعها Angular. فضّل تأجيل هذا النوع من السكربتات إلى ما بعد الـ hydration متى أمكن. وفكّر في استخدام [`AfterNextRender`](api/core/afterNextRender) لتأخير السكربت حتى تنتهي العمليات التالية للـ hydration.

### الـ CDNs وإضافات المتصفح {#cdns-and-browser-extensions}

يمكن للشيفرة الواقعة خارج تطبيقك أن تغيّر HTML القادم من الخادم (server) قبل أن يبدأ الـ hydration. وغالبًا لا يمكنك رؤية هذه الأخطاء على حاسوبك، لأنها لا تحدث على خادمك المحلي.

**الـ CDNs التي تغيّر HTML.** تغيّر بعض ميزات الـ CDN صفحة HTML وهي في طريقها إلى المتصفح. فمثلًا، تزيل بعض الميزات عقد (node) التعليقات والمسافات البيضاء، لكن الـ hydration يحتاج إليها. ومثال آخر هو ميزة Email Address Obfuscation من Cloudflare، وهي مفعّلة افتراضيًا. تحوّل هذه الميزة عناوين البريد الإلكتروني إلى عناصر (element) مثل `<span class="__cf_email__" data-cfemail="...">`. كما تغيّر روابط `mailto:` وتضيف سكربتًا يعيد المحتوى إلى ما كان عليه. وإذا لم يعمل هذا السكربت قبل بدء الـ hydration، وجد Angular عنصرًا حيث يتوقع نصًا. وخادمك المحلي لا يستخدم الـ CDN، لذا يعمل تطبيقك على حاسوبك ولا يفشل إلا في بيئة الإنتاج.

**إضافات المتصفح.** تغيّر بعض إضافات المتصفح الصفحة قبل أن يبدأ الـ hydration. ومن أمثلتها أدوات النقر للاتصال، وأدوات الترجمة، ومديرو كلمات المرور. ولا يمكنك التحكم في هذه الإضافات. ولا تظهر المشكلة إلا لمن ثبّتها من المستخدمين، لذا قد ترى أخطاءً من بعض المستخدمين فقط.

لإصلاح هذه الأخطاء:

- أضف `ngSkipHydration` إلى الـ host element للـ component المحيط بالمحتوى المتغيّر. أضفه في الـ template الذي تكتب فيه ذلك المحتوى، هكذا: `<app-contact ngSkipHydration><a href="tel:...">...</a></app-contact>`. وعندئذٍ يعرض Angular هذا المحتوى من جديد في المتصفح، فتزول التغييرات. ولا يمكنك استخدام هذه السمة (attribute) إلا على الـ host elements للـ components، لذا لا يمكنك إضافتها إلى العنصر `<a>`. اقرأ المزيد في [كيفية تخطي الـ hydration](#how-to-skip-hydration-for-particular-components).
- أوقف ميزة الـ CDN لتطبيقك. في Cloudflare، أوقف [Email Address Obfuscation](https://developers.cloudflare.com/waf/tools/scrape-shield/email-address-obfuscation/) من إعدادات الأمان، أو استخدم [Configuration Rule](https://developers.cloudflare.com/rules/configuration-rules/settings/) لإيقافها لأسماء المضيفين الخاصة بتطبيقك.

NOTE: لا تفيد تعليقات `<!--email_off-->` من Cloudflare في الـ templates الخاصة بـ Angular، لأن المصرِّف (compiler) يزيل التعليقات من الـ templates.

## الـ incremental hydration {#incremental-hydration}

الـ incremental hydration شكل متقدم من الـ hydration يتيح تحكمًا أدق في وقت حدوث الـ hydration. راجع [دليل الـ incremental hydration](guide/incremental-hydration) لمزيد من المعلومات.
