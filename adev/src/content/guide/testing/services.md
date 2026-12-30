# اختبار الـ services

تحتوي الـ services عادةً على منطق العمل في تطبيقك الذي تعتمد عليه الـ components. ويتحقق اختبار الـ services من أن المنطق يعمل على الوجه الصحيح بمعزل عن غيره، ومستقلًا عن أي component أو template.

يستخدم هذا الدليل [Vitest](https://vitest.dev/)، الذي تتضمنه مشاريع Angular CLI افتراضيًا. للمزيد عن إعداد الاختبار، راجع [دليل النظرة العامة على الاختبار](guide/testing#set-up-for-testing).

## اختبار الـ service {#testing-a-service}

لننظر إلى الـ service `Calculator` الذي ينفّذ عمليات حسابية أساسية:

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

لاختبار هذا الـ service، اضبط `TestBed`، وهو أداة الاختبار في Angular لإنشاء بيئة اختبار معزولة لكل اختبار. فهو يُعدّ الـ dependency injection ويتيح لك الحصول على نسخ الـ service، محاكيًا الطريقة التي يربط بها Angular الأشياء بعضها ببعض في تطبيق حقيقي.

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

في المثال أعلاه، تحقن كتلة `beforeEach` نسخة جديدة من الـ service قبل كل اختبار. ويضمن ذلك أن يجري كل اختبار بمعزل دون تسرّب حالة (state) من الاختبارات السابقة.

## اختبار الـ services ذات الـ dependencies {#testing-services-with-dependencies}

تعتمد معظم الـ services على services أخرى كي تعمل على النحو الصحيح. وافتراضيًا، يوفّر `TestBed` التنفيذات الحقيقية لهذه الـ dependencies، ما يعني أن اختباراتك تشغّل مسارات الشيفرة الفعلية التي يستخدمها تطبيقك. غير أن الـ dependency قد يكون أحيانًا معقدًا أو بطيئًا أو لا يمكن التنبؤ بسلوكه. وفي تلك الحالات يمكنك الاستعاضة عنه ببديل متحكَّم فيه.

لننظر إلى الـ service `OrderTotal` الذي يعتمد على `TaxCalculator` لحساب السعر النهائي للطلب:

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

في هذا المثال، يستخدم `OrderTotal` الدالة `inject()` لطلب `TaxCalculator` من نظام الـ dependency injection في Angular. وافتراضيًا، يوفّر `TestBed` الـ `TaxCalculator` الحقيقي، وهذا مثالي لحسابات بسيطة كهذه. لكن إذا كان `TaxCalculator` يتضمن منطقًا معقدًا أو طلبات (request) شبكة أو نتائج لا يمكن التنبؤ بها، فقد ترغب في الاستعاضة عنه ببديل متحكَّم فيه.

### استبدال الـ dependency بـ stub {#replacing-a-dependency-with-a-stub}

الـ stub طريقة لاستبدال dependency أو دالة بأخرى تعيد قيمًا يمكن التنبؤ بها، مما قد يسهّل التحقق من نتائج الاختبار.

لاختبار `OrderTotal` دون الاعتماد على `TaxCalculator` الحقيقي، يمكنك توفير stub في إعداد `TestBed`.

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

مع هذا الـ stub، كلما طلب `OrderTotal` الـ dependency `TaxCalculator`، عرف `TestBed` أنه يجب استخدام `taxCalculatorStub` بدلًا منه. ولأن الـ stub يُرجع القيمة 5 دائمًا، يتحقق الاختبار من أن `OrderTotal` يضيف قيمة الضريبة إلى المجموع الفرعي على الوجه الصحيح بغض النظر عما إذا كان معدل الضريبة يتغير في `TaxCalculator`.

### التحقق من التفاعلات باستخدام الـ spies {#verifying-interactions-with-spies}

يتحكم الـ stub فيما يعيده الـ dependency، لكنك تحتاج أحيانًا أيضًا إلى التحقق من أن الـ service استدعى الـ dependency الخاص به بالوسائط (argument) الصحيحة. ويمكن تحقيق ذلك باستخدام الـ spies، التي تتتبّع كيفية استدعاء الدالة (function). وفي Vitest، هذه الوظيفة مدمجة في `vi.fn()` وتتيح لك كتابة تأكيدات (assertions) على التفاعلات بين الـ services.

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

يتحقق الاختبار الجديد من أن `OrderTotal` استدعى `TaxCalculator.calculate` عند حساب الإجمالي. ويفيد هذا عند التحقق من أن التفاعل بين الـ services جرى على الوجه الصحيح.

## اختبار الـ services الخاصة بـ HTTP {#testing-http-services}

تستخدم كثير من الـ services الـ `HttpClient` في Angular لجلب البيانات من خادم (server). ويوفّر Angular أدوات اختبار مخصصة لـ `HttpClient` تتيح لك التحكم في استجابات HTTP دون إجراء طلبات (request) شبكة حقيقية.

للتفاصيل حول اختبار الـ services التي تستخدم `HttpClient`، راجع [دليل اختبار HTTP](guide/http/testing).
