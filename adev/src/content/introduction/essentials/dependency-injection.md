<docs-decorative-header title="حقن التبعيات" imgSrc="adev/src/assets/images/dependency_injection.svg"> <!-- markdownlint-disable-line -->
أعد استخدام الشيفرة وتحكّم في السلوكيات عبر تطبيقك واختباراتك.
</docs-decorative-header>

عندما تحتاج إلى مشاركة المنطق بين المكوّنات، يستفيد Angular من نمط التصميم [حقن التبعيات](guide/di) (dependency injection)، الذي يتيح لك إنشاء «خدمة» (service) تمكّنك من حقن الشيفرة في المكوّنات مع إدارتها من مصدر واحد موثوق.

## ما الخدمات؟ {#what-are-services}

الخدمات أجزاء من الشيفرة قابلة لإعادة الاستخدام يمكن حقنها.

على غرار تعريف المكوّن، تتألف الخدمات مما يلي:

- **مزخرِف TypeScript** يصرّح بأن الصنف خدمة Angular عبر `@Service`، ويتيح لك تعريف خدمة يمكن الوصول إليها من أي مكان في تطبيقك.
- **صنف TypeScript** يعرّف الشيفرة المطلوبة التي ستصبح متاحة عند حقن الخدمة

إليك مثالًا لخدمة `Calculator`.

```angular-ts
import {Service} from '@angular/core';

@Service()
export class Calculator {
  add(x: number, y: number) {
    return x + y;
  }
}
```

## كيفية استخدام خدمة {#how-to-use-a-service}

عندما تريد استخدام خدمة في مكوّن، عليك أن:

1. تستورد الخدمة
2. تصرّح عن حقل في الصنف تُحقن فيه الخدمة. أسنِد إلى حقل الصنف نتيجة استدعاء الدالة المدمجة [`inject`](/api/core/inject) التي تنشئ الخدمة

إليك كيف قد يبدو ذلك في المكوّن `Receipt`:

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

في هذا المثال، يُستخدم `Calculator` باستدعاء دالة Angular [`inject`](/api/core/inject) وتمرير الخدمة إليها.

## الخطوة التالية {#next-step}

<docs-pill-row>
  <docs-pill title="الخطوات التالية بعد الأساسيات" href="essentials/next-steps" />
  <docs-pill title="الدليل المتعمق لحقن التبعيات" href="guide/di" />
</docs-pill-row>
