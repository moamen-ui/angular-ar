# الأحداث المخصصة باستخدام الـ outputs

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يمكن للـ components في Angular تعريف أحداث (events) مخصصة بإسناد خاصية (property) باستخدام الدالة `output`:

```ts {highlight:[5]}
@Component({
  /*...*/
})
export class ExpandablePanel {
  panelClosed = output<void>();
}
```

```angular-html
<expandable-panel (panelClosed)="savePanelState()" />
```

تُعيد الدالة `output` كائن `OutputEmitterRef`. يمكنك إصدار حدث باستدعاء الدالة `emit` على `OutputEmitterRef`:

```ts
this.panelClosed.emit();
```

يسمي Angular الخصائص المهيأة بالدالة `output` **outputs**. يمكنك استخدام الـ outputs لإطلاق أحداث مخصصة، على غرار أحداث المتصفح الأصلية مثل `click`.

**أحداث Angular المخصصة لا تنتشر صعودًا في الـ DOM**.

**أسماء الـ outputs حساسة لحالة الأحرف.**

عند توسيع صنف (class) الـ component، **يرث الصنف الابن (child) الـ outputs.**

للدالة `output` معنى خاص لدى مصرِّف (compiler) Angular. **لا يمكنك استدعاء `output` إلا في مُهيِّئات خصائص الـ components والـ directives.**

## إصدار بيانات الحدث {#emitting-event-data}

يمكنك تمرير بيانات الحدث عند استدعاء `emit`:

```ts
// You can emit primitive values.
this.valueChanged.emit(7);

// You can emit custom event objects
this.thumbDropped.emit({
  pointerX: 123,
  pointerY: 456,
});
```

عند تعريف مستمع الحدث (event listener) في الـ template، يمكنك الوصول إلى بيانات الحدث من المتغير `$event`:

```angular-html
<custom-slider (valueChanged)="logValue($event)" />
```

استقبل بيانات الحدث في الـ component الأب (parent):

```ts
@Component({
 /*...*/
})
export class App {
  logValue(value: number) {
    ...
  }
}

```

## تخصيص أسماء الـ outputs {#customizing-output-names}

تقبل الدالة `output` معاملًا (parameter) يتيح لك تحديد اسم مختلف للحدث (event) في الـ template:

```ts
@Component(/* ... */)
export class CustomSlider {
  changed = output({alias: 'valueChanged'});
}
```

```angular-html
<custom-slider (valueChanged)="saveVolume()" />
```

لا يؤثر هذا الاسم المستعار في استخدام الخاصية (property) في شيفرة TypeScript.

ومع أنه ينبغي لك عمومًا تجنب إعطاء أسماء بديلة للـ outputs في الـ components، فإن هذه الميزة قد تفيد في إعادة تسمية الخصائص مع الإبقاء على اسم بديل للاسم الأصلي، أو لتجنب التعارض مع أسماء أحداث الـ DOM الأصلية.

## عمل subscribe في الـ outputs برمجيًا {#subscribing-to-outputs-programmatically}

عند إنشاء component ديناميكيًا، يمكنك عمل subscribe برمجيًا في أحداث (events) الـ outputs
من نسخة الـ component. يتضمن النوع `OutputRef` الدالة `subscribe`:

```ts
const someComponentRef: ComponentRef<SomeComponent> = viewContainerRef.createComponent(/*...*/);

someComponentRef.instance.someEventProperty.subscribe((eventData) => {
  console.log(eventData);
});
```

ينظف Angular الـ subscriptions للأحداث تلقائيًا عندما يدمّر الـ components التي لها subscribers. وبدلًا من ذلك، يمكنك عمل unsubscribe من حدث يدويًا. تُرجع الدالة `subscribe` كائن `OutputRefSubscription` يتضمن الدالة `unsubscribe`:

```ts
const eventSubscription = someComponent.someEventProperty.subscribe((eventData) => {
  console.log(eventData);
});

// ...

eventSubscription.unsubscribe();
```

## اختيار أسماء الأحداث {#choosing-event-names}

تجنب اختيار أسماء outputs تتعارض مع أحداث (events) عناصر (element) DOM مثل HTMLElement. فتعارض الأسماء يسبب التباسًا حول ما إذا كانت الخاصية (property) المربوطة تنتمي إلى الـ component أم إلى عنصر DOM.

تجنب إضافة بادئات إلى الـ outputs في الـ components كما تفعل مع الـ selectors. ولأن العنصر الواحد لا يمكنه استضافة سوى component واحد، يمكن افتراض أن أي خصائص مخصصة تنتمي إلى الـ component.

استخدم دائمًا أسماء outputs بصيغة [camelCase](https://en.wikipedia.org/wiki/Camel_case). وتجنب بدء أسماء الـ outputs بالبادئة "on".

## استخدام الـ outputs مع RxJS {#using-outputs-with-rxjs}

راجع [التشغيل البيني مع RxJS للـ outputs في الـ components والـ directives](ecosystem/rxjs-interop/output-interop) للتفاصيل حول التشغيل البيني بين الـ outputs وRxJS.

## التصريح عن الـ outputs بالـ decorator `@Output` {#declaring-outputs-with-the-output-decorator}

TIP: مع أن فريق Angular يوصي باستخدام الدالة `output` في المشاريع الجديدة، فإن
واجهة `@Output` الأصلية القائمة على الـ decorator تظل مدعومة بالكامل.

يمكنك بدلًا من ذلك تعريف أحداث (events) مخصصة بإسناد كائن `EventEmitter` جديد إلى خاصية (property) وإضافة الـ decorator `@Output`:

```ts
@Component(/* ... */)
export class ExpandablePanel {
  @Output() panelClosed = new EventEmitter<void>();
}
```

يمكنك إصدار حدث باستدعاء الدالة `emit` على `EventEmitter`.

### الأسماء المستعارة مع الـ decorator `@Output` {#aliases-with-the-output-decorator}

يقبل الـ decorator `@Output` معاملًا (parameter) يتيح لك تحديد اسم مختلف للحدث (event) في الـ template:

```ts
@Component(/* ... */)
export class CustomSlider {
  @Output('valueChanged') changed = new EventEmitter<number>();
}
```

```angular-html
<custom-slider (valueChanged)="saveVolume()" />
```

لا يؤثر هذا الاسم المستعار في استخدام الخاصية (property) في شيفرة TypeScript.

## تحديد الـ outputs في الـ decorator `@Component` {#specify-outputs-in-the-component-decorator}

إضافةً إلى الـ decorator `@Output`، يمكنك أيضًا تحديد الـ outputs الخاصة بالـ component بالخاصية (property) `outputs` في الـ decorator `@Component`. وقد يفيد هذا عندما يرث component خاصية من صنف (class) أساسي:

```ts
// `CustomSlider` inherits the `valueChanged` property from `BaseSlider`.
@Component({
  /*...*/
  outputs: ['valueChanged'],
})
export class CustomSlider extends BaseSlider {}
```

ويمكنك كذلك تحديد اسم بديل للـ output في قائمة `outputs` بوضع الاسم البديل بعد نقطتين رأسيتين في السلسلة النصية (string):

```ts
// `CustomSlider` inherits the `valueChanged` property from `BaseSlider`.
@Component({
  /*...*/
  outputs: ['valueChanged: volumeChanged'],
})
export class CustomSlider extends BaseSlider {}
```
