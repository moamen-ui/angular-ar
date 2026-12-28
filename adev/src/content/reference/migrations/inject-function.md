# الترحيل إلى الدالة `inject`

توفّر دالة [`inject`](/api/core/inject) في Angular أنواعًا أكثر دقة وتوافقًا أفضل مع المزخرِفات (decorators) القياسية، مقارنةً بالحقن (injection) عبر الدالة البانية.

يحوّل مخطط التوليد (schematic) هذا الحقن القائم على الدالة البانية في أصنافك إلى استخدام دالة [`inject`](/api/core/inject) بدلًا منه.

شغّل المخطط بالأمر التالي:

```shell
ng generate @angular/core:inject
```

#### قبل {#before}

```typescript
import {Component, Inject, Optional} from '@angular/core';
import {MyService} from './service';
import {DI_TOKEN} from './token';

@Component({template: ''})
export class MyComp {
  constructor(
    private service: MyService,
    @Inject(DI_TOKEN) @Optional() readonly token: string,
  ) {}
}
```

#### بعد {#after}

```typescript
import {Component, inject} from '@angular/core';
import {MyService} from './service';
import {DI_TOKEN} from './token';

@Component({template: ''})
export class MyComp {
  private service = inject(MyService);
  readonly token = inject(DI_TOKEN, {optional: true});
}
```

## خيارات الترحيل {#migration-options}

يتضمن الترحيل (migration) عدة خيارات لتخصيص ناتجه.

### `path`

يحدد المسار الفرعي في مشروعك الذي يجب ترحيله. مرّر `.` أو اتركه فارغًا
لترحيل المجلد بأكمله.

### `migrateAbstractClasses`

لا يتحقق Angular من أن معاملات الأصناف المجردة قابلة للحقن. وهذا يعني أن
الترحيل لا يستطيع ترحيلها إلى [`inject`](/api/core/inject) على نحو موثوق دون المخاطرة بحدوث أعطال، ولهذا فهي
معطّلة افتراضيًا. فعّل هذا الخيار إذا أردت ترحيل الأصناف المجردة، لكن لاحظ
أنك قد تضطر إلى **إصلاح بعض الأعطال يدويًا**.

### `backwardsCompatibleConstructors`

افتراضيًا، يحاول الترحيل تنظيف الشيفرة قدر استطاعته، ويشمل ذلك حذف
المعاملات من الدالة البانية، بل وحذف الدالة البانية كلها إذا لم تحتوِ على أي شيفرة.
وقد يؤدي ذلك في بعض الحالات إلى أخطاء ترجمة برمجية (compile) عندما ترث أصناف ذات مزخرِفات Angular من
أصناف أخرى ذات مزخرِفات Angular. وإذا فعّلت هذا الخيار، فسيولّد الترحيل
توقيعًا إضافيًا للدالة البانية للحفاظ على التوافق مع الإصدارات السابقة، مقابل مزيد من الشيفرة.

#### قبل {#backwards-compatible-constructors-before}

```typescript
import {Component} from '@angular/core';
import {MyService} from './service';

@Component({template: ''})
export class MyComp {
  constructor(private service: MyService) {}
}
```

#### بعد {#backwards-compatible-constructors-after}

```typescript
import {Component, inject} from '@angular/core';
import {MyService} from './service';

@Component({template: ''})
export class MyComp {
  private service = inject(MyService);

  /** Inserted by Angular inject() migration for backwards compatibility */
  constructor(...args: unknown[]);

  constructor() {}
}
```

### `nonNullableOptional`

إذا فشل الحقن لمعامل يحمل المزخرِف `@Optional`، يُرجع Angular القيمة `null`، وهذا
يعني أن النوع الحقيقي لأي معامل `@Optional` سيكون `| null`. لكن لأن المزخرِفات
لا تستطيع التأثير في أنواعها، فهناك كثير من الشيفرة القائمة التي نوعها غير صحيح. ويُصحَّح
النوع في `inject()`، مما قد يؤدي إلى ظهور أخطاء ترجمة برمجية جديدة. وإذا فعّلت هذا الخيار،
فسيضيف الترحيل تأكيد عدم الفراغ (non-null assertion) بعد استدعاء `inject()` ليطابق النوع القديم،
مقابل احتمال إخفاء أخطاء الأنواع.

NOTE: لن تُضاف تأكيدات عدم الفراغ إلى المعاملات التي يسمح نوعها أصلًا بالقيمة الفارغة،
لأن الشيفرة التي تعتمد عليها تراعي ذلك على الأرجح.

#### قبل {#non-nullable-optional-before}

```typescript
import {Component, Inject, Optional} from '@angular/core';
import {TOKEN_ONE, TOKEN_TWO} from './token';

@Component({template: ''})
export class MyComp {
  constructor(
    @Inject(TOKEN_ONE) @Optional() private tokenOne: number,
    @Inject(TOKEN_TWO) @Optional() private tokenTwo: string | null,
  ) {}
}
```

#### بعد {#non-nullable-optional-after}

```typescript
import {Component, inject} from '@angular/core';
import {TOKEN_ONE, TOKEN_TWO} from './token';

@Component({template: ''})
export class MyComp {
  // Note the `!` at the end.
  private tokenOne = inject(TOKEN_ONE, {optional: true})!;

  // Does not have `!` at the end, because the type was already nullable.
  private tokenTwo = inject(TOKEN_TWO, {optional: true});
}
```
