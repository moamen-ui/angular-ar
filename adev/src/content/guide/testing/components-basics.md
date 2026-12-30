# أساسيات اختبار الـ components

الـ component، خلافًا لجميع أجزاء تطبيق Angular الأخرى، يجمع بين template HTML وصنف (class) TypeScript.
الـ component في حقيقته هو الـ template والصنف وهما _يعملان معًا_.
ولاختبار component اختبارًا كافيًا، ينبغي أن تختبر أنهما يعملان معًا على النحو المقصود.

تتطلب مثل هذه الاختبارات إنشاء الـ host element للـ component في الـ DOM الخاص بالمتصفح، كما يفعل Angular، وفحص تفاعل صنف الـ component مع الـ DOM كما يصفه الـ template الخاص به.

تيسّر `TestBed` في Angular هذا النوع من الاختبارات كما سترى في الأقسام التالية.
لكن في كثير من الحالات، يمكن أن يتحقق _اختبار صنف الـ component وحده_، دون إشراك الـ DOM، من جزء كبير من سلوك الـ component بطريقة مباشرة وأوضح.

## اختبار الـ DOM للـ component {#component-dom-testing}

الـ component أكثر من مجرد صنفه (class).
فالـ component يتفاعل مع الـ DOM ومع الـ components الأخرى.
ولا يمكن للأصناف وحدها أن تخبرك إن كان الـ component سيُعرض بشكل صحيح، أو سيستجيب لإدخال المستخدم وإيماءاته، أو سيتكامل مع الـ component الأب (parent) والـ components الأبناء (child).

- هل `Lightswitch.clicked()` مربوطة بأي شيء بحيث يمكن للمستخدم استدعاؤها؟
- هل تُعرض `Lightswitch.message`؟
- هل يستطيع المستخدم فعلًا اختيار البطل الذي يعرضه الـ component `DashboardHero`؟
- هل يُعرض اسم البطل على النحو المتوقع \(مثلًا بأحرف كبيرة\)؟
- هل يعرض الـ template الخاص بالـ component `Welcome` رسالة الترحيب؟

قد لا تكون هذه أسئلة مقلقة بالنسبة للـ components البسيطة السابقة المعروضة.
لكن كثيرًا من الـ components لها تفاعلات معقدة مع عناصر (element) DOM الموصوفة في الـ templates الخاصة بها، فتجعل HTML يظهر ويختفي مع تغير حالة (state) الـ component.

للإجابة عن هذا النوع من الأسئلة، عليك إنشاء عناصر DOM المرتبطة بالـ components، ويجب أن تفحص الـ DOM للتأكد من أن حالة الـ component تُعرض بشكل صحيح في الأوقات المناسبة، ويجب أن تحاكي تفاعل المستخدم مع الشاشة لتحديد ما إذا كانت تلك التفاعلات تجعل الـ component يتصرف على النحو المتوقع.

لكتابة هذا النوع من الاختبارات، ستستخدم ميزات إضافية في `TestBed` إضافةً إلى أدوات مساعدة أخرى للاختبار.

### الاختبارات التي يولّدها CLI {#cli-generated-tests}

ينشئ CLI ملف اختبار أوليًا لك افتراضيًا عندما تطلب منه توليد component جديد.

على سبيل المثال، يولّد أمر CLI التالي الـ component `Banner` في المجلد `app/banner` \(بـ template وأنماط مضمّنة\):

```shell
ng generate component banner --inline-template --inline-style
```

كما يولّد ملف اختبار أوليًا للـ component، وهو `banner.spec.ts`، يبدو كالتالي:

```ts
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {Banner} from './banner';

describe('Banner', () => {
  let component: Banner;
  let fixture: ComponentFixture<Banner>;

  beforeEach(async () => {
    TestBed.configureTestingModule({});

    fixture = TestBed.createComponent(Banner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

### تقليص الإعداد {#reduce-the-setup}

الأسطر الثلاثة الأخيرة فقط من هذا الملف هي التي تختبر الـ component فعليًا، وكل ما تفعله هو التأكيد على أن Angular يستطيع إنشاء الـ component.

أما بقية الملف فشيفرة إعداد boilerplate تحسبًا لاختبارات أكثر تقدمًا _قد_ تصبح ضرورية إذا تطور الـ component إلى شيء ذي شأن.

ستتعرف على ميزات الاختبار المتقدمة هذه في الأقسام التالية.
أما الآن، فيمكنك تقليص ملف الاختبار هذا تقليصًا جذريًا إلى حجم أسهل في التعامل:

```ts
describe('Banner (minimal)', () => {
  it('should create', () => {
    const fixture = TestBed.createComponent(Banner);
    const component = fixture.componentInstance;
    expect(component).toBeDefined();
  });
});
```

لاحقًا ستستدعي `TestBed.configureTestingModule()` مع استيرادات (imports) والـ providers ومزيد من التصريحات لتلائم احتياجات اختبارك.
ويمكن لدوال `override` الاختيارية أن تضبط جوانب من الإعداد ضبطًا أدق.

NOTE: لا يلزم استدعاء `TestBed.compileComponents` إلا عند استخدام كتل `@defer` في الـ components المُختبَرة.

### `createComponent()`

بعد إعداد `TestBed`، تستدعي دالتها `createComponent()`.

```ts
const fixture = TestBed.createComponent(Banner);
```

تنشئ `TestBed.createComponent()` نسخة من الـ component `Banner`، وتضيف عنصرًا (element) مقابلًا إلى الـ DOM الخاص بالـ test runner، وتعيد [`ComponentFixture`](#componentfixture).

IMPORTANT: لا تُعِد إعداد `TestBed` بعد استدعاء `createComponent`.

تجمّد الدالة `createComponent` تعريف `TestBed` الحالي، وتغلقه أمام أي إعداد إضافي.

لا يمكنك استدعاء أي دوال إعداد أخرى في `TestBed`، لا `configureTestingModule()` ولا أيٍّ من دوال `override...`.
وإذا حاولت ذلك، ترمي `TestBed` خطأً.

### `ComponentFixture`

[`ComponentFixture`](api/core/testing/ComponentFixture) هي test harness للتفاعل مع الـ component المُنشأ وعنصره (element) المقابل.

صِل إلى نسخة الـ component من خلال الـ fixture وتأكد من وجودها باستخدام توقّع (expectation):

```ts
const component = fixture.componentInstance;
expect(component).toBeDefined();
```

### `beforeEach()`

ستضيف مزيدًا من الاختبارات مع تطور هذا الـ component.
وبدلًا من تكرار إعداد `TestBed` لكل اختبار، تعيد هيكلة الشيفرة لنقل الإعداد إلى `beforeEach()` وبعض المتغيرات (variable) المساعدة:

```ts
describe('Banner (with beforeEach)', () => {
  let component: Banner;
  let fixture: ComponentFixture<Banner>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Banner);
    component = fixture.componentInstance;

    await fixture.whenStable(); // necessary to wait for the initial rendering
  });

  it('should create', () => {
    expect(component).toBeDefined();
  });
});
```

HELPFUL: بانتظار العرض (rendering) الأولي في `beforeEach` باستخدام `await fixture.whenStable`، تصبح الاختبارات المنفردة متزامنة (synchronous).

أضف الآن اختبارًا يحصل على عنصر (element) الـ component من `fixture.nativeElement` ويبحث عن النص المتوقع.

```ts
it('should contain "banner works!"', () => {
  const bannerElement: HTMLElement = fixture.nativeElement;
  expect(bannerElement.textContent).toContain('banner works!');
});
```

### إنشاء دالة `setup` {#create-a-setup-function}

بديلًا عن `beforeEach`، يمكنك أيضًا إنشاء دالة (function) إعداد تستدعيها في كل اختبار.
وتتميز دالة الإعداد بإمكانية تخصيصها عبر المعاملات (parameter).

فيما يلي مثال على ما يمكن أن تبدو عليه دالة الإعداد:

```ts
function setup(providers?: Provider[]): ComponentFixture<Banner> {
  TestBed.configureTestingModule({providers});
  return TestBed.createComponent(Banner);
}
```

### `nativeElement`

قيمة `ComponentFixture.nativeElement` من النوع `any`.
وستصادف لاحقًا `DebugElement.nativeElement`، وهي أيضًا من النوع `any`.

لا يستطيع Angular أن يعرف في وقت التصريف (compile time) نوع عنصر (element) HTML الذي يمثله `nativeElement`، أو حتى إن كان عنصر HTML أصلًا.
فقد يكون التطبيق قيد التشغيل على _منصة غير المتصفح_، مثل الخادم (server) أو بيئة node، حيث قد يكون للعنصر API محدود أو قد لا يكون موجودًا على الإطلاق.

صُممت الاختبارات في هذا الدليل لتعمل في متصفح، لذا ستكون قيمة `nativeElement` دائمًا `HTMLElement` أو أحد أصنافه (class) المشتقة.

وبمعرفة أنه `HTMLElement` من نوع ما، استخدم `querySelector` القياسية في HTML للتعمق أكثر في شجرة (tree) العناصر.

إليك اختبارًا آخر يستدعي `HTMLElement.querySelector` للحصول على عنصر الفقرة والبحث عن نص اللافتة:

```ts
it('should have <p> with "banner works!"', () => {
  const bannerElement: HTMLElement = fixture.nativeElement;
  const p = bannerElement.querySelector('p')!;
  expect(p.textContent).toEqual('banner works!');
});
```

### `DebugElement`

يوفّر الـ _fixture_ في Angular عنصر (element) الـ component مباشرةً من خلال `fixture.nativeElement`.

```ts
const bannerElement: HTMLElement = fixture.nativeElement;
```

هذه في الواقع دالة للتسهيل، منفَّذة على أنها `fixture.debugElement.nativeElement`.

```ts
const bannerDe: DebugElement = fixture.debugElement;
const bannerEl: HTMLElement = bannerDe.nativeElement;
```

هناك سبب وجيه لهذا المسار الملتوي للوصول إلى العنصر.

تعتمد خصائص (property) `nativeElement` على بيئة وقت التشغيل (runtime).
فقد تشغّل هذه الاختبارات على منصة _غير المتصفح_ ليس لديها DOM، أو لا تدعم محاكاة الـ DOM فيها الـ API الكامل لـ `HTMLElement`.

يعتمد Angular على التجريد `DebugElement` ليعمل بأمان على _جميع المنصات المدعومة_.
فبدلًا من إنشاء شجرة (tree) عناصر HTML، ينشئ Angular شجرة `DebugElement` تغلّف _العناصر الأصلية_ لمنصة وقت التشغيل.
وتفك الخاصية `nativeElement` تغليف `DebugElement` وتعيد كائن (object) العنصر الخاص بالمنصة.

ولأن اختبارات الأمثلة في هذا الدليل مصممة للعمل في المتصفح فقط، فإن `nativeElement` في هذه الاختبارات يكون دائمًا `HTMLElement`، ويمكنك استكشاف دواله وخصائصه المألوفة داخل الاختبار.

إليك الاختبار السابق، وقد أعيد تنفيذه باستخدام `fixture.debugElement.nativeElement`:

```ts
it('should find the <p> with fixture.debugElement.nativeElement', () => {
  const bannerDe: DebugElement = fixture.debugElement;
  const bannerEl: HTMLElement = bannerDe.nativeElement;
  const p = bannerEl.querySelector('p')!;
  expect(p.textContent).toEqual('banner works!');
});
```

لدى `DebugElement` دوال وخصائص أخرى مفيدة في الاختبارات، كما سترى في مواضع أخرى من هذا الدليل.

تستورد الرمز `DebugElement` من مكتبة Angular core.

```ts
import {DebugElement} from '@angular/core';
```

### `By.css()`

مع أن الاختبارات في هذا الدليل تعمل كلها في المتصفح، فقد تعمل بعض التطبيقات على منصة مختلفة في بعض الأوقات على الأقل.

على سبيل المثال، قد يُعرض الـ component أولًا على الخادم (server) ضمن استراتيجية لجعل التطبيق يبدأ أسرع على الأجهزة ضعيفة الاتصال.
وقد لا يدعم العارض من جهة الخادم الـ API الكامل لعنصر (element) HTML.
وإذا لم يكن يدعم `querySelector`، فقد يفشل الاختبار السابق.

توفر `DebugElement` دوال (function) استعلام تعمل على جميع المنصات المدعومة.
وتأخذ دوال الاستعلام هذه دالة _شرط_ (predicate) تعيد `true` عندما تطابق عقدة (node) في شجرة (tree) `DebugElement` معايير الاختيار.

تنشئ _دالة الشرط_ بمساعدة الصنف `By` المستورد من مكتبة خاصة بمنصة وقت التشغيل (runtime).
وإليك استيراد `By` لمنصة المتصفح:

```ts
import {By} from '@angular/platform-browser';
```

يعيد المثال التالي تنفيذ الاختبار السابق باستخدام `DebugElement.query()` ودالة المتصفح `By.css`.

```ts
it('should find the <p> with fixture.debugElement.query(By.css)', () => {
  const bannerDe: DebugElement = fixture.debugElement;
  const paragraphDe = bannerDe.query(By.css('p'));
  const p: HTMLElement = paragraphDe.nativeElement;
  expect(p.textContent).toEqual('banner works!');
});
```

بعض الملاحظات الجديرة بالانتباه:

- تختار الدالة الثابتة `By.css()` عقد `DebugElement` باستخدام [CSS selector قياسي](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors 'CSS selectors').
- يُرجع الاستعلام `DebugElement` خاصة بالفقرة.
- يجب أن تفك تغليف تلك النتيجة للحصول على عنصر الفقرة.

عندما تصفّي بـ CSS selector وتختبر فقط خصائص (property) _العنصر الأصلي_ في المتصفح، قد يكون أسلوب `By.css` مبالغًا فيه.

وغالبًا ما يكون من الأبسط والأوضح التصفية باستخدام إحدى دوال `HTMLElement` القياسية مثل `querySelector()` أو `querySelectorAll()`.
