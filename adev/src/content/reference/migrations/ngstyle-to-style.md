# الـ migration من NgStyle إلى الـ style bindings

يحوّل هذا الـ schematic استخدامات الـ directive NgStyle في تطبيقك إلى الـ style bindings.
ولن يحوّل إلا الاستخدامات التي يُعدّ تطبيق الـ migration عليها آمنًا.

شغّل الـ schematic بالأمر التالي:

```bash
ng generate @angular/core:ngstyle-to-style
```

يتحوّل الكائن (object) ذو المفتاح الواحد إلى binding بخاصية (property) النمط تلك وحدها.

#### قبل {#before}

```html
<div [ngStyle]="{'background-color': 'red'}"></div>
```

#### بعد {#after}

```html
<div [style.background-color]="'red'"></div>
```

ويتحوّل الكائن (object) الذي يحوي أكثر من مفتاح إلى `[style]` binding واحد.

#### قبل {#multiple-keys-before}

```html
<div [ngStyle]="{'color': 'blue', 'font-weight': 'bold'}"></div>
```

#### بعد {#multiple-keys-after}

```html
<div [style]="{'color': 'blue', 'font-weight': 'bold'}"></div>
```

## خيارات الإعداد {#configuration-options}

يدعم الـ migration بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--best-effort-mode`

افتراضيًا، يتجنّب الـ migration استخدامات `NgStyle` التي تعتمد على مراجع الكائنات (object).
وعند تفعيل الخيار `--best-effort-mode`، يُطبَّق الـ migration أيضًا على نسخ `ngStyle` المرتبطة بمراجع كائنات.
وقد يكون تطبيق الـ migration عليها غير آمن، مثلًا إذا عُدّلت قيمة الكائن المرتبط نفسها (mutate).

```html
<div [ngStyle]="styleObject"></div>
```

إلى

```html
<div [style]="styleObject"></div>
```
