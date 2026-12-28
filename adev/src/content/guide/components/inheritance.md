# الوراثة

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

مكوّنات (components) Angular أصناف TypeScript، وتخضع لدلالات الوراثة القياسية في
JavaScript.

يمكن للمكوّن أن يوسّع أي صنف أساسي:

```ts
export class ListboxBase {
  value: string;
}

@Component(/* ... */)
export class CustomListbox extends ListboxBase {
  // CustomListbox inherits the `value` property.
}
```

## توسيع مكوّنات وموجّهات أخرى {#extending-other-components-and-directives}

عندما يوسّع مكوّن مكوّنًا آخر أو موجّهًا (directive)، فإنه يرث بعض البيانات الوصفية (metadata) المعرَّفة في
مزخرِف (decorator) الصنف الأساسي وأعضاء الصنف الأساسي المزخرَفة. ويشمل ذلك
ربط العنصر المضيف (host bindings) والمُدخلات (inputs) والمُخرجات (outputs) ودوال دورة الحياة (lifecycle).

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
مع تجاوز المحدِّد (selector) والقالب (template) بقيمه الخاصة. لدى `CustomListbox` مُدخلان (`value`
و`disabled`) ومستمعا أحداث (`keydown` و`click`).

تحصل الأصناف الأبناء في النهاية على _اتحاد_ جميع مُدخلات أسلافها ومُخرجاتها وعمليات ربط العنصر المضيف فيها
مع ما لديها هي.

### تمرير التبعيات المحقونة {#forwarding-injected-dependencies}

عندما يستخدم صنف أساسي `inject()` مُهيِّئًا لخاصية، يرث الصنف الابن الخاصية تلقائيًا. ولا حاجة إلى تمرير شيء عبر `super`.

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

أما إذا كان الصنف الأساسي يحقن التبعيات (dependencies) كمعاملات لدالة البناء (constructor)، فيجب على الصنف الابن تمرير هذه التبعيات صراحةً إلى `super`.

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

إذا عرّف صنف أساسي دالةً من دوال دورة الحياة، مثل `ngOnInit`، فإن الصنف الابن الذي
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
