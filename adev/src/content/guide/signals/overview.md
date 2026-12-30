<docs-decorative-header title="الـ signals في Angular" imgSrc="adev/src/assets/images/signals.svg"> <!-- markdownlint-disable-line -->
الـ signals في Angular نظام يتتبّع بدقة كيف وأين تُستخدم الحالة (state) في تطبيقك، مما يتيح لإطار العمل (framework) تحسين تحديثات العرض.
</docs-decorative-header>

TIP: اطّلع على [الأساسيات](essentials/signals) في Angular قبل الخوض في هذا الدليل الشامل.

## ما الـ signals؟ {#what-are-signals}

**الـ signal** هو wrapper حول قيمة يُعلم المستهلكين المهتمين بها عندما تتغير تلك القيمة. يمكن أن تحتوي الـ signals على أي قيمة، من القيم الأولية إلى هياكل البيانات المعقدة.

تقرأ قيمة الـ signal باستدعاء الـ getter الخاص به، وهو ما يتيح لـ Angular تتبّع أماكن استخدام الـ signal.

تكون الـ signals إما _قابلة للكتابة_ أو _للقراءة فقط_.

### الـ signals القابلة للكتابة {#writable-signals}

توفّر الـ signals القابلة للكتابة API لتحديث قيمها مباشرة. تنشئ signal قابلًا للكتابة باستدعاء الدالة `signal` مع القيمة الأولية للـ signal:

```ts
const count = signal(0);

// Signals are getter functions - calling them reads their value.
console.log('The count is: ' + count());
```

لتغيير قيمة signal قابل للكتابة، يمكنك إما استخدام `.set()` مباشرةً:

```ts
count.set(3);
```

أو استخدام العملية `.update()` لحساب قيمة جديدة من القيمة السابقة:

```ts
// Increment the count by 1.
count.update((value) => value + 1);
```

نوع (type) الـ signals القابلة للكتابة هو `WritableSignal`.

#### تحويل الـ signals القابلة للكتابة إلى signals للقراءة فقط {#converting-writable-signals-to-readonly}

يوفّر `WritableSignal` الدالة `asReadonly()` التي تُرجع نسخة للقراءة فقط من الـ signal. يفيد هذا عندما تريد إتاحة قيمة الـ signal للمستهلكين دون السماح لهم بتعديلها مباشرة:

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

يعكس الـ signal المخصص للقراءة فقط أي تغييرات تُجرى على الـ signal الأصلي القابل للكتابة، لكن لا يمكن تعديله باستخدام الدالتين `set()` أو `update()`.

IMPORTANT: **لا** تحتوي الـ signals المخصصة للقراءة فقط على أي آلية مدمجة تمنع التعديل العميق لقيمتها نفسها (mutation).

### الـ computed signals {#computed-signals}

**الـ computed signals** هي signals للقراءة فقط تشتق قيمتها من signals أخرى. تعرّف الـ computed signals باستخدام الدالة `computed` مع تحديد طريقة الاشتقاق:

```typescript
const count: WritableSignal<number> = signal(0);
const doubleCount: Signal<number> = computed(() => count() * 2);
```

يعتمد الـ signal `doubleCount` على الـ signal `count`. وكلما تحدّث `count`، يعرف Angular أن `doubleCount` يحتاج إلى التحديث أيضًا.

#### الـ computed signals تُقيَّم بشكل lazy وتكون memoized {#computed-signals-are-both-lazily-evaluated-and-memoized}

لا تُنفَّذ دالة (function) الاشتقاق الخاصة بـ `doubleCount` لحساب قيمته إلا عند أول قراءة لـ `doubleCount`. بعد ذلك تُحفظ القيمة المحسوبة في الـ cache، وإذا قرأت `doubleCount` مرة أخرى فسيُرجع القيمة المحفوظة في الـ cache دون إعادة الحساب.

إذا غيّرت `count` بعد ذلك، يعرف Angular أن القيمة المحفوظة في الـ cache لـ `doubleCount` لم تعد صالحة، وعند قراءتك `doubleCount` في المرة التالية ستُحسب قيمته الجديدة.

ونتيجة لذلك، يمكنك بأمان تنفيذ عمليات اشتقاق مكلفة حسابيًا داخل الـ computed signals، مثل تصفية المصفوفات (array).

#### الـ computed signals ليست signals قابلة للكتابة {#computed-signals-are-not-writable-signals}

لا يمكنك تعيين قيم مباشرةً لـ computed signal. أي أن

```ts
doubleCount.set(3);
```

يُنتج خطأ في التصريف (compile)، لأن `doubleCount` ليس `WritableSignal`.

#### الـ dependencies الخاصة بالـ computed signals ديناميكية {#computed-signal-dependencies-are-dynamic}

لا تُتتبَّع إلا الـ signals التي تُقرأ فعليًا أثناء الاشتقاق. مثلًا، في `computed` التالية لا يُقرأ الـ signal `count` إلا إذا كانت قيمة الـ signal `showCount` هي true:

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

عند قراءة `conditionalCount`، إذا كان `showCount` يساوي `false` تُرجَع الرسالة "Nothing to see here!" _دون_ قراءة الـ signal `count`. وهذا يعني أنك إذا حدّثت `count` لاحقًا _فلن_ يؤدي ذلك إلى إعادة حساب `conditionalCount`.

إذا ضبطت `showCount` على `true` ثم قرأت `conditionalCount` مرة أخرى، فسيُعاد تنفيذ الاشتقاق ويسلك الفرع الذي يكون فيه `showCount` يساوي `true`، ويُرجع الرسالة التي تعرض قيمة `count`. ومن ثَمّ سيؤدي تغيير `count` إلى إبطال القيمة المحفوظة في الـ cache لـ `conditionalCount`.

لاحظ أن الـ dependencies يمكن أن تُحذف أثناء الاشتقاق كما يمكن أن تُضاف. فإذا أعدت لاحقًا ضبط `showCount` على `false`، فلن يُعَدّ `count` بعد ذلك dependency لـ `conditionalCount`.

## السياقات التفاعلية {#reactive-contexts}

**السياق التفاعلي** (reactive context) حالة (state) في وقت التشغيل (runtime) يراقب فيها Angular عمليات قراءة الـ signals لإنشاء dependency. الشيفرة التي تقرأ الـ signal هي _المستهلك_، والـ signal المقروء هو _المنتِج_.

يدخل Angular تلقائيًا في سياق تفاعلي عند:

- تنفيذ الـ callback الخاص بـ `effect` أو `afterRenderEffect`.
- تقييم الـ signal `computed`.
- تقييم `linkedSignal`.
- تقييم دالة (function) params الخاصة بـ `resource`.
- عرض الـ template الخاص بالـ component (بما في ذلك الـ bindings في [خاصية (property) host](guide/components/host-elements#binding-to-the-host-element)).

أثناء هذه العمليات، ينشئ Angular اتصالًا _حيًّا_. وإذا تغيّر signal متتبَّع، فسيعيد Angular تشغيل المستهلك _في وقت لاحق_.

### التأكد من السياق التفاعلي {#asserts-the-reactive-context}

يوفّر Angular الدالة المساعدة `assertNotInReactiveContext` للتأكد من أن الشيفرة لا تُنفَّذ داخل سياق تفاعلي (reactive context). مرّر مرجعًا إلى الدالة المستدعية (function) حتى تشير رسالة الخطأ إلى نقطة الدخول الصحيحة في الـ API إذا فشل التأكيد. ينتج عن ذلك رسالة خطأ أوضح وأكثر فائدة من رسالة خطأ عامة عن السياق التفاعلي.

```ts
import {assertNotInReactiveContext} from '@angular/core';

function subscribeToEvents() {
  assertNotInReactiveContext(subscribeToEvents);
  // Safe to proceed - subscription logic here
}
```

### القراءة دون تتبّع الـ dependencies {#reading-without-tracking-dependencies}

قد ترغب، في حالات نادرة، في تنفيذ شيفرة قد تقرأ signals داخل دالة (function) تفاعلية (reactive) مثل `computed` أو `effect` _دون_ إنشاء dependency.

على سبيل المثال، افترض أنه عند تغيّر `currentUser` ينبغي تسجيل قيمة `counter`. يمكنك إنشاء `effect` يقرأ كلا الـ signals:

```ts
effect(() => {
  console.log(`User set to ${currentUser()} and the counter is ${counter()}`);
});
```

سيسجّل هذا المثال رسالة عند تغيّر _أيٍّ_ من `currentUser` أو `counter`. لكن إذا كان ينبغي ألا يعمل الـ effect إلا عند تغيّر `currentUser`، فإن قراءة `counter` عرَضية فقط، ولا ينبغي أن تؤدي تغييرات `counter` إلى تسجيل رسالة جديدة.

يمكنك منع تتبّع قراءة signal باستدعاء الـ getter الخاص به باستخدام `untracked`:

```ts
effect(() => {
  console.log(`User set to ${currentUser()} and the counter is ${untracked(counter)}`);
});
```

تفيد `untracked` أيضًا عندما يحتاج الـ effect إلى استدعاء شيفرة خارجية لا ينبغي اعتبارها dependency:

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

لا يكون السياق التفاعلي (reactive context) نشطًا إلا للشيفرة المتزامنة (synchronous). ولن تُتتبَّع أي قراءات للـ signals تحدث بعد حدّ غير متزامن (asynchronous) بوصفها dependencies.

```ts {avoid}
effect(async () => {
  const data = await fetchUserData();
  // Reactive context is lost here - theme() won't be tracked
  console.log(`User: ${data.name}, Theme: ${theme()}`);
});
```

لضمان تتبّع جميع قراءات الـ signals، اقرأ الـ signals قبل `await`. ويشمل ذلك تمريرها كوسائط (argument) إلى الدالة المنتظَرة (function)، لأن الوسائط تُقيَّم بشكل متزامن:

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

في حين تتعامل `computed` مع عمليات الاشتقاق البسيطة للقراءة فقط، قد تجد نفسك بحاجة إلى حالة (state) قابلة للكتابة تعتمد على signals أخرى.
لمزيد من المعلومات، راجع دليل [الحالة التابعة باستخدام linkedSignal](/guide/signals/linked-signal).

جميع الـ APIs الخاصة بالـ signals متزامنة (synchronous)، مثل `signal` و`computed` و`input` وغيرها. لكن التطبيقات كثيرًا ما تحتاج إلى التعامل مع بيانات تتوفر بشكل غير متزامن (asynchronous). يمنحك `Resource` طريقة لدمج البيانات غير المتزامنة في شيفرة تطبيقك القائمة على الـ signals، مع السماح لك بالوصول إلى بياناتها بشكل متزامن. لمزيد من المعلومات، راجع دليل [التفاعلية غير المتزامنة باستخدام الـ resources](/guide/signals/resource).

## تنفيذ الـ side effects على الـ APIs غير التفاعلية {#executing-side-effects-on-non-reactive-apis}

يُوصى بعمليات الاشتقاق المتزامنة (synchronous) أو غير المتزامنة (asynchronous) عندما نريد التفاعل مع تغيّرات الحالة (state). لكن هذا لا يغطي جميع حالات الاستخدام الممكنة، وستجد نفسك أحيانًا في موقف تحتاج فيه إلى التفاعل مع تغيّرات الـ signals على الـ APIs غير التفاعلية. استخدم `effect` أو `afterRenderEffect` لهذه الحالات المحددة. لمزيد من المعلومات، راجع دليل [الـ side effects للـ APIs غير التفاعلية](/guide/signals/effect).

## قراءة الـ signals في الـ components من نوع `OnPush` {#reading-signals-in-onpush-components}

عندما تقرأ signal داخل الـ template الخاص بالـ component من نوع `OnPush`، يتتبّع Angular الـ signal بوصفه dependency لذلك الـ component. وعندما تتغير قيمة ذلك الـ signal، [يعلّم](api/core/ChangeDetectorRef#markForCheck) Angular الـ component تلقائيًا لضمان تحديثه في المرة التالية التي يعمل فيها الـ change detection. راجع دليل [تخطي الأشجار الفرعية للـ components](best-practices/skipping-subtrees) لمزيد من المعلومات حول الـ components من نوع `OnPush`.

## موضوعات متقدمة {#advanced-topics}

### دوال المساواة في الـ signals {#signal-equality-functions}

عند إنشاء signal، يمكنك اختياريًا توفير دالة (function) مساواة تُستخدم للتحقق مما إذا كانت القيمة الجديدة مختلفة فعلًا عن القيمة السابقة.

```ts
import {signal} from '@angular/core';
import isEqual from 'lodash/isEqual';

const data = signal(['test'], {equal: isEqual});

// Even though this is a different array instance, the deep equality
// function will consider the values to be equal, and the signal won't
// trigger any updates.
data.set(['test']);
```

يمكن توفير دوال المساواة لكل من الـ signals القابلة للكتابة والـ computed signals.

HELPFUL: تستخدم الـ signals افتراضيًا المساواة المرجعية (المقارنة باستخدام [`Object.is()`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Object/is)).

### التحقق من نوع الـ signals {#type-checking-signals}

يمكنك استخدام `isSignal` للتحقق مما إذا كانت قيمة ما من النوع `Signal`:

```ts
const count = signal(0);
const doubled = computed(() => count() * 2);

isSignal(count); // true
isSignal(doubled); // true
isSignal(42); // false
```

وللتحقق تحديدًا من أن signal ما قابل للكتابة، استخدم `isWritableSignal`:

```ts
const count = signal(0);
const doubled = computed(() => count() * 2);

isWritableSignal(count); // true
isWritableSignal(doubled); // false
```

## استخدام الـ signals مع RxJS {#using-signals-with-rxjs}

راجع [التشغيل البيني بين RxJS والـ signals في Angular](ecosystem/rxjs-interop) للحصول على تفاصيل حول التشغيل البيني بين الـ signals وRxJS.

## تصحيح أخطاء الـ signals {#debugging-signals}

يستطيع Angular DevTools عرض الرسم البياني للـ signals الخاص بالـ component أو الـ directive بصريًا، مبيّنًا كيف تعتمد الـ signals والـ computed signals والـ effects والعقد (node) التفاعلية الأخرى فيه بعضها على بعض.
راجع [تصحيح أخطاء الرسم البياني للـ signals](tools/devtools/signals) لتتعلم كيفية فتح الرسم البياني وقراءته وفحصه.
