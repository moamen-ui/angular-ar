# التكامل بين RxJS ومُخرجات المكوّنات والموجّهات

TIP: يفترض هذا الدليل أنك على دراية بـ[مخرجات المكوّنات والموجّهات](guide/components/outputs).

توفر الحزمة `@angular/core/rxjs-interop` واجهتين برمجيتين تتعلقان بمخرجات (outputs) المكوّنات (components) والموجّهات (directives).

## إنشاء مُخرج مبني على RxJS Observable {#creating-an-output-based-on-an-rxjs-observable}

تتيح لك `outputFromObservable` إنشاء مُخرج لمكوّن أو موجّه يطلق قيمًا بناءً على كائن قابل للمراقبة (observable) من RxJS:

```ts {highlight:[9]}
import {Directive} from '@angular/core';
import {outputFromObservable} from '@angular/core/rxjs-interop';
import {Observable} from 'rxjs';

@Directive(/* ... */)
class Draggable {
  pointerMoves$: Observable<PointerMovements> = listenToPointerMoves();

  // Whenever `pointerMoves$` emits, the `pointerMove` event fires.
  pointerMove = outputFromObservable(this.pointerMoves$);
}
```

للدالة `outputFromObservable` معنى خاص لدى المصرِّف (compiler) في Angular. **لا يجوز لك استدعاء `outputFromObservable` إلا في مهيِّئات خصائص المكوّنات والموجّهات.**

عندما تستخدم `subscribe` للاشتراك في المُخرج، يمرّر Angular الاشتراك تلقائيًا إلى الكائن القابل للمراقبة الأساسي. ويتوقف Angular عن تمرير القيم عند تدمير المكوّن أو الموجّه.

HELPFUL: فكّر في استخدام `output()` مباشرةً إذا كان بإمكانك إطلاق القيم بأسلوب أمري (imperative).

## إنشاء RxJS Observable من مُخرج مكوّن أو موجّه {#creating-an-rxjs-observable-from-a-component-or-directive-output}

تتيح لك الدالة `outputToObservable` إنشاء كائن قابل للمراقبة من RxJS انطلاقًا من مُخرج مكوّن.

```ts {highlight:[11]}
import {outputToObservable} from '@angular/core/rxjs-interop';
import {Component, output} from '@angular/core';

@Component(/*...*/)
class CustomSlider {
    valueChange = output<number>();
}

// Instance reference to `CustomSlider`.
const slider: CustomSlider = createSlider();

outputToObservable(slider.valueChange) // Observable<number>
    .pipe(...)
    .subscribe(...);
```

HELPFUL: فكّر في استخدام الدالة `subscribe` على `OutputRef` مباشرةً إذا كانت تلبي احتياجاتك.
