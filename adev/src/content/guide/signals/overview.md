<docs-decorative-header title="إشارات Angular" imgSrc="adev/src/assets/images/signals.svg"> <!-- markdownlint-disable-line -->
إشارات Angular (Angular Signals) نظام يتتبّع بدقة كيف وأين تُستخدم الحالة (state) في تطبيقك، مما يتيح لإطار العمل تحسين تحديثات العرض.
</docs-decorative-header>

TIP: اطّلع على [الأساسيات](essentials/signals) في Angular قبل الخوض في هذا الدليل الشامل.

## ما الإشارات؟ {#what-are-signals}

**الإشارة** (signal) غلاف حول قيمة يُعلم المستهلكين المهتمين بها عندما تتغير تلك القيمة. يمكن أن تحتوي الإشارات على أي قيمة، من القيم الأولية إلى هياكل البيانات المعقدة.

تقرأ قيمة الإشارة باستدعاء دالة الجلب (getter) الخاصة بها، وهو ما يتيح لـ Angular تتبّع أماكن استخدام الإشارة.

تكون الإشارات إما _قابلة للكتابة_ أو _للقراءة فقط_.

### الإشارات القابلة للكتابة {#writable-signals}

توفّر الإشارات القابلة للكتابة واجهة برمجية لتحديث قيمها مباشرة. تنشئ إشارة قابلة للكتابة باستدعاء الدالة `signal` مع القيمة الأولية للإشارة:

```ts
const count = signal(0);

// Signals are getter functions - calling them reads their value.
console.log('The count is: ' + count());
```

لتغيير قيمة إشارة قابلة للكتابة، يمكنك إما استخدام `.set()` مباشرةً:

```ts
count.set(3);
```

أو استخدام العملية `.update()` لحساب قيمة جديدة من القيمة السابقة:

```ts
// Increment the count by 1.
count.update((value) => value + 1);
```

نوع الإشارات القابلة للكتابة هو `WritableSignal`.

#### تحويل الإشارات القابلة للكتابة إلى إشارات للقراءة فقط {#converting-writable-signals-to-readonly}

يوفّر `WritableSignal` الدالة `asReadonly()` الذي يُرجع نسخة للقراءة فقط من الإشارة. يفيد هذا عندما تريد إتاحة قيمة الإشارة للمستهلكين دون السماح لهم بتعديلها مباشرة:

```ts
@Service()
export class CounterState {
  // Private writable state
  private readonly _count = signal(0);

  readonly count = this._count.asReadonly(); // public readonly

  increment() {
    this._count.update((v) => v + 1);
  }
}

@Component({/* ... */})
export class AwesomeCounter {
  state = inject(CounterState);

  count = this.state.count; // can read but not modify

  increment() {
    this.state.increment();
  }
}
```

تعكس الإشارة المخصصة للقراءة فقط أي تغييرات تُجرى على الإشارة الأصلية القابلة للكتابة، لكن لا يمكن تعديلها باستخدام الدالتين `set()` أو `update()`.

IMPORTANT: **لا** تحتوي الإشارات المخصصة للقراءة فقط على أي آلية مدمجة تمنع التعديل العميق لقيمتها.

### الإشارات المحسوبة {#computed-signals}

**الإشارات المحسوبة** (computed signals) إشارات للقراءة فقط تشتق قيمتها من إشارات أخرى. تعرّف الإشارات المحسوبة باستخدام الدالة `computed` مع تحديد طريقة الاشتقاق:

```typescript
const count: WritableSignal<number> = signal(0);
const doubleCount: Signal<number> = computed(() => count() * 2);
```

تعتمد الإشارة `doubleCount` على الإشارة `count`. وكلما تحدّثت `count`، يعرف Angular أن `doubleCount` تحتاج إلى التحديث أيضًا.

#### الإشارات المحسوبة تُقيَّم عند الحاجة وتُخزَّن نتائجها {#computed-signals-are-both-lazily-evaluated-and-memoized}

لا تُنفَّذ دالة الاشتقاق الخاصة بـ `doubleCount` لحساب قيمتها إلا عند أول قراءة لـ `doubleCount`. بعد ذلك تُخزَّن القيمة المحسوبة مؤقتًا، وإذا قرأت `doubleCount` مرة أخرى فستُرجع القيمة المخزّنة دون إعادة الحساب.

إذا غيّرت `count` بعد ذلك، يعرف Angular أن القيمة المخزّنة لـ `doubleCount` لم تعد صالحة، وعند قراءتك `doubleCount` في المرة التالية ستُحسب قيمتها الجديدة.

ونتيجة لذلك، يمكنك بأمان تنفيذ عمليات اشتقاق مكلفة حسابيًا داخل الإشارات المحسوبة، مثل تصفية المصفوفات.

#### الإشارات المحسوبة ليست إشارات قابلة للكتابة {#computed-signals-are-not-writable-signals}

لا يمكنك تعيين قيم مباشرةً لإشارة محسوبة. أي أن

```ts
doubleCount.set(3);
```

يُنتج خطأ في التصريف (compile)، لأن `doubleCount` ليست `WritableSignal`.

#### تبعيات الإشارات المحسوبة ديناميكية {#computed-signal-dependencies-are-dynamic}

لا تُتتبَّع إلا الإشارات التي تُقرأ فعليًا أثناء الاشتقاق. مثلًا، في `computed` التالية لا تُقرأ الإشارة `count` إلا إذا كانت قيمة الإشارة `showCount` هي true:

```ts
const showCount = signal(false);
const count = signal(0);
const conditionalCount = computed(() => {
  if (showCount()) {
    return `The count is ${count()}.`;
  } else {
    return 'Nothing to see here!';
  }
});
```

عند قراءة `conditionalCount`، إذا كانت `showCount` تساوي `false` تُرجَع الرسالة "Nothing to see here!" _دون_ قراءة الإشارة `count`. وهذا يعني أنك إذا حدّثت `count` لاحقًا _فلن_ يؤدي ذلك إلى إعادة حساب `conditionalCount`.

إذا ضبطت `showCount` على `true` ثم قرأت `conditionalCount` مرة أخرى، فسيُعاد تنفيذ الاشتقاق ويسلك الفرع الذي تكون فيه `showCount` تساوي `true`، ويُرجع الرسالة التي تعرض قيمة `count`. ومن ثَمّ سيؤدي تغيير `count` إلى إبطال القيمة المخزّنة لـ `conditionalCount`.

لاحظ أن التبعيات يمكن أن تُحذف أثناء الاشتقاق كما يمكن أن تُضاف. فإذا أعدت لاحقًا ضبط `showCount` على `false`، فلن تُعَدّ `count` بعد ذلك تبعية لـ `conditionalCount`.

## السياقات التفاعلية {#reactive-contexts}

**السياق التفاعلي** (reactive context) حالة في وقت التشغيل يراقب فيها Angular عمليات قراءة الإشارات لإنشاء تبعية (dependency). الشيفرة التي تقرأ الإشارة هي _المستهلك_، والإشارة المقروءة هي _المنتِج_.

يدخل Angular تلقائيًا في سياق تفاعلي عند:

- تنفيذ دالة رد النداء (callback) الخاصة بـ `effect` أو `afterRenderEffect`.
- تقييم إشارة `computed`.
- تقييم `linkedSignal`.
- تقييم دالة params الخاصة بـ `resource`.
- عرض قالب (template) مكوّن (component) (بما في ذلك الربط في [خاصية host](guide/components/host-elements#binding-to-the-host-element)).

أثناء هذه العمليات، ينشئ Angular اتصالًا _حيًّا_. وإذا تغيرت إشارة متتبَّعة، فسيعيد Angular تشغيل المستهلك _في وقت لاحق_.

### التأكد من السياق التفاعلي {#asserts-the-reactive-context}

يوفّر Angular الدالة المساعدة `assertNotInReactiveContext` للتأكد من أن الشيفرة لا تُنفَّذ داخل سياق تفاعلي. مرّر مرجعًا إلى الدالة المستدعية حتى تشير رسالة الخطأ إلى نقطة الدخول الصحيحة في الواجهة البرمجية إذا فشل التأكيد. ينتج عن ذلك رسالة خطأ أوضح وأكثر فائدة من رسالة خطأ عامة عن السياق التفاعلي.

```ts
import {assertNotInReactiveContext} from '@angular/core';

function subscribeToEvents() {
  assertNotInReactiveContext(subscribeToEvents);
  // Safe to proceed - subscription logic here
}
```

### القراءة دون تتبّع التبعيات {#reading-without-tracking-dependencies}

قد ترغب، في حالات نادرة، في تنفيذ شيفرة قد تقرأ إشارات داخل دالة تفاعلية مثل `computed` أو `effect` _دون_ إنشاء تبعية.

على سبيل المثال، افترض أنه عند تغيّر `currentUser` ينبغي تسجيل قيمة `counter`. يمكنك إنشاء `effect` يقرأ الإشارتين:

```ts
effect(() => {
  console.log(`User set to ${currentUser()} and the counter is ${counter()}`);
});
```

سيسجّل هذا المثال رسالة عند تغيّر _أيٍّ_ من `currentUser` أو `counter`. لكن إذا كان ينبغي ألا يعمل التأثير (effect) إلا عند تغيّر `currentUser`، فإن قراءة `counter` عرَضية فقط، ولا ينبغي أن تؤدي تغييرات `counter` إلى تسجيل رسالة جديدة.

يمكنك منع تتبّع قراءة إشارة باستدعاء دالة الجلب الخاصة بها باستخدام `untracked`:

```ts
effect(() => {
  console.log(`User set to ${currentUser()} and the counter is ${untracked(counter)}`);
});
```

تفيد `untracked` أيضًا عندما يحتاج تأثير إلى استدعاء شيفرة خارجية لا ينبغي اعتبارها تبعية:

```ts
effect(() => {
  const user = currentUser();
  untracked(() => {
    // If the `loggingService` reads signals, they won't be counted as
    // dependencies of this effect.
    this.loggingService.log(`User set to ${user}`);
  });
});
```

### السياق التفاعلي والعمليات غير المتزامنة {#reactive-context-and-async-operations}

لا يكون السياق التفاعلي نشطًا إلا للشيفرة المتزامنة. ولن تُتتبَّع أي قراءات للإشارات تحدث بعد حدّ غير متزامن بوصفها تبعيات.

```ts {avoid}
effect(async () => {
  const data = await fetchUserData();
  // Reactive context is lost here - theme() won't be tracked
  console.log(`User: ${data.name}, Theme: ${theme()}`);
});
```

لضمان تتبّع جميع قراءات الإشارات، اقرأ الإشارات قبل `await`. ويشمل ذلك تمريرها كوسائط إلى الدالة المنتظَرة، لأن الوسائط تُقيَّم بشكل متزامن:

```ts {prefer}
effect(async () => {
  const currentTheme = theme(); // Read before await
  const data = await fetchUserData();
  console.log(`User: ${data.name}, Theme: ${currentTheme}`);
});
```

```ts {prefer}
effect(async () => {
  // Also works: signal is read before await (as function argument)
  await renderContent(docContent());
});
```

## عمليات الاشتقاق المتقدمة {#advanced-derivations}

في حين تتعامل `computed` مع عمليات الاشتقاق البسيطة للقراءة فقط، قد تجد نفسك بحاجة إلى حالة قابلة للكتابة تعتمد على إشارات أخرى.
لمزيد من المعلومات، راجع دليل [الحالة التابعة باستخدام linkedSignal](/guide/signals/linked-signal).

جميع واجهات الإشارات البرمجية متزامنة، مثل `signal` و`computed` و`input` وغيرها. لكن التطبيقات كثيرًا ما تحتاج إلى التعامل مع بيانات تتوفر بشكل غير متزامن. يمنحك `Resource` طريقة لدمج البيانات غير المتزامنة في شيفرة تطبيقك القائمة على الإشارات، مع السماح لك بالوصول إلى بياناتها بشكل متزامن. لمزيد من المعلومات، راجع دليل [التفاعلية غير المتزامنة باستخدام الموارد](/guide/signals/resource).

## تنفيذ الآثار الجانبية على واجهات برمجية غير تفاعلية {#executing-side-effects-on-non-reactive-apis}

يُوصى بعمليات الاشتقاق المتزامنة أو غير المتزامنة عندما نريد التفاعل مع تغيّرات الحالة. لكن هذا لا يغطي جميع حالات الاستخدام الممكنة، وستجد نفسك أحيانًا في موقف تحتاج فيه إلى التفاعل مع تغيّرات الإشارات على واجهات برمجية غير تفاعلية. استخدم `effect` أو `afterRenderEffect` لهذه الحالات المحددة. لمزيد من المعلومات، راجع دليل [الآثار الجانبية للواجهات البرمجية غير التفاعلية](/guide/signals/effect).

## قراءة الإشارات في مكوّنات `OnPush` {#reading-signals-in-onpush-components}

عندما تقرأ إشارة داخل قالب مكوّن `OnPush`، يتتبّع Angular الإشارة بوصفها تبعية لذلك المكوّن. وعندما تتغير قيمة تلك الإشارة، [يعلّم](api/core/ChangeDetectorRef#markForCheck) Angular المكوّن تلقائيًا لضمان تحديثه في المرة التالية التي يعمل فيها كشف التغييرات (change detection). راجع دليل [تخطي الأشجار الفرعية للمكوّنات](best-practices/skipping-subtrees) لمزيد من المعلومات حول مكوّنات `OnPush`.

## موضوعات متقدمة {#advanced-topics}

### دوال المساواة في الإشارات {#signal-equality-functions}

عند إنشاء إشارة، يمكنك اختياريًا توفير دالة مساواة تُستخدم للتحقق مما إذا كانت القيمة الجديدة مختلفة فعلًا عن القيمة السابقة.

```ts
import {signal} from '@angular/core';
import isEqual from 'lodash/isEqual';

const data = signal(['test'], {equal: isEqual});

// Even though this is a different array instance, the deep equality
// function will consider the values to be equal, and the signal won't
// trigger any updates.
data.set(['test']);
```

يمكن توفير دوال المساواة لكل من الإشارات القابلة للكتابة والإشارات المحسوبة.

HELPFUL: تستخدم الإشارات افتراضيًا المساواة المرجعية (المقارنة باستخدام [`Object.is()`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/is)).

### التحقق من نوع الإشارات {#type-checking-signals}

يمكنك استخدام `isSignal` للتحقق مما إذا كانت قيمة ما من النوع `Signal`:

```ts
const count = signal(0);
const doubled = computed(() => count() * 2);

isSignal(count); // true
isSignal(doubled); // true
isSignal(42); // false
```

وللتحقق تحديدًا من أن إشارة ما قابلة للكتابة، استخدم `isWritableSignal`:

```ts
const count = signal(0);
const doubled = computed(() => count() * 2);

isWritableSignal(count); // true
isWritableSignal(doubled); // false
```

## استخدام الإشارات مع RxJS {#using-signals-with-rxjs}

راجع [التشغيل البيني بين RxJS وإشارات Angular](ecosystem/rxjs-interop) للحصول على تفاصيل حول التشغيل البيني بين الإشارات وRxJS.

## تصحيح أخطاء الإشارات {#debugging-signals}

تستطيع Angular DevTools عرض مخطط الإشارات الخاص بمكوّن أو موجّه (directive) بصريًا، مبيّنةً كيف تعتمد إشاراته وإشاراته المحسوبة وتأثيراته وعقده التفاعلية الأخرى بعضها على بعض.
راجع [تصحيح أخطاء مخطط الإشارات](tools/devtools/signals) لتتعلم كيفية فتح المخطط وقراءته وفحصه.
