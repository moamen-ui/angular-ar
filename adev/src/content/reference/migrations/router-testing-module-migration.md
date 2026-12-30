# الـ migration الخاص بـ RouterTestingModule

يرحّل الـ schematic هذا استخدامات `RouterTestingModule` داخل الاختبارات إلى `RouterModule`.

عندما يستورد اختبار `SpyLocation` من `@angular/common/testing` ويستخدم الخاصية (property) `urlChanges`، سيضيف الـ schematic أيضًا `provideLocationMocks()` للحفاظ على السلوك الأصلي.

شغّل الـ schematic بالأمر:

```shell
ng generate @angular/core:router-testing-module-migration
```

## الخيارات {#options}

| الخيار | التفاصيل                                                                                                                              |
| :----- | :------------------------------------------------------------------------------------------------------------------------------------ |
| `path` | المسار المراد تطبيق الـ migration عليه (نسبةً إلى جذر المشروع). القيمة الافتراضية هي `./`. استخدم هذا الخيار لتطبيق الـ migration على جزء من مشروعك على نحو تدريجي. |

## أمثلة {#examples}

### الحفاظ على خيارات الـ router {#preserve-router-options}

قبل:

```ts
import {RouterTestingModule} from '@angular/router/testing';
import {TestBed} from '@angular/core/testing';
import {SpyLocation} from '@angular/common/testing';

describe('test', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes(routes, {initialNavigation: 'enabledBlocking'})],
    });
  });
});
```

بعد:

```ts
import {RouterModule} from '@angular/router';
import {TestBed} from '@angular/core/testing';
import {SpyLocation} from '@angular/common/testing';

describe('test', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterModule.forRoot(routes, {initialNavigation: 'enabledBlocking'})],
    });
  });
});
```

### إضافة provideLocationMocks عند استيراد `SpyLocation` واستخدام `urlChanges` {#add-providelocationmocks-when-spylocation-is-imported-and-urlchanges-is-used}

قبل:

```ts
import {RouterTestingModule} from '@angular/router/testing';
import {TestBed} from '@angular/core/testing';
import {SpyLocation} from '@angular/common/testing';

describe('test', () => {
  let spy: SpyLocation;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
    });
    spy = TestBed.inject(SpyLocation);
  });

  it('Awesome test', () => {
    expect(spy.urlChanges).toBeDefined();
  });
});
```

بعد:

```ts
import {RouterModule} from '@angular/router';
import {TestBed} from '@angular/core/testing';
import {SpyLocation, provideLocationMocks} from '@angular/common/testing';

describe('test', () => {
  let spy: SpyLocation;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterModule],
      providers: [provideLocationMocks()],
    });
    spy = TestBed.inject(SpyLocation);
  });

  it('Awesome test', () => {
    expect(spy.urlChanges).toBeDefined();
  });
});
```
