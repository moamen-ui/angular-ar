# Angular من دون ZoneJS (Zoneless)

## لماذا نستخدم Zoneless؟ {#why-use-zoneless}

المزايا الرئيسية لإزالة ZoneJS من التبعيات (dependencies) هي:

- **تحسين الأداء**: تستخدم ZoneJS أحداث DOM والمهام غير المتزامنة (async) بوصفها مؤشرات على أن حالة (state) التطبيق _ربما_ تحدّثت، ثم تطلق مزامنة التطبيق لتشغيل كشف التغييرات (change detection) على عروض (views) التطبيق. ولا تملك ZoneJS أي علم بما إذا كانت حالة التطبيق قد تغيّرت فعلًا، لذا تُطلَق هذه المزامنة أكثر من اللازم.
- **تحسين مؤشرات Core Web Vitals**: تجلب ZoneJS قدرًا لا بأس به من العبء الإضافي، سواء في حجم الحمولة أو في وقت بدء التشغيل.
- **تجربة تصحيح أخطاء أفضل**: تجعل ZoneJS تصحيح الشيفرة (code) أصعب. فتتبعات المكدس (stack traces) أصعب فهمًا مع ZoneJS. ومن الصعب أيضًا أن تفهم متى تتعطل الشيفرة بسبب وجودها خارج Angular Zone.
- **توافق أفضل مع المنظومة البرمجية**: تعمل ZoneJS بترقيع واجهات برمجة المتصفح، لكنها لا تملك تلقائيًا رقعًا لكل واجهة برمجية جديدة في المتصفح. وبعض الواجهات، مثل `async`/`await`، لا يمكن ترقيعها بفعالية ويجب تحويلها إلى صياغة أقدم لتعمل مع ZoneJS. وأحيانًا تكون بعض مكتبات المنظومة غير متوافقة مع الطريقة التي ترقّع بها ZoneJS الواجهات الأصلية. وتضمن إزالة ZoneJS من التبعيات توافقًا أفضل على المدى الطويل، لأنها تزيل مصدرًا للتعقيد وللترقيع الديناميكي (monkey patching) وللصيانة المستمرة.

## تفعيل Zoneless في تطبيق {#enabling-zoneless-in-an-application}

Zoneless هو الافتراضي في Angular v21+، لذا لا تحتاج إلى فعل أي شيء لتفعيله. وينبغي أن تتحقق من أن `provideZoneChangeDetection` غير مستخدم في أي مكان لتجاوز الإعداد الافتراضي.

إذا كنت تستخدم Angular v20، فمكّن كشف التغييرات من دون Zone بإضافة `provideZonelessChangeDetection()` عند الإقلاع (bootstrap):

```ts {header: 'standalone bootstrap'}
bootstrapApplication(MyApp, {providers: [provideZonelessChangeDetection()]});
```

```ts {header: 'NgModule bootstrap'}
platformBrowser().bootstrapModule(AppModule);

@NgModule({
  providers: [provideZonelessChangeDetection()],
})
export class AppModule {}
```

## إزالة ZoneJS {#removing-zonejs}

ينبغي لتطبيقات Zoneless أن تزيل ZoneJS كليًا من البناء (build) لتقليل حجم الحزمة (bundle). وتُحمَّل ZoneJS عادةً
عبر خيار `polyfills` في `angular.json`، ضمن هدفَي `build` و`test` كليهما. أزل `zone.js`
و`zone.js/testing` من كليهما لإزالتها من البناء. أما المشاريع التي تستخدم ملف `polyfills.ts` صريحًا
فينبغي أن تزيل `import 'zone.js';` و`import 'zone.js/testing';` من ذلك الملف.

بعد إزالة ZoneJS من البناء، لا تعود هناك حاجة إلى التبعية `zone.js` أيضًا، ويمكن
إزالة الحزمة كليًا:

```shell
npm uninstall zone.js
```

## متطلبات التوافق مع Zoneless {#requirements-for-zoneless-compatibility}

يعتمد Angular على إشعارات من الواجهات البرمجية الأساسية ليحدد متى يشغّل كشف التغييرات وعلى أي العروض.
وتشمل هذه الإشعارات:

- `ChangeDetectorRef.markForCheck` (يستدعيه `AsyncPipe` تلقائيًا)
- `ComponentRef.setInput`
- تحديث إشارة (signal) تُقرأ في قالب (template)
- دوال رد النداء (callbacks) لمستمعي العنصر المضيف أو القالب المربوطة
- إرفاق عرض وُسم بأنه يحتاج إلى تحديث (dirty) بواسطة أحد ما سبق

### المكوّنات المتوافقة مع `OnPush` {#onpush-compatible-components}

من الطرق التي تضمن أن المكوّن (component) يستخدم آليات الإشعار الصحيحة المذكورة أعلاه
أن تستخدم [ChangeDetectionStrategy.OnPush](/best-practices/skipping-subtrees#using-onpush).

استراتيجية كشف التغييرات `OnPush` ليست إلزامية، لكنها خطوة موصى بها نحو التوافق مع Zoneless في مكوّنات التطبيق. ولا يمكن دائمًا لمكوّنات المكتبات أن تستخدم `ChangeDetectionStrategy.OnPush`.
فعندما يكون مكوّن المكتبة مضيفًا لمكوّنات المستخدم التي قد تستخدم `ChangeDetectionStrategy.Eager`، لا يمكنه استخدام `OnPush`، لأن ذلك سيمنع تحديث المكوّن الابن إذا لم يكن متوافقًا مع `OnPush` وكان يعتمد على ZoneJS لإطلاق كشف التغييرات. ويمكن للمكوّنات أن تستخدم استراتيجية `Eager` ما دامت تُعلم Angular عندما يلزم تشغيل كشف التغييرات (باستدعاء `markForCheck`، أو باستخدام الإشارات، أو `AsyncPipe`، وما إلى ذلك).
أما أن يكون المكوّن مضيفًا لمكوّن مستخدم فيعني استخدام واجهة برمجية مثل `ViewContainerRef.createComponent`، لا مجرد استضافة جزء من قالب مأخوذ من مكوّن المستخدم (أي إسقاط المحتوى (content projection) أو استخدام مُدخل من نوع مرجع قالب).

### إزالة `NgZone.onMicrotaskEmpty` أو `NgZone.onUnstable` أو `NgZone.isStable` أو `NgZone.onStable` {#remove-ngzoneonmicrotaskempty-ngzoneonunstable-ngzoneisstable-or-ngzoneonstable}

تحتاج التطبيقات والمكتبات إلى إزالة استخدامات `NgZone.onMicrotaskEmpty` و`NgZone.onUnstable` و`NgZone.onStable`.
فلن تُصدر هذه الكائنات القابلة للمراقبة (observables) أي قيمة عندما يفعّل التطبيق كشف التغييرات من دون Zone.
وبالمثل، ستكون `NgZone.isStable` دائمًا `true`، ولا ينبغي استخدامها شرطًا لتنفيذ الشيفرة.

تُستخدم `NgZone.onMicrotaskEmpty` و`NgZone.onStable` في الغالب للانتظار حتى يُكمل Angular
كشف التغييرات قبل تنفيذ مهمة. ويمكن بدلًا منهما استخدام `afterNextRender`
إذا كان المطلوب انتظار دورة كشف تغييرات واحدة، أو `afterEveryRender` إذا كان هناك شرط قد يمتد
عبر عدة دورات من كشف التغييرات. وفي حالات أخرى، استُخدمت هذه الكائنات لأنها كانت
مألوفة وتوقيتها مشابه لما هو مطلوب. ويمكن بدلًا منها استخدام واجهات DOM أبسط أو مباشرة،
مثل `MutationObserver` عندما تحتاج الشيفرة إلى انتظار حالة معينة في DOM (بدلًا من انتظارها بشكل غير مباشر
عبر خطّافات العرض (render hooks) في Angular).

<docs-callout title="NgZone.run وNgZone.runOutsideAngular متوافقتان مع Zoneless">
لا تلزم إزالة `NgZone.run` و`NgZone.runOutsideAngular` لكي تكون الشيفرة متوافقة مع
تطبيقات Zoneless. بل إن إزالة هذه الاستدعاءات قد تؤدي إلى تراجع في أداء المكتبات
المستخدمة في تطبيقات ما تزال تعتمد على ZoneJS.
</docs-callout>

### `PendingTasks` في العرض من جهة الخادم (SSR) {#pendingtasks-for-server-side-rendering-ssr}

إذا كنت تستخدم SSR مع Angular، فربما تعلم أنه يعتمد على ZoneJS للمساعدة في تحديد متى يصبح التطبيق
«مستقرًا» ويمكن تسلسله (serialization). فإذا كانت هناك مهام غير متزامنة ينبغي أن تمنع التسلسل، فعلى التطبيق الذي
لا يستخدم ZoneJS أن يُعلم Angular بها عبر خدمة [PendingTasks](/api/core/PendingTasks). وسينتظر
التسلسل أول لحظة تكون فيها جميع المهام المعلقة قد أُزيلت.

أبسط استخدامين للمهام المعلقة هما عبر الدالة `run`:

```typescript
const taskService = inject(PendingTasks);
taskService.run(async () => {
  const someResult = await doSomeWorkThatNeedsToBeRendered();
  this.someState.set(someResult);
});
```

وفي حالات الاستخدام الأكثر تعقيدًا، يمكنك إضافة مهمة معلقة وإزالتها يدويًا:

```typescript
const taskService = inject(PendingTasks);
const taskCleanup = taskService.add();
try {
  await doSomeWorkThatNeedsToBeRendered();
} catch {
  // handle error
} finally {
  taskCleanup();
}
```

إضافةً إلى ذلك، تضمن الدالة المساعدة [pendingUntilEvent](/api/core/rxjs-interop/pendingUntilEvent) في `rxjs-interop` أن
يظل التطبيق غير مستقر حتى يُصدر الكائن القابل للمراقبة قيمة، أو يكتمل، أو يرمي خطأً، أو يُلغى الاشتراك فيه.

```typescript
readonly myObservableState = someObservable.pipe(pendingUntilEvent());
```

يستخدم إطار العمل هذه الخدمة داخليًا أيضًا لمنع التسلسل حتى تكتمل المهام غير المتزامنة. وتشمل هذه المهام، على سبيل المثال لا الحصر، عملية تنقل جارية في الموجِّه (Router) وطلب `HttpClient` لم يكتمل بعد.

### النماذج التفاعلية في تطبيقات Zoneless {#reactive-forms-in-zoneless-applications}

تحدّث عمليات تعديل نموذج البيانات في النماذج التفاعلية (reactive forms) (أي `setValue` و`patchValue` و`FormArray.push` وما شابهها من الواجهات البرمجية) حالة النموذج وتُصدر قيمًا عبر الكائنات القابلة للمراقبة الخاصة به، لكنها لا تجدول تلقائيًا كشف التغييرات في المكوّن.

إذا كان قالب ما يعتمد على حالة النماذج التفاعلية، فاربط الكائنات القابلة للمراقبة في النماذج بإشعار لكشف التغييرات (مثل `ChangeDetectorRef.markForCheck()`)، أو اعكس البيانات عبر إشارات يستهلكها القالب.

## الاختبار وتصحيح الأخطاء {#testing-and-debugging}

### استخدام Zoneless في `TestBed` {#using-zoneless-in-testbed}

يستخدم `TestBed` كشف التغييرات من دون Zone افتراضيًا، حتى عند تحميل `zone.js` عبر `polyfills`.

لاستخدام كشف التغييرات المعتمد على Zone في اختبار، أضف `provideZoneChangeDetection()` إلى مزوّدي `TestBed`. أما إضافة `provideZonelessChangeDetection()` فاختيارية:

```typescript
TestBed.configureTestingModule({
  // Optional: include the provider to force the testing environment
  // uses the same zoneless behavior as a zoneless application.
  providers: [provideZonelessChangeDetection()],
});

const fixture = TestBed.createComponent(MyComponent);
await fixture.whenStable();
```

لضمان أن يكون سلوك الاختبارات أقرب ما يمكن إلى سلوك شيفرة الإنتاج،
تجنّب استخدام `fixture.detectChanges()` متى أمكن. فهو يُجبر
كشف التغييرات على العمل حين ربما لم يكن Angular ليجدوله
من نفسه. وينبغي أن تتأكد الاختبارات من أن هذه الإشعارات
تحدث فعلًا، وأن تترك لـ Angular تحديد توقيت مزامنة
الحالة بدلًا من فرض حدوثها يدويًا في الاختبار.

بالنسبة إلى مجموعات الاختبارات الموجودة، يُعد استخدام `fixture.detectChanges()` نمطًا شائعًا،
ومن المرجح ألا يستحق تحويلها إلى
`await fixture.whenStable()` العناء. وسيظل `TestBed` يفرض أن
يكون مكوّن تجهيزة الاختبار (fixture) متوافقًا مع `OnPush`، ويرمي `ExpressionChangedAfterItHasBeenCheckedError`
إذا وجد أن قيم القالب حُدِّثت من دون
إشعار بالتغيير (أي `fixture.componentInstance.someValue = 'newValue';`).
فإذا كان المكوّن مستخدمًا في الإنتاج، فينبغي معالجة هذه المشكلة بتحديث
المكوّن ليستخدم الإشارات للحالة أو ليستدعي `ChangeDetectorRef.markForCheck()`.
وإذا كان المكوّن مستخدمًا فقط بوصفه غلافًا للاختبار ولا يُستخدم أبدًا في تطبيق،
فمن المقبول أن تستخدم له `ChangeDetectionStrategy.Eager` وأن تستدعي `fixture.changeDetectorRef.markForCheck()`.

IMPORTANT: ينتمي `fixture.changeDetectorRef` إلى العرض المضيف لتجهيزة الاختبار، لذا فإن `markForCheck()` الخاصة به
لا تحدّث قالب مكوّن يستخدم `OnPush`. ولا ينبغي أن تحتاج مكوّنات تطبيقك إليه
في الاختبارات. فإذا احتاج اختبار إليه، فالمكوّن عادةً ليس تفاعليًا بالكامل أو ليس
[متوافقًا مع Zoneless](#requirements-for-zoneless-compatibility).

### فحص في وضع التصحيح للتأكد من اكتشاف التحديثات {#debug-mode-check-to-ensure-updates-are-detected}

IMPORTANT: `provideCheckNoChangesConfig` في مرحلة [معاينة للمطورين](reference/releases#developer-preview).

يوفر Angular أيضًا أداة إضافية تساعد على التحقق من أن التطبيق يُجري
تحديثات الحالة بطريقة متوافقة مع Zoneless. إذ يمكن استخدام `provideCheckNoChangesConfig({exhaustive: true, interval: <milliseconds>})`
للتحقق دوريًا من عدم تحديث أي ربط (binding)
من دون إشعار. ويطلق Angular الخطأ `ExpressionChangedAfterItHasBeenCheckedError`
إذا وُجد ربط محدَّث ما كان ليُحدَّث بكشف التغييرات
من دون Zone.
