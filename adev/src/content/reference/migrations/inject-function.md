# الـ migration إلى الدالة `inject`

توفّر دالة [`inject`](/api/core/inject) في Angular أنواعًا (type) أكثر دقة وتوافقًا أفضل مع الـ decorators القياسية، مقارنةً بالحقن (injection) عبر الـ constructor.

يحوّل هذا الـ schematic الحقن القائم على الـ constructor في أصنافك (class) إلى استخدام دالة [`inject`](/api/core/inject) بدلًا منه.

شغّل الـ schematic بالأمر التالي:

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

## خيارات الـ migration {#migration-options}

يتضمن الـ migration عدة خيارات لتخصيص ناتجه.

### `path`

يحدد المسار الفرعي في مشروعك الذي يجب تطبيق الـ migration عليه. مرّر `.` أو اتركه فارغًا
لتطبيق الـ migration على المجلد بأكمله.

### `migrateAbstractClasses`

لا يتحقق Angular من أن معاملات (parameter) الأصناف (class) المجردة قابلة للحقن. وهذا يعني أن
الـ migration لا يستطيع نقلها إلى [`inject`](/api/core/inject) على نحو موثوق دون المخاطرة بحدوث أعطال، ولهذا فهي
معطّلة افتراضيًا. فعّل هذا الخيار إذا أردت نقل الأصناف المجردة، لكن لاحظ
أنك قد تضطر إلى **إصلاح بعض الأعطال يدويًا**.

### `backwardsCompatibleConstructors`

افتراضيًا، يحاول الـ migration تنظيف الشيفرة قدر استطاعته، ويشمل ذلك حذف
المعاملات (parameter) من الـ constructor، بل وحذف الـ constructor كله إذا لم يحتوِ على أي شيفرة.
وقد يؤدي ذلك في بعض الحالات إلى أخطاء ترجمة برمجية (compile) عندما ترث أصناف (class) ذات decorators من Angular من
أصناف أخرى ذات decorators من Angular. وإذا فعّلت هذا الخيار، فسيولّد الـ migration
توقيعًا إضافيًا للـ constructor للحفاظ على التوافق مع الإصدارات السابقة، مقابل مزيد من الشيفرة.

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

إذا فشل الحقن لمعامل (parameter) يحمل الـ decorator `@Optional`، يُرجع Angular القيمة `null`، وهذا
يعني أن النوع (type) الحقيقي لأي معامل `@Optional` سيكون `| null`. لكن لأن الـ decorators
لا تستطيع التأثير في أنواعها، فهناك كثير من الشيفرة القائمة التي نوعها غير صحيح. ويُصحَّح
النوع في `inject()`، مما قد يؤدي إلى ظهور أخطاء ترجمة برمجية (compile) جديدة. وإذا فعّلت هذا الخيار،
فسيضيف الـ migration تأكيد عدم الفراغ (non-null assertion) بعد استدعاء `inject()` ليطابق النوع القديم،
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
