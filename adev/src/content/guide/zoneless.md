# Angular من دون ZoneJS (Zoneless)

## لماذا نستخدم Zoneless؟ {#why-use-zoneless}

المزايا الرئيسية لإزالة ZoneJS بوصفه dependency هي:

- **تحسين الأداء**: تستخدم ZoneJS أحداث (event) الـ DOM والمهام غير المتزامنة (async) بوصفها مؤشرات على أن حالة (state) التطبيق _ربما_ تحدّثت، ثم تطلق مزامنة التطبيق لتشغيل الـ change detection على الـ views الخاصة بالتطبيق. ولا تملك ZoneJS أي علم بما إذا كانت حالة التطبيق قد تغيّرت فعلًا، لذا تُطلَق هذه المزامنة أكثر من اللازم.
- **تحسين مؤشرات Core Web Vitals**: تجلب ZoneJS قدرًا لا بأس به من العبء الإضافي، سواء في حجم الحمولة أو في وقت بدء التشغيل.
- **تجربة تصحيح أخطاء أفضل**: تجعل ZoneJS تصحيح الشيفرة أصعب. فالـ stack traces أصعب فهمًا مع ZoneJS. ومن الصعب أيضًا أن تفهم متى تتعطل الشيفرة بسبب وجودها خارج Angular Zone.
- **توافق أفضل مع المنظومة البرمجية**: تعمل ZoneJS بترقيع الـ APIs الخاصة بالمتصفح، لكنها لا تملك تلقائيًا رقعًا لكل API جديد في المتصفح. وبعض الـ APIs، مثل `async`/`await`، لا يمكن ترقيعها بفعالية ويجب تحويلها إلى صياغة أقدم لتعمل مع ZoneJS. وأحيانًا تكون بعض مكتبات المنظومة غير متوافقة مع الطريقة التي ترقّع بها ZoneJS الـ APIs الأصلية. وتضمن إزالة ZoneJS بوصفه dependency توافقًا أفضل على المدى الطويل، لأنها تزيل مصدرًا للتعقيد وللترقيع الديناميكي (monkey patching) وللصيانة المستمرة.

## تفعيل Zoneless في تطبيق {#enabling-zoneless-in-an-application}

Zoneless هو الافتراضي في Angular v21+، لذا لا تحتاج إلى فعل أي شيء لتفعيله. وينبغي أن تتحقق من أن `provideZoneChangeDetection` غير مستخدم في أي مكان لتجاوز الإعداد الافتراضي.

إذا كنت تستخدم Angular v20، فمكّن الـ change detection من دون Zone بإضافة `provideZonelessChangeDetection()` عند الـ bootstrap:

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

ينبغي لتطبيقات Zoneless أن تزيل ZoneJS كليًا من البناء لتقليل حجم الـ bundle. وتُحمَّل ZoneJS عادةً
عبر خيار `polyfills` في `angular.json`، ضمن هدفَي `build` و`test` كليهما. أزل `zone.js`
و`zone.js/testing` من كليهما لإزالتها من البناء. أما المشاريع التي تستخدم ملف `polyfills.ts` صريحًا
فينبغي أن تزيل `import 'zone.js';` و`import 'zone.js/testing';` من ذلك الملف.

بعد إزالة ZoneJS من البناء، لا تعود هناك حاجة إلى الـ dependency `zone.js` أيضًا، ويمكن
إزالة الـ package كليًا:

```shell
npm uninstall zone.js
```

## متطلبات التوافق مع Zoneless {#requirements-for-zoneless-compatibility}

يعتمد Angular على إشعارات من الـ APIs الأساسية ليحدد متى يشغّل الـ change detection وعلى أي views.
وتشمل هذه الإشعارات:

- `ChangeDetectorRef.markForCheck` (يستدعيه `AsyncPipe` تلقائيًا)
- `ComponentRef.setInput`
- تحديث signal يُقرأ في الـ template
- الـ callbacks الخاصة بمستمعي (listener) الـ host أو الـ template المربوطة
- إرفاق view وُسم بأنه يحتاج إلى تحديث (dirty) بواسطة أحد ما سبق

### الـ components المتوافقة مع `OnPush` {#onpush-compatible-components}

من الطرق التي تضمن أن الـ component يستخدم آليات الإشعار الصحيحة المذكورة أعلاه
أن تستخدم [ChangeDetectionStrategy.OnPush](/best-practices/skipping-subtrees#using-onpush).

استراتيجية الـ change detection `OnPush` ليست إلزامية، لكنها خطوة موصى بها نحو التوافق مع Zoneless في الـ components الخاصة بالتطبيق. ولا يمكن دائمًا للـ components الخاصة بالمكتبات أن تستخدم `ChangeDetectionStrategy.OnPush`.
فعندما يكون الـ component الخاص بالمكتبة مضيفًا للـ components الخاصة بالمستخدم التي قد تستخدم `ChangeDetectionStrategy.Eager`، لا يمكنه استخدام `OnPush`، لأن ذلك سيمنع تحديث الـ component الابن (child) إذا لم يكن متوافقًا مع `OnPush` وكان يعتمد على ZoneJS لإطلاق الـ change detection. ويمكن للـ components أن تستخدم استراتيجية `Eager` ما دامت تُعلم Angular عندما يلزم تشغيل الـ change detection (باستدعاء `markForCheck`، أو باستخدام الـ signals، أو `AsyncPipe`، وما إلى ذلك).
أما أن يكون الـ component مضيفًا لـ component خاص بالمستخدم فيعني استخدام API مثل `ViewContainerRef.createComponent`، لا مجرد استضافة جزء من template مأخوذ من component المستخدم (أي الـ content projection أو استخدام input من نوع template ref).

### إزالة `NgZone.onMicrotaskEmpty` أو `NgZone.onUnstable` أو `NgZone.isStable` أو `NgZone.onStable` {#remove-ngzoneonmicrotaskempty-ngzoneonunstable-ngzoneisstable-or-ngzoneonstable}

تحتاج التطبيقات والمكتبات إلى إزالة استخدامات `NgZone.onMicrotaskEmpty` و`NgZone.onUnstable` و`NgZone.onStable`.
فلن تُصدر هذه الـ observables أي قيمة عندما يفعّل التطبيق الـ change detection من دون Zone.
وبالمثل، ستكون `NgZone.isStable` دائمًا `true`، ولا ينبغي استخدامها شرطًا لتنفيذ الشيفرة.

تُستخدم `NgZone.onMicrotaskEmpty` و`NgZone.onStable` في الغالب للانتظار حتى يُكمل Angular
الـ change detection قبل تنفيذ مهمة. ويمكن بدلًا منهما استخدام `afterNextRender`
إذا كان المطلوب انتظار change detection واحد، أو `afterEveryRender` إذا كان هناك شرط قد يمتد
عبر عدة دورات من الـ change detection. وفي حالات أخرى، استُخدمت هذه الـ observables لأنها كانت
مألوفة وتوقيتها مشابه لما هو مطلوب. ويمكن بدلًا منها استخدام الـ APIs الأبسط أو الأكثر مباشرة في الـ DOM،
مثل `MutationObserver` عندما تحتاج الشيفرة إلى انتظار حالة (state) معينة في الـ DOM (بدلًا من انتظارها بشكل غير مباشر
عبر الـ render hooks في Angular).

<docs-callout title="NgZone.run وNgZone.runOutsideAngular متوافقتان مع Zoneless">
لا تلزم إزالة `NgZone.run` و`NgZone.runOutsideAngular` لكي تكون الشيفرة متوافقة مع
تطبيقات Zoneless. بل إن إزالة هذه الاستدعاءات قد تؤدي إلى تراجع في أداء المكتبات
المستخدمة في تطبيقات ما تزال تعتمد على ZoneJS.
</docs-callout>

### الـ `PendingTasks` للـ server-side rendering (SSR) {#pendingtasks-for-server-side-rendering-ssr}

إذا كنت تستخدم SSR مع Angular، فربما تعلم أنه يعتمد على ZoneJS للمساعدة في تحديد متى يصبح التطبيق
«مستقرًا» ويمكن إجراء الـ serialization له. فإذا كانت هناك مهام غير متزامنة (asynchronous) ينبغي أن تمنع الـ serialization، فعلى التطبيق الذي
لا يستخدم ZoneJS أن يُعلم Angular بها عبر الـ service [PendingTasks](/api/core/PendingTasks). وسينتظر
الـ serialization أول لحظة تكون فيها جميع المهام المعلقة قد أُزيلت.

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
يظل التطبيق غير مستقر حتى يُصدر الـ observable قيمة، أو يكتمل، أو يرمي خطأً، أو يُلغى الـ subscription الخاص به.

```typescript
readonly myObservableState = someObservable.pipe(pendingUntilEvent());
```

يستخدم إطار العمل (framework) هذا الـ service داخليًا أيضًا لمنع الـ serialization حتى تكتمل المهام غير المتزامنة. وتشمل هذه المهام، على سبيل المثال لا الحصر، عملية تنقل جارية في الـ router وطلب `HttpClient` لم يكتمل بعد.

### الـ reactive forms في تطبيقات Zoneless {#reactive-forms-in-zoneless-applications}

تحدّث عمليات تعديل الـ form model في الـ reactive forms (أي `setValue` و`patchValue` و`FormArray.push` وما شابهها من الـ APIs) حالة (state) النموذج وتُصدر قيمًا عبر الـ observables الخاصة به، لكنها لا تجدول تلقائيًا الـ change detection للـ component.

إذا كان template ما يعتمد على حالة الـ reactive forms، فاربط الـ observables الخاصة بالنماذج بإشعار لـ change detection (مثل `ChangeDetectorRef.markForCheck()`)، أو اعكس البيانات عبر signals يستهلكها الـ template.

## الاختبار وتصحيح الأخطاء {#testing-and-debugging}

### استخدام Zoneless في `TestBed` {#using-zoneless-in-testbed}

يستخدم `TestBed` الـ change detection من دون Zone افتراضيًا، حتى عند تحميل `zone.js` عبر `polyfills`.

لاستخدام الـ change detection المعتمد على Zone في اختبار، أضف `provideZoneChangeDetection()` إلى الـ providers الخاصة بـ `TestBed`. أما إضافة `provideZonelessChangeDetection()` فاختيارية:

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
الـ change detection على العمل حين ربما لم يكن Angular ليجدوله
من نفسه. وينبغي أن تتأكد الاختبارات من أن هذه الإشعارات
تحدث فعلًا، وأن تترك لـ Angular تحديد توقيت مزامنة
الحالة (state) بدلًا من فرض حدوثها يدويًا في الاختبار.

بالنسبة إلى مجموعات الاختبارات الموجودة، يُعد استخدام `fixture.detectChanges()` نمطًا شائعًا،
ومن المرجح ألا يستحق تحويلها إلى
`await fixture.whenStable()` العناء. وسيظل `TestBed` يفرض أن
يكون الـ component الخاص بالـ fixture متوافقًا مع `OnPush`، ويرمي `ExpressionChangedAfterItHasBeenCheckedError`
إذا وجد أن قيم الـ template حُدِّثت من دون
إشعار بالتغيير (أي `fixture.componentInstance.someValue = 'newValue';`).
فإذا كان الـ component مستخدمًا في الإنتاج، فينبغي معالجة هذه المشكلة بتحديث
الـ component ليستخدم الـ signals للحالة أو ليستدعي `ChangeDetectorRef.markForCheck()`.
وإذا كان الـ component مستخدمًا فقط بوصفه wrapper للاختبار ولا يُستخدم أبدًا في تطبيق،
فمن المقبول أن تستخدم له `ChangeDetectionStrategy.Eager` وأن تستدعي `fixture.changeDetectorRef.markForCheck()`.

IMPORTANT: ينتمي `fixture.changeDetectorRef` إلى الـ host view الخاص بالـ fixture، لذا فإن `markForCheck()` الخاصة به
لا تحدّث الـ template الخاص بـ component يستخدم `OnPush`. ولا ينبغي أن تحتاج الـ components الخاصة بتطبيقك إليه
في الاختبارات. فإذا احتاج اختبار إليه، فالـ component عادةً ليس تفاعليًا (reactive) بالكامل أو ليس
[متوافقًا مع Zoneless](#requirements-for-zoneless-compatibility).

### فحص في وضع التصحيح للتأكد من اكتشاف التحديثات {#debug-mode-check-to-ensure-updates-are-detected}

IMPORTANT: `provideCheckNoChangesConfig` في مرحلة [معاينة للمطورين (developer preview)](reference/releases#developer-preview).

يوفر Angular أيضًا أداة إضافية تساعد على التحقق من أن التطبيق يُجري
تحديثات الحالة (state) بطريقة متوافقة مع Zoneless. إذ يمكن استخدام `provideCheckNoChangesConfig({exhaustive: true, interval: <milliseconds>})`
للتحقق دوريًا من عدم تحديث أي binding
من دون إشعار. ويرمي Angular الخطأ `ExpressionChangedAfterItHasBeenCheckedError`
إذا وُجد binding محدَّث ما كان ليُحدَّث بالـ change detection
من دون Zone.
