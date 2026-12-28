# الترحيل من NgClass إلى ربط أصناف CSS

يرحّل مخطط التوليد (schematic) هذا استخدامات الموجّه (directive) NgClass في تطبيقك إلى ربط (binding) أصناف CSS.
ولن يرحّل إلا الاستخدامات التي يُعدّ ترحيلها آمنًا.

شغّل المخطط بالأمر التالي:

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

يدعم الترحيل (migration) بعض الخيارات لضبطه بدقة وفق احتياجاتك الخاصة.

### `--migrate-space-separated-key`

افتراضيًا، يتجنّب الترحيل استخدامات `NgClass` التي تحتوي فيها مفاتيح الكائن الحرفي على أسماء أصناف CSS مفصولة بمسافات.
وعند تفعيل الخيار --migrate-space-separated-key، يُنشأ ربط مستقل لكل مفتاح على حدة.

```html
<div [ngClass]="{'class1 class2': condition}"></div>
```

إلى

```html
<div [class.class1]="condition" [class.class2]="condition"></div>
```
