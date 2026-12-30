# التكامل بين RxJS والـ outputs الخاصة بالـ components والـ directives

TIP: يفترض هذا الدليل أنك على دراية بـ[الـ outputs الخاصة بالـ components والـ directives](guide/components/outputs).

توفر الحزمة `@angular/core/rxjs-interop` اثنين من الـ APIs المتعلقة بالـ outputs الخاصة بالـ components والـ directives.

## إنشاء output مبني على RxJS Observable {#creating-an-output-based-on-an-rxjs-observable}

تتيح لك `outputFromObservable` إنشاء output لـ component أو directive يُصدر قيمًا بناءً على observable من RxJS:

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

للدالة `outputFromObservable` معنى خاص لدى المصرِّف (compiler) في Angular. **لا يجوز لك استدعاء `outputFromObservable` إلا في مهيِّئات خصائص (property) الـ components والـ directives.**

عندما تعمل `subscribe` في الـ output، يمرّر Angular الـ subscription تلقائيًا إلى الـ observable الأساسي. ويتوقف Angular عن تمرير القيم عند تدمير الـ component أو الـ directive.

HELPFUL: فكّر في استخدام `output()` مباشرةً إذا كان بإمكانك إصدار القيم بأسلوب أمري (imperative).

## إنشاء RxJS Observable من output لـ component أو directive {#creating-an-rxjs-observable-from-a-component-or-directive-output}

تتيح لك الدالة `outputToObservable` إنشاء observable من RxJS انطلاقًا من output لـ component.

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
