# اختبار الخدمات

تحتوي الخدمات (services) عادةً على منطق العمل في تطبيقك الذي تعتمد عليه المكوّنات. ويتحقق اختبار الخدمات من أن المنطق يعمل على الوجه الصحيح بمعزل عن غيره، ومستقلًا عن أي مكوّن أو قالب.

يستخدم هذا الدليل [Vitest](https://vitest.dev/)، الذي تتضمنه مشاريع Angular CLI افتراضيًا. للمزيد عن إعداد الاختبار، راجع [دليل النظرة العامة على الاختبار](guide/testing#set-up-for-testing).

## اختبار خدمة {#testing-a-service}

لننظر إلى خدمة `Calculator` التي تنفّذ عمليات حسابية أساسية:

```ts { header: 'calculator.ts' }
import {Service} from '@angular/core';

@Service()
export class Calculator {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }
}
```

لاختبار هذه الخدمة، اضبط `TestBed`، وهي أداة الاختبار في Angular لإنشاء بيئة اختبار معزولة لكل اختبار. فهي تُعدّ حقن التبعيات (dependency injection) وتتيح لك الحصول على نسخ (instances) الخدمة، محاكيةً الطريقة التي يربط بها Angular الأشياء بعضها ببعض في تطبيق حقيقي.

```ts { header: 'calculator.spec.ts' }
import {TestBed} from '@angular/core/testing';
import {beforeEach, describe, expect, it} from 'vitest';
import {Calculator} from './calculator';

describe('Calculator', () => {
  let service: Calculator;

  beforeEach(() => {
    // Injects the Calculator service which is available to Angular
    // because the service uses `@Service`
    service = TestBed.inject(Calculator);
  });

  it('adds two numbers', () => {
    expect(service.add(1, 2)).toBe(3);
  });

  it('subtracts two numbers', () => {
    expect(service.subtract(5, 3)).toBe(2);
  });
});
```

في المثال أعلاه، تحقن كتلة `beforeEach` نسخة جديدة من الخدمة قبل كل اختبار. ويضمن ذلك أن يجري كل اختبار بمعزل دون تسرّب حالة من الاختبارات السابقة.

## اختبار الخدمات ذات التبعيات {#testing-services-with-dependencies}

تعتمد معظم الخدمات على خدمات أخرى كي تعمل على النحو الصحيح. وافتراضيًا، يوفّر `TestBed` التنفيذات الحقيقية لهذه التبعيات (dependencies)، ما يعني أن اختباراتك تشغّل مسارات الشيفرة الفعلية التي يستخدمها تطبيقك. غير أن التبعية قد تكون أحيانًا معقدة أو بطيئة أو لا يمكن التنبؤ بسلوكها. وفي تلك الحالات يمكنك الاستعاضة عنها ببديل متحكَّم فيه.

لننظر إلى خدمة `OrderTotal` التي تعتمد على `TaxCalculator` لحساب السعر النهائي للطلب:

```ts { header: 'tax-calculator.ts' }
import {Service} from '@angular/core';

@Service()
export class TaxCalculator {
  calculate(subtotal: number): number {
    return subtotal * 0.05;
  }
}
```

```ts { header: 'order-total.ts' }
import {inject, Service} from '@angular/core';
import {TaxCalculator} from './tax-calculator';

@Service()
export class OrderTotal {
  private taxCalculator = inject(TaxCalculator);

  total(subtotal: number): number {
    return subtotal + this.taxCalculator.calculate(subtotal);
  }
}
```

في هذا المثال، تستخدم `OrderTotal` الدالة `inject()` لطلب `TaxCalculator` من نظام حقن التبعيات في Angular. وافتراضيًا، يوفّر `TestBed` الـ `TaxCalculator` الحقيقية، وهذا مثالي لحسابات بسيطة كهذه. لكن إذا كانت `TaxCalculator` تتضمن منطقًا معقدًا أو طلبات شبكة أو نتائج لا يمكن التنبؤ بها، فقد ترغب في الاستعاضة عنها ببديل متحكَّم فيه.

### استبدال تبعية ببديل ثابت (stub) {#replacing-a-dependency-with-a-stub}

البديل الثابت (stub) طريقة لاستبدال تبعية أو دالة بأخرى تعيد قيمًا يمكن التنبؤ بها، مما قد يسهّل التحقق من نتائج الاختبار.

لاختبار `OrderTotal` دون الاعتماد على `TaxCalculator` الحقيقية، يمكنك توفير بديل ثابت في إعداد `TestBed`.

```ts { header: 'order-total.spec.ts' }
import {TestBed} from '@angular/core/testing';
import {beforeEach, describe, expect, it, vi, type Mocked} from 'vitest';
import {OrderTotal} from './order-total';
import {TaxCalculator} from './tax-calculator';

// Vitest's `Mocked` utility type ensures the stub is type-safe,
// while `vi.fn()` creates a mock function for each method
const taxCalculatorStub: Mocked<TaxCalculator> = {
  calculate: vi.fn(),
};

describe('OrderTotal', () => {
  let service: OrderTotal;

  beforeEach(() => {
    // `mockReturnValue` sets a controlled return value for the stub
    taxCalculatorStub.calculate.mockReturnValue(5);

    TestBed.configureTestingModule({
      // The `providers` array accepts a provider object where `provide`
      // specifies the dependency to replace and `useValue` defines the stub
      providers: [{provide: TaxCalculator, useValue: taxCalculatorStub}],
    });
    service = TestBed.inject(OrderTotal);
  });

  it('adds tax to the subtotal', () => {
    expect(service.total(100)).toBe(105);
  });
});
```

مع هذا البديل، كلما طلبت `OrderTotal` التبعية `TaxCalculator`، عرف `TestBed` أنه يجب استخدام `taxCalculatorStub` بدلًا منها. ولأن البديل يُرجع القيمة 5 دائمًا، يتحقق الاختبار من أن `OrderTotal` تضيف قيمة الضريبة إلى المجموع الفرعي على الوجه الصحيح بغض النظر عما إذا كان معدل الضريبة يتغير في `TaxCalculator`.

### التحقق من التفاعلات باستخدام الجواسيس (spies) {#verifying-interactions-with-spies}

يتحكم البديل الثابت فيما تعيده التبعية، لكنك تحتاج أحيانًا أيضًا إلى التحقق من أن الخدمة استدعت تبعيتها بالوسائط الصحيحة. ويمكن تحقيق ذلك باستخدام الجواسيس (spies)، التي تتتبّع كيفية استدعاء الدالة. وفي Vitest، هذه الوظيفة مدمجة في `vi.fn()` وتتيح لك كتابة تأكيدات (assertions) على التفاعلات بين الخدمات.

```ts { header: 'order-total.spec.ts' }
import {TestBed} from '@angular/core/testing';
import {afterEach, beforeEach, describe, expect, it, vi, type Mocked} from 'vitest';
import {OrderTotal} from './order-total';
import {TaxCalculator} from './tax-calculator';

const taxCalculatorStub: Mocked<TaxCalculator> = {
  calculate: vi.fn(),
};

describe('OrderTotal', () => {
  let service: OrderTotal;

  beforeEach(() => {
    taxCalculatorStub.calculate.mockReturnValue(5);

    TestBed.configureTestingModule({
      providers: [{provide: TaxCalculator, useValue: taxCalculatorStub}],
    });
    service = TestBed.inject(OrderTotal);
  });

  afterEach(() => {
    taxCalculatorStub.calculate.mockClear();
  });

  it('adds tax to the subtotal', () => {
    expect(service.total(100)).toBe(105);
  });

  // Verify the interaction with a spy
  it('calls the tax calculator', () => {
    service.total(100);
    expect(taxCalculatorStub.calculate).toHaveBeenCalledExactlyOnceWith(100);
  });
});
```

يتحقق الاختبار الجديد من أن `OrderTotal` استدعت `TaxCalculator.calculate` عند حساب الإجمالي. ويفيد هذا عند التحقق من أن التفاعل بين الخدمات جرى على الوجه الصحيح.

## اختبار خدمات HTTP {#testing-http-services}

تستخدم كثير من الخدمات `HttpClient` في Angular لجلب البيانات من خادم. ويوفّر Angular أدوات اختبار مخصصة لـ `HttpClient` تتيح لك التحكم في استجابات HTTP دون إجراء طلبات شبكة حقيقية.

للتفاصيل حول اختبار الخدمات التي تستخدم `HttpClient`، راجع [دليل اختبار HTTP](guide/http/testing).
