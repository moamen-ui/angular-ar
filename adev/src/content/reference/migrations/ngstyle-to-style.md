# الترحيل من NgStyle إلى ربط الأنماط

يرحّل مخطط التوليد (schematic) هذا استخدامات الموجّه (directive) NgStyle في تطبيقك إلى ربط (binding) الأنماط.
ولن يرحّل إلا الاستخدامات التي يُعدّ ترحيلها آمنًا.

شغّل المخطط بالأمر التالي:

```bash
ng generate @angular/core:ngstyle-to-style
```

يتحوّل الكائن ذو المفتاح الواحد إلى ربط بخاصية النمط تلك وحدها.

#### قبل {#before}

```html
<div [ngStyle]="{'background-color': 'red'}"></div>
```

#### بعد {#after}

```html
<div [style.background-color]="'red'"></div>
```

ويتحوّل الكائن الذي يحوي أكثر من مفتاح إلى ربط `[style]` واحد.

#### قبل {#multiple-keys-before}

```html
<div [ngStyle]="{'color': 'blue', 'font-weight': 'bold'}"></div>
```

#### بعد {#multiple-keys-after}

```html
<div [style]="{'color': 'blue', 'font-weight': 'bold'}"></div>
```

## خيارات الإعداد {#configuration-options}

يدعم الترحيل (migration) بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--best-effort-mode`

افتراضيًا، يتجنّب الترحيل استخدامات `NgStyle` التي تعتمد على مراجع الكائنات.
وعند تفعيل الخيار `--best-effort-mode`، تُرحَّل أيضًا نسخ (instances) `ngStyle` المرتبطة بمراجع كائنات.
وقد يكون ترحيلها غير آمن، مثلًا إذا عُدّل الكائن المرتبط.

```html
<div [ngStyle]="styleObject"></div>
```

إلى

```html
<div [style]="styleObject"></div>
```
