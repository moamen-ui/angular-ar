# أساسيات اختبار المكوّنات

المكوّن (component)، خلافًا لجميع أجزاء تطبيق Angular الأخرى، يجمع بين قالب (template) HTML وصنف (class) TypeScript.
المكوّن في حقيقته هو القالب والصنف وهما _يعملان معًا_.
ولاختبار مكوّن اختبارًا كافيًا، ينبغي أن تختبر أنهما يعملان معًا على النحو المقصود.

تتطلب مثل هذه الاختبارات إنشاء العنصر المضيف (host element) للمكوّن في DOM المتصفح، كما يفعل Angular، وفحص تفاعل صنف المكوّن مع DOM كما يصفه قالبه.

تيسّر `TestBed` في Angular هذا النوع من الاختبارات كما سترى في الأقسام التالية.
لكن في كثير من الحالات، يمكن أن يتحقق _اختبار صنف المكوّن وحده_، دون إشراك DOM، من جزء كبير من سلوك المكوّن بطريقة مباشرة وأوضح.

## اختبار DOM للمكوّن {#component-dom-testing}

المكوّن أكثر من مجرد صنفه.
فالمكوّن يتفاعل مع DOM ومع المكوّنات الأخرى.
ولا يمكن للأصناف وحدها أن تخبرك إن كان المكوّن سيُعرض بشكل صحيح، أو سيستجيب لإدخال المستخدم وإيماءاته، أو سيتكامل مع مكوّناته الأب والأبناء.

- هل `Lightswitch.clicked()` مربوطة بأي شيء بحيث يمكن للمستخدم استدعاؤها؟
- هل تُعرض `Lightswitch.message`؟
- هل يستطيع المستخدم فعلًا اختيار البطل الذي يعرضه المكوّن `DashboardHero`؟
- هل يُعرض اسم البطل على النحو المتوقع \(مثلًا بأحرف كبيرة\)؟
- هل يعرض قالب المكوّن `Welcome` رسالة الترحيب؟

قد لا تكون هذه أسئلة مقلقة بالنسبة للمكوّنات البسيطة السابقة المعروضة.
لكن كثيرًا من المكوّنات لها تفاعلات معقدة مع عناصر DOM الموصوفة في قوالبها، فتجعل HTML يظهر ويختفي مع تغير حالة (state) المكوّن.

للإجابة عن هذا النوع من الأسئلة، عليك إنشاء عناصر DOM المرتبطة بالمكوّنات، ويجب أن تفحص DOM للتأكد من أن حالة المكوّن تُعرض بشكل صحيح في الأوقات المناسبة، ويجب أن تحاكي تفاعل المستخدم مع الشاشة لتحديد ما إذا كانت تلك التفاعلات تجعل المكوّن يتصرف على النحو المتوقع.

لكتابة هذا النوع من الاختبارات، ستستخدم ميزات إضافية في `TestBed` إضافةً إلى أدوات مساعدة أخرى للاختبار.

### الاختبارات التي يولّدها CLI {#cli-generated-tests}

ينشئ CLI ملف اختبار أوليًا لك افتراضيًا عندما تطلب منه توليد مكوّن جديد.

على سبيل المثال، يولّد أمر CLI التالي المكوّن `Banner` في المجلد `app/banner` \(بقالب وأنماط مضمّنة\):

```shell
ng generate component banner --inline-template --inline-style
```

كما يولّد ملف اختبار أوليًا للمكوّن، وهو `banner.spec.ts`، يبدو كالتالي:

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

الأسطر الثلاثة الأخيرة فقط من هذا الملف هي التي تختبر المكوّن فعليًا، وكل ما تفعله هو التأكيد على أن Angular يستطيع إنشاء المكوّن.

أما بقية الملف فشيفرة إعداد متكررة (boilerplate) تحسبًا لاختبارات أكثر تقدمًا _قد_ تصبح ضرورية إذا تطور المكوّن إلى شيء ذي شأن.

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

لاحقًا ستستدعي `TestBed.configureTestingModule()` مع استيرادات (imports) ومزوّدات (providers) ومزيد من التصريحات لتلائم احتياجات اختبارك.
ويمكن لدوال `override` الاختيارية أن تضبط جوانب من الإعداد ضبطًا أدق.

NOTE: لا يلزم استدعاء `TestBed.compileComponents` إلا عند استخدام كتل `@defer` في المكوّنات المُختبَرة.

### `createComponent()`

بعد إعداد `TestBed`، تستدعي دالتها `createComponent()`.

```ts
const fixture = TestBed.createComponent(Banner);
```

تنشئ `TestBed.createComponent()` نسخة (instance) من المكوّن `Banner`، وتضيف عنصرًا مقابلًا إلى DOM الخاص بمشغّل الاختبارات، وتعيد [`ComponentFixture`](#componentfixture).

IMPORTANT: لا تُعِد إعداد `TestBed` بعد استدعاء `createComponent`.

تجمّد الدالة `createComponent` تعريف `TestBed` الحالي، وتغلقه أمام أي إعداد إضافي.

لا يمكنك استدعاء أي دوال إعداد أخرى في `TestBed`، لا `configureTestingModule()` ولا أيٍّ من دوال `override...`.
وإذا حاولت ذلك، ترمي `TestBed` خطأً.

### `ComponentFixture`

[`ComponentFixture`](api/core/testing/ComponentFixture) هي أداة تسخير اختبار (test harness) للتفاعل مع المكوّن المُنشأ وعنصره المقابل.

صِل إلى نسخة المكوّن من خلال fixture وتأكد من وجودها باستخدام توقّع (expectation):

```ts
const component = fixture.componentInstance;
expect(component).toBeDefined();
```

### `beforeEach()`

ستضيف مزيدًا من الاختبارات مع تطور هذا المكوّن.
وبدلًا من تكرار إعداد `TestBed` لكل اختبار، تعيد هيكلة الشيفرة لنقل الإعداد إلى `beforeEach()` وبعض المتغيرات المساعدة:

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

HELPFUL: بانتظار العرض (rendering) الأولي في `beforeEach` باستخدام `await fixture.whenStable`، تصبح الاختبارات المنفردة متزامنة.

أضف الآن اختبارًا يحصل على عنصر المكوّن من `fixture.nativeElement` ويبحث عن النص المتوقع.

```ts
it('should contain "banner works!"', () => {
  const bannerElement: HTMLElement = fixture.nativeElement;
  expect(bannerElement.textContent).toContain('banner works!');
});
```

### إنشاء دالة `setup` {#create-a-setup-function}

بديلًا عن `beforeEach`، يمكنك أيضًا إنشاء دالة إعداد تستدعيها في كل اختبار.
وتتميز دالة الإعداد بإمكانية تخصيصها عبر المعاملات.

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

لا يستطيع Angular أن يعرف في وقت التصريف (compile) نوع عنصر HTML الذي يمثله `nativeElement`، أو حتى إن كان عنصر HTML أصلًا.
فقد يكون التطبيق قيد التشغيل على _منصة غير المتصفح_، مثل الخادم أو بيئة node، حيث قد تكون للعنصر واجهة برمجية محدودة أو قد لا يكون موجودًا على الإطلاق.

صُممت الاختبارات في هذا الدليل لتعمل في متصفح، لذا ستكون قيمة `nativeElement` دائمًا `HTMLElement` أو أحد أصنافه المشتقة.

وبمعرفة أنه `HTMLElement` من نوع ما، استخدم `querySelector` القياسية في HTML للتعمق أكثر في شجرة العناصر.

إليك اختبارًا آخر يستدعي `HTMLElement.querySelector` للحصول على عنصر الفقرة والبحث عن نص اللافتة:

```ts
it('should have <p> with "banner works!"', () => {
  const bannerElement: HTMLElement = fixture.nativeElement;
  const p = bannerElement.querySelector('p')!;
  expect(p.textContent).toEqual('banner works!');
});
```

### `DebugElement`

توفر _fixture_ في Angular عنصر المكوّن مباشرةً من خلال `fixture.nativeElement`.

```ts
const bannerElement: HTMLElement = fixture.nativeElement;
```

هذه في الواقع دالة للتسهيل، منفَّذة على أنها `fixture.debugElement.nativeElement`.

```ts
const bannerDe: DebugElement = fixture.debugElement;
const bannerEl: HTMLElement = bannerDe.nativeElement;
```

هناك سبب وجيه لهذا المسار الملتوي للوصول إلى العنصر.

تعتمد خصائص `nativeElement` على بيئة وقت التشغيل.
فقد تشغّل هذه الاختبارات على منصة _غير المتصفح_ ليس لديها DOM، أو لا تدعم محاكاة DOM فيها واجهة `HTMLElement` البرمجية كاملة.

يعتمد Angular على التجريد `DebugElement` ليعمل بأمان على _جميع المنصات المدعومة_.
فبدلًا من إنشاء شجرة عناصر HTML، ينشئ Angular شجرة `DebugElement` تغلّف _العناصر الأصلية_ لمنصة وقت التشغيل.
وتفك الخاصية `nativeElement` تغليف `DebugElement` وتعيد كائن العنصر الخاص بالمنصة.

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

على سبيل المثال، قد يُعرض المكوّن أولًا على الخادم ضمن استراتيجية لجعل التطبيق يبدأ أسرع على الأجهزة ضعيفة الاتصال.
وقد لا يدعم العارض من جهة الخادم واجهة عنصر HTML البرمجية كاملة.
وإذا لم يكن يدعم `querySelector`، فقد يفشل الاختبار السابق.

توفر `DebugElement` دوال استعلام تعمل على جميع المنصات المدعومة.
وتأخذ دوال الاستعلام هذه دالة _شرط_ (predicate) تعيد `true` عندما تطابق عقدة في شجرة `DebugElement` معايير الاختيار.

تنشئ _دالة الشرط_ بمساعدة الصنف `By` المستورد من مكتبة خاصة بمنصة وقت التشغيل.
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

- تختار الدالة الثابتة `By.css()` عقد `DebugElement` باستخدام [محدِّد CSS قياسي](https://developer.mozilla.org/docs/Learn/CSS/Building_blocks/Selectors 'محدِّدات CSS').
- يُرجع الاستعلام `DebugElement` خاصة بالفقرة.
- يجب أن تفك تغليف تلك النتيجة للحصول على عنصر الفقرة.

عندما تصفّي بمحدِّد (selector) CSS وتختبر فقط خصائص _العنصر الأصلي_ في المتصفح، قد يكون أسلوب `By.css` مبالغًا فيه.

وغالبًا ما يكون من الأبسط والأوضح التصفية باستخدام إحدى دوال `HTMLElement` القياسية مثل `querySelector()` أو `querySelectorAll()`.
