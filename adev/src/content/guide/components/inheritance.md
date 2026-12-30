# الوراثة

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

الـ components في Angular أصناف (class) TypeScript، وتخضع لدلالات الوراثة القياسية في
JavaScript.

يمكن للـ component أن يوسّع أي صنف أساسي:

```ts
export class ListboxBase {
  value: string;
}

@Component(/* ... */)
export class CustomListbox extends ListboxBase {
  // CustomListbox inherits the `value` property.
}
```

## توسيع الـ components والـ directives الأخرى {#extending-other-components-and-directives}

عندما يوسّع component ما الصنف (class) الخاص بـ component آخر أو بـ directive، فإنه يرث بعض الـ metadata المعرَّفة في
الـ decorator الخاص بالصنف الأساسي وأعضاء الصنف الأساسي المزخرَفة. ويشمل ذلك
الـ host bindings والـ inputs والـ outputs ودوال دورة الحياة (lifecycle).

```angular-ts
@Component({
  selector: 'base-listbox',
  template: ` ... `,
  host: {
    '(keydown)': 'handleKey($event)',
  },
})
export class ListboxBase {
  value = input.required<string>();
  handleKey(event: KeyboardEvent) {
    /* ... */
  }
}

@Component({
  selector: 'custom-listbox',
  template: ` ... `,
  host: {
    '(click)': 'focusActiveOption()',
  },
})
export class CustomListbox extends ListboxBase {
  disabled = input(false);
  focusActiveOption() {
    /* ... */
  }
}
```

في المثال أعلاه، يرث `CustomListbox` جميع المعلومات المرتبطة بـ `ListboxBase`،
مع تجاوز الـ selector والـ template بقيمه الخاصة. لدى `CustomListbox` اثنان من الـ inputs هما `value`
و`disabled`، واثنان من مستمعي الأحداث (event listener) هما `keydown` و`click`.

تحصل الأصناف الأبناء (child) في النهاية على _اتحاد_ جميع الـ inputs والـ outputs والـ host bindings في أسلافها
مع ما لديها هي.

### تمرير الـ dependencies المحقونة {#forwarding-injected-dependencies}

عندما يستخدم صنف (class) أساسي `inject()` مُهيِّئًا لخاصية (property)، يرث الصنف الابن (child) الخاصية تلقائيًا. ولا حاجة إلى تمرير شيء عبر `super`.

```ts
@Component(/* ... */)
export class ListboxBase {
  protected element = inject(ElementRef);
}

@Component(/* ... */)
export class CustomListbox extends ListboxBase {
  // `element` is inherited from `ListboxBase`.
}
```

أما إذا كان الصنف الأساسي يحقن الـ dependencies كمعاملات (parameter) للـ constructor، فيجب على الصنف الابن تمرير هذه الـ dependencies صراحةً إلى `super`.

```ts
@Component(/* ... */)
export class ListboxBase {
  constructor(private element: ElementRef) {}
}

@Component(/* ... */)
export class CustomListbox extends ListboxBase {
  constructor(element: ElementRef) {
    super(element);
  }
}
```

### تجاوز دوال دورة الحياة {#overriding-lifecycle-methods}

إذا عرّف صنف (class) أساسي دالةً من دوال دورة الحياة (lifecycle)، مثل `ngOnInit`، فإن الصنف الابن (child) الذي
ينفّذ `ngOnInit` أيضًا _يتجاوز_ تنفيذ الصنف الأساسي. إذا أردت الإبقاء على دالة دورة
الحياة الخاصة بالصنف الأساسي، فاستدعِ الدالة صراحةً عبر `super`:

```ts
@Component(/* ... */)
export class ListboxBase {
  protected isInitialized = false;
  ngOnInit() {
    this.isInitialized = true;
  }
}

@Component(/* ... */)
export class CustomListbox extends ListboxBase {
  override ngOnInit() {
    super.ngOnInit();
    /* ... */
  }
}
```
