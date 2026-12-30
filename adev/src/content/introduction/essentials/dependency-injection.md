<docs-decorative-header title="الـ dependency injection" imgSrc="adev/src/assets/images/dependency_injection.svg"> <!-- markdownlint-disable-line -->
أعد استخدام الشيفرة وتحكّم في السلوكيات عبر تطبيقك واختباراتك.
</docs-decorative-header>

عندما تحتاج إلى مشاركة المنطق بين الـ components، يستفيد Angular من نمط التصميم [dependency injection](guide/di)، الذي يتيح لك إنشاء «service» يمكّنك من حقن الشيفرة في الـ components مع إدارتها من مصدر واحد موثوق.

## ما الـ services؟ {#what-are-services}

الـ services أجزاء من الشيفرة قابلة لإعادة الاستخدام يمكن حقنها.

على غرار تعريف الـ component، تتألف الـ services مما يلي:

- **الـ TypeScript decorator** يصرّح بأن الصنف (class) هو service في Angular عبر `@Service`، ويتيح لك تعريف service يمكن الوصول إليه من أي مكان في تطبيقك.
- **صنف TypeScript** يعرّف الشيفرة المطلوبة التي ستصبح متاحة عند حقن الـ service

إليك مثالًا لـ service `Calculator`.

```angular-ts
import {Service} from '@angular/core';

@Service()
export class Calculator {
  add(x: number, y: number) {
    return x + y;
  }
}
```

## كيفية استخدام service {#how-to-use-a-service}

عندما تريد استخدام service في component، عليك أن:

1. تستورد الـ service
2. تصرّح عن حقل في الصنف (class) يُحقن فيه الـ service. أسنِد إلى حقل الصنف نتيجة استدعاء الدالة المدمجة [`inject`](/api/core/inject) التي تنشئ الـ service

إليك كيف قد يبدو ذلك في الـ component `Receipt`:

```angular-ts
import {Component, inject} from '@angular/core';
import {Calculator} from './calculator';

@Component({
  selector: 'app-receipt',
  template: `<h1>The total is {{ totalCost }}</h1>`,
})
export class Receipt {
  private calculator = inject(Calculator);
  totalCost = this.calculator.add(50, 25);
}
```

في هذا المثال، يُستخدم `Calculator` باستدعاء دالة Angular [`inject`](/api/core/inject) وتمرير الـ service إليها.

## الخطوة التالية {#next-step}

<docs-pill-row>
  <docs-pill title="الخطوات التالية بعد الأساسيات" href="essentials/next-steps" />
  <docs-pill title="الدليل المتعمق للـ dependency injection" href="guide/di" />
</docs-pill-row>
