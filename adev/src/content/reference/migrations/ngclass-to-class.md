# الـ migration من NgClass إلى الـ class bindings

يرحّل هذا الـ schematic استخدامات الـ directive NgClass في تطبيقك إلى الـ class bindings.
ولن يرحّل إلا الاستخدامات التي يُعدّ تطبيق الـ migration عليها آمنًا.

شغّل الـ schematic بالأمر التالي:

```bash
ng generate @angular/core:ngclass-to-class
```

#### قبل {#before}

```html
<div [ngClass]="{admin: isAdmin, dense: density === 'high'}"></div>
```

#### بعد {#after}

```html
<div [class]="{admin: isAdmin, dense: density === 'high'}"></div>
```

## خيارات الإعداد {#configuration-options}

يدعم الـ migration بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--migrate-space-separated-key`

افتراضيًا، يتجنّب الـ migration استخدامات `NgClass` التي تحتوي فيها مفاتيح الكائن (object) الحرفي على أسماء أصناف CSS (CSS class) مفصولة بمسافات.
وعند تفعيل الخيار --migrate-space-separated-key، يُنشأ binding مستقل لكل مفتاح على حدة.

```html
<div [ngClass]="{'class1 class2': condition}"></div>
```

إلى

```html
<div [class.class1]="condition" [class.class2]="condition"></div>
```
