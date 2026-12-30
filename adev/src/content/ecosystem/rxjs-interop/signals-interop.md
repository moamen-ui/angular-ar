# التكامل بين RxJS والـ signals في Angular

توفر الحزمة `@angular/core/rxjs-interop` APIs تساعدك على دمج RxJS مع الـ signals في Angular.

## إنشاء signal من RxJS Observable باستخدام `toSignal` {#create-a-signal-from-an-rxjs-observable-with-tosignal}

استخدم الدالة `toSignal` لإنشاء signal يتتبع قيمة Observable. وهي تسلك سلوكًا مشابهًا للـ pipe `async` في الـ templates، لكنها أكثر مرونة ويمكن استخدامها في أي مكان من التطبيق.

```angular-ts
import {Component} from '@angular/core';
import {AsyncPipe} from '@angular/common';
import {interval} from 'rxjs';
import {toSignal} from '@angular/core/rxjs-interop';

@Component({
  template: `{{ counter() }}`,
})
export class Ticker {
  counterObservable = interval(1000);

  // Get a `Signal` representing the `counterObservable`'s value.
  counter = toSignal(this.counterObservable, {initialValue: 0});
}
```

مثل الـ pipe `async`، تعمل `toSignal` subscribe في الـ Observable فورًا، مما قد يؤدي إلى side effects. ويُلغى الـ subscription الذي تنشئه `toSignal` من الـ Observable المعطى تلقائيًا عند تدمير الـ component أو الـ service الذي استدعى `toSignal`.

IMPORTANT: تنشئ `toSignal` subscription. تجنّب استدعاءها مرارًا للـ Observable نفسه، وأعد استخدام الـ signal الذي تُرجعه بدلًا من ذلك.

### الـ injection context {#injection-context}

تحتاج `toSignal` افتراضيًا إلى العمل في [injection context](guide/di/dependency-injection-context)، مثلًا أثناء إنشاء الـ component أو الـ service. إذا لم يكن الـ injection context متاحًا، فيمكنك تحديد `Injector` المراد استخدامه يدويًا بدلًا من ذلك.

### القيم الأولية {#initial-values}

قد لا تنتج الـ Observables قيمة بشكل متزامن (synchronous) عند الـ subscription، لكن الـ signals تتطلب دائمًا قيمة حالية. وهناك عدة طرق للتعامل مع هذه القيمة "الأولية" للـ signals التي تنشئها `toSignal`.

#### الخيار `initialValue` {#the-initialvalue-option}

كما في المثال أعلاه، يمكنك تحديد خيار `initialValue` بالقيمة التي ينبغي أن يُرجعها الـ signal قبل أن يُصدر الـ Observable قيمة لأول مرة.

#### القيم الأولية `undefined` {#undefined-initial-values}

إذا لم تقدّم `initialValue`، فسيُرجع الـ signal الناتج `undefined` إلى أن يُصدر الـ Observable قيمة. وهذا مشابه لسلوك الـ pipe `async` في إرجاع `null`.

#### الخيار `requireSync` {#the-requiresync-option}

بعض الـ Observables، مثل `BehaviorSubject`، من المضمون أن تطلق قيمها بشكل متزامن (synchronous). في هذه الحالات يمكنك تحديد الخيار `requireSync: true`.

عندما يكون `requireSync` هو `true`، تفرض `toSignal` أن يُصدر الـ Observable قيمة بشكل متزامن عند الـ subscription. ويضمن ذلك أن للـ signal قيمة دائمًا، ولا يلزم نوع `undefined` ولا قيمة أولية.

### `manualCleanup`

افتراضيًا، تلغي `toSignal` الـ subscription من الـ Observable تلقائيًا عند تدمير الـ component أو الـ service الذي أنشأها.

لتجاوز هذا السلوك، يمكنك تمرير الخيار `manualCleanup`. ويمكنك استخدام هذا الإعداد مع الـ Observables التي تكتمل من تلقاء نفسها.

#### مقارنة مساواة مخصصة {#custom-equality-comparison}

قد تطلق بعض الـ Observables قيمًا **متساوية** رغم اختلافها في المرجع أو في تفاصيل طفيفة. يتيح لك الخيار `equal` تعريف **دالة (function) مساواة مخصصة** لتحديد متى ينبغي اعتبار قيمتين متتاليتين متطابقتين.

عندما تُعدّ قيمتان أطلقهما الـ Observable متساويتين، فإن الـ signal الناتج **لا يتحدث**. ويمنع ذلك الحسابات المكررة أو تحديثات الـ DOM أو إعادة تشغيل الـ effects دون داعٍ.

```ts
import {Component} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {interval, map} from 'rxjs';

@Component(/* ... */)
export class EqualExample {
  temperature$ = interval(1000).pipe(
    map(() => ({temperature: Math.floor(Math.random() * 3) + 20})), // 20, 21, or 22 randomly
  );

  // Only update if the temperature changes
  temperature = toSignal(this.temperature$, {
    initialValue: {temperature: 20},
    equal: (prev, curr) => prev.temperature === curr.temperature,
  });
}
```

### الأخطاء والاكتمال {#error-and-completion}

إذا أنتج Observable مستخدم في `toSignal` خطأ، فسيُرمى ذلك الخطأ عند قراءة الـ signal.

إذا اكتمل Observable مستخدم في `toSignal`، فسيستمر الـ signal في إرجاع آخر قيمة أُطلقت قبل الاكتمال.

## إنشاء RxJS Observable من signal باستخدام `toObservable` {#create-an-rxjs-observable-from-a-signal-with-toobservable}

استخدم الأداة المساعدة `toObservable` لإنشاء `Observable` يتتبع قيمة signal. تُراقَب قيمة الـ signal بواسطة الـ effect الذي يرسل القيمة إلى الـ Observable عندما تتغير.

```ts
import {Component, signal, Signal, inject} from '@angular/core';
import {toObservable} from '@angular/core/rxjs-interop';
import {switchMap} from 'rxjs';

@Component(/* ... */)
export class SearchResults {
  query: Signal<string> = inject(QueryService).query;
  query$ = toObservable(this.query);

  results$ = this.query$.pipe(switchMap((query) => this.http.get('/search?q=' + query)));
}
```

مع تغيّر الـ signal `query`، يُصدر الـ Observable `query$` أحدث استعلام ويبدأ طلب HTTP (request) جديدًا.

### الـ injection context {#injection-context-to-observable}

تحتاج `toObservable` افتراضيًا إلى العمل في [injection context](guide/di/dependency-injection-context)، مثلًا أثناء إنشاء الـ component أو الـ service. إذا لم يكن الـ injection context متاحًا، فيمكنك تحديد `Injector` المراد استخدامه يدويًا بدلًا من ذلك.

### توقيت `toObservable` {#timing-of-toobservable}

تستخدم `toObservable` الـ effect لتتبع قيمة الـ signal في `ReplaySubject`. عند الـ subscription، قد تُصدَر القيمة الأولى (إن توفرت) بشكل متزامن (synchronous)، وتكون جميع القيم اللاحقة غير متزامنة.

بخلاف الـ Observables، لا توفر الـ signals أبدًا إشعارًا متزامنًا بالتغييرات. حتى لو حدّثت قيمة signal عدة مرات، فلن تطلق `toObservable` القيمة إلا بعد أن يستقر الـ signal.

```ts
const obs$ = toObservable(mySignal);
obs$.subscribe((value) => console.log(value));

mySignal.set(1);
mySignal.set(2);
mySignal.set(3);
```

هنا، لن تُسجَّل إلا القيمة الأخيرة (3).

## استخدام `rxResource` للبيانات غير المتزامنة {#using-rxresource-for-async-data}

تمنحك [دالة `resource`](/guide/signals/resource) في Angular طريقة لدمج البيانات غير المتزامنة (async) في شيفرة تطبيقك القائمة على الـ signals. وبناءً على هذا النمط، تتيح لك `rxResource` تعريف resource يكون مصدر بياناته معرَّفًا بدلالة `Observable` من RxJS. وبدلًا من قبول دالة `loader`، تقبل `rxResource` دالة `stream` تُرجع `Observable` من RxJS.

```typescript
import {Component, inject, input} from '@angular/core';
import {rxResource} from '@angular/core/rxjs-interop';

@Component(/* ... */)
export class UserProfile {
  // This component relies on a service that exposes data through an RxJS Observable.
  private userData = inject(MyUserDataClient);

  protected userId = input<string>();

  private userResource = rxResource({
    params: () => ({userId: this.userId()}),

    // The `stream` property expects a factory function that returns
    // a data stream as an RxJS Observable.
    stream: ({params}) => this.userData.load(params.userId),
  });
}
```

تقبل الخاصية `stream` دالة (function) factory لـ `Observable` من RxJS. تُمرَّر إلى دالة الـ factory هذه قيمة `params` الخاصة بالـ resource، وتُرجع `Observable`. ويستدعي الـ resource دالة الـ factory هذه في كل مرة ينتج فيها حساب `params` قيمة جديدة. راجع [محمّلات الـ resources](/guide/signals/resource#resource-loaders) لمزيد من التفاصيل عن المعاملات (parameter) الممررة إلى دالة الـ factory.

وفي جميع النواحي الأخرى، تسلك `rxResource` سلوك `resource` وتوفر الـ APIs نفسها لتحديد المعاملات وقراءة القيم والتحقق من حالة (state) التحميل وفحص الأخطاء.

يجب أن يُصدر `Observable` المُرجَع من `stream` دائمًا قيمة أو خطأ قبل أن يكتمل؛ راجع [`NG0991`](/errors/NG0991) لمعرفة ما يحدث خلاف ذلك وكيفية تجنبه.
