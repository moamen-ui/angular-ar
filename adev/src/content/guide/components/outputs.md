# الأحداث المخصصة باستخدام المُخرجات

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يمكن لمكوّنات (components) Angular تعريف أحداث مخصصة بإسناد خاصية باستخدام الدالة `output`:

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

تُعيد الدالة `output` كائن `OutputEmitterRef`. يمكنك إطلاق حدث باستدعاء الدالة `emit` على `OutputEmitterRef`:

```ts
this.panelClosed.emit();
```

يسمي Angular الخصائص المهيأة بالدالة `output` **مُخرجات** (outputs). يمكنك استخدام المُخرجات لإطلاق أحداث مخصصة، على غرار أحداث المتصفح الأصلية مثل `click`.

**أحداث Angular المخصصة لا تنتشر صعودًا في DOM**.

**أسماء المُخرجات حساسة لحالة الأحرف.**

عند توسيع صنف مكوّن، **يرث الصنف الابن المُخرجات.**

للدالة `output` معنى خاص لدى مصرِّف Angular. **لا يمكنك استدعاء `output` إلا في مُهيِّئات خصائص المكوّنات والموجّهات (directives).**

## إطلاق بيانات الحدث {#emitting-event-data}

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

عند تعريف مستمع حدث (event listener) في قالب (template)، يمكنك الوصول إلى بيانات الحدث من المتغير `$event`:

```angular-html
<custom-slider (valueChanged)="logValue($event)" />
```

استقبل بيانات الحدث في المكوّن الأب:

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

## تخصيص أسماء المُخرجات {#customizing-output-names}

تقبل الدالة `output` معاملًا يتيح لك تحديد اسم مختلف للحدث في القالب:

```ts
@Component(/* ... */)
export class CustomSlider {
  changed = output({alias: 'valueChanged'});
}
```

```angular-html
<custom-slider (valueChanged)="saveVolume()" />
```

لا يؤثر هذا الاسم المستعار في استخدام الخاصية في شيفرة TypeScript.

ومع أنه ينبغي لك عمومًا تجنب إعطاء أسماء بديلة لمُخرجات المكوّنات، فإن هذه الميزة قد تفيد في إعادة تسمية الخصائص مع الإبقاء على اسم بديل للاسم الأصلي، أو لتجنب التعارض مع أسماء أحداث DOM الأصلية.

## الاشتراك في المُخرجات برمجيًا {#subscribing-to-outputs-programmatically}

عند إنشاء مكوّن ديناميكيًا، يمكنك الاشتراك برمجيًا في أحداث المُخرجات
من نسخة (instance) المكوّن. يتضمن النوع `OutputRef` الدالة `subscribe`:

```ts
const someComponentRef: ComponentRef<SomeComponent> = viewContainerRef.createComponent(/*...*/);

someComponentRef.instance.someEventProperty.subscribe((eventData) => {
  console.log(eventData);
});
```

ينظف Angular اشتراكات الأحداث تلقائيًا عندما يدمّر المكوّنات التي لها مشتركون. وبدلًا من ذلك، يمكنك إلغاء الاشتراك في حدث يدويًا. تُرجع الدالة `subscribe` كائن `OutputRefSubscription` يتضمن الدالة `unsubscribe`:

```ts
const eventSubscription = someComponent.someEventProperty.subscribe((eventData) => {
  console.log(eventData);
});

// ...

eventSubscription.unsubscribe();
```

## اختيار أسماء الأحداث {#choosing-event-names}

تجنب اختيار أسماء مُخرجات تتعارض مع أحداث عناصر DOM مثل HTMLElement. فتعارض الأسماء يسبب التباسًا حول ما إذا كانت الخاصية المربوطة تنتمي إلى المكوّن أم إلى عنصر DOM.

تجنب إضافة بادئات إلى مُخرجات المكوّنات كما تفعل مع محدِّدات المكوّنات. ولأن العنصر الواحد لا يمكنه استضافة سوى مكوّن واحد، يمكن افتراض أن أي خصائص مخصصة تنتمي إلى المكوّن.

استخدم دائمًا أسماء مُخرجات بصيغة [camelCase](https://en.wikipedia.org/wiki/Camel_case). وتجنب بدء أسماء المُخرجات بالبادئة "on".

## استخدام المُخرجات مع RxJS {#using-outputs-with-rxjs}

راجع [التشغيل البيني مع RxJS لمُخرجات المكوّنات والموجّهات](ecosystem/rxjs-interop/output-interop) للتفاصيل حول التشغيل البيني بين المُخرجات وRxJS.

## التصريح عن المُخرجات بالمزخرِف `@Output` {#declaring-outputs-with-the-output-decorator}

TIP: مع أن فريق Angular يوصي باستخدام الدالة `output` في المشاريع الجديدة، فإن
واجهة `@Output` الأصلية القائمة على المزخرِف (decorator) تظل مدعومة بالكامل.

يمكنك بدلًا من ذلك تعريف أحداث مخصصة بإسناد كائن `EventEmitter` جديد إلى خاصية وإضافة المزخرِف `@Output`:

```ts
@Component(/* ... */)
export class ExpandablePanel {
  @Output() panelClosed = new EventEmitter<void>();
}
```

يمكنك إطلاق حدث باستدعاء الدالة `emit` على `EventEmitter`.

### الأسماء المستعارة مع المزخرِف `@Output` {#aliases-with-the-output-decorator}

يقبل المزخرِف `@Output` معاملًا يتيح لك تحديد اسم مختلف للحدث في القالب:

```ts
@Component(/* ... */)
export class CustomSlider {
  @Output('valueChanged') changed = new EventEmitter<number>();
}
```

```angular-html
<custom-slider (valueChanged)="saveVolume()" />
```

لا يؤثر هذا الاسم المستعار في استخدام الخاصية في شيفرة TypeScript.

## تحديد المُخرجات في المزخرِف `@Component` {#specify-outputs-in-the-component-decorator}

إضافةً إلى المزخرِف `@Output`، يمكنك أيضًا تحديد مُخرجات المكوّن بالخاصية `outputs` في المزخرِف `@Component`. وقد يفيد هذا عندما يرث مكوّن خاصية من صنف أساسي:

```ts
// `CustomSlider` inherits the `valueChanged` property from `BaseSlider`.
@Component({
  /*...*/
  outputs: ['valueChanged'],
})
export class CustomSlider extends BaseSlider {}
```

ويمكنك كذلك تحديد اسم بديل للمُخرج في قائمة `outputs` بوضع الاسم البديل بعد نقطتين رأسيتين في السلسلة النصية:

```ts
// `CustomSlider` inherits the `valueChanged` property from `BaseSlider`.
@Component({
  /*...*/
  outputs: ['valueChanged: volumeChanged'],
})
export class CustomSlider extends BaseSlider {}
```
