# اختبار الـ attribute directives

يعدّل الـ _attribute directive_ سلوك عنصر (element) أو component أو directive آخر.
ويعكس اسمه الطريقة التي يُطبَّق بها الـ directive: كسمة (attribute) على الـ host element.

## اختبار الـ directive `Highlight` {#testing-the-highlight-directive}

يضبط الـ directive `Highlight` في التطبيق النموذجي لون خلفية العنصر (element) بناءً على لون مربوط بالبيانات أو على لون افتراضي \(lightgray\).
كما يضبط خاصية (property) مخصصة للعنصر \(`customProperty`\) على `true` دون سبب سوى إظهار أنه يستطيع ذلك.

```ts
import {Directive, inject, input} from '@angular/core';

/**
 * Set backgroundColor for the attached element to highlight color
 * and set the element's customProperty attribute to true
 */
@Directive({
  selector: '[highlight]',
  host: {
    '[style.backgroundColor]': 'bgColor() || defaultColor',
  },
})
export class Highlight {
  readonly defaultColor = 'rgb(211, 211, 211)'; // lightgray

  readonly bgColor = input('', {alias: 'highlight'});
}
```

وهو مستخدم في أنحاء التطبيق، وربما يظهر استخدامه بأبسط صورة في الـ component `About`:

```ts
@Component({
  imports: [Twain, Highlight],
  template: `
    <h2 highlight="skyblue">About</h2>
    <h3>Quote of the day:</h3>
    <twain-quote />
  `,
})
export class About {}
```

لا يتطلب اختبار الاستخدام المحدد للـ directive `Highlight` داخل الـ component `About` سوى الأساليب المستعرضة في قسم ["اختبارات الـ components المتداخلة"](guide/testing/components-scenarios#nested-component-tests) من [سيناريوهات اختبار الـ components](guide/testing/components-scenarios).

```ts
let fixture: ComponentFixture<About>;

beforeEach(async () => {
  TestBed.configureTestingModule({
    providers: [TwainService, UserService],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
  });
  fixture = TestBed.createComponent(About);
  await fixture.whenStable();
});

it('should have skyblue <h2>', () => {
  const h2: HTMLElement = fixture.nativeElement.querySelector('h2');
  const bgColor = h2.style.backgroundColor;
  expect(bgColor).toBe('skyblue');
});
```

غير أن اختبار حالة استخدام واحدة لا يستكشف على الأرجح كامل قدرات الـ directive.
أما البحث عن جميع الـ components التي تستخدم الـ directive واختبارها فعمل مضنٍ وهش، ومن المستبعد بالقدر نفسه تقريبًا أن يوفّر تغطية كاملة.

قد تفيد _اختبارات الصنف (class) وحده_، لكن الـ attribute directives مثل هذا الـ directive تميل إلى التعامل مع الـ DOM.
واختبارات الوحدة (unit test) المعزولة لا تمسّ الـ DOM، ولذلك لا تبعث على الثقة في فاعلية الـ directive.

والحل الأفضل هو إنشاء component اختبار مصطنع يعرض جميع طرق تطبيق الـ directive.

```angular-ts
@Component({
  imports: [Highlight],
  template: `
    <h2 highlight="yellow">Something Yellow</h2>
    <h2 highlight>The Default (Gray)</h2>
    <h2>No Highlight</h2>
    <input #box [highlight]="box.value" value="cyan" />
  `,
})
class Test {}
```

<img alt="اختبار HighlightDirective أثناء العمل" src="assets/images/guide/testing/highlight-directive-spec.png">

HELPFUL: تربط حالة `<input>` الـ directive `Highlight` باسم قيمة لون مكتوبة في مربع الإدخال.
والقيمة الأولية هي الكلمة "cyan"، ولذلك ينبغي أن تكون هي لون خلفية مربع الإدخال.

وهذه بعض اختبارات هذا الـ component:

```ts
let fixture: ComponentFixture<Test>;
let des: DebugElement[]; // the three elements w/ the directive

beforeEach(async () => {
  fixture = TestBed.createComponent(Test);
  await fixture.whenStable();

  // all elements with an attached Highlight
  des = fixture.debugElement.queryAll(By.directive(Highlight));
});

// color tests
it('should have three highlighted elements', () => {
  expect(des.length).toBe(3);
});

it('should color 1st <h2> background "yellow"', () => {
  const bgColor = des[0].nativeElement.style.backgroundColor;
  expect(bgColor).toBe('yellow');
});

it('should color 2nd <h2> background w/ default color', () => {
  const dir = des[1].injector.get(Highlight);
  const bgColor = des[1].nativeElement.style.backgroundColor;
  expect(bgColor).toBe(dir.defaultColor);
});

it('should bind <input> background to value color', async () => {
  // easier to work with nativeElement
  const input = des[2].nativeElement as HTMLInputElement;
  expect(input.style.backgroundColor, 'initial backgroundColor').toBe('cyan');

  input.value = 'green';

  // Dispatch a DOM event so that Angular responds to the input value change.
  input.dispatchEvent(new Event('input'));
  await fixture.whenStable();

  expect(input.style.backgroundColor, 'changed backgroundColor').toBe('green');
});

it('bare <h2> should not have a backgroundColor', () => {
  // the h2 without the Highlight directive
  const bareH2 = fixture.debugElement.query(By.css('h2:not([highlight])'));

  expect(bareH2.styles.backgroundColor).toBeUndefined();
});
```

وهناك بعض الأساليب الجديرة بالملاحظة:

- المُسنَد `By.directive` طريقة ممتازة للحصول على العناصر التي تحمل هذا الـ directive _حين تكون أنواع تلك العناصر مجهولة_
- يساعد [الصنف الزائف `:not`](https://developer.mozilla.org/docs/Web/CSS/:not) في `By.css('h2:not([highlight])')` على إيجاد عناصر `<h2>` التي _لا_ تحمل الـ directive.
  أما `By.css('*:not([highlight])')` فيجد _أي_ عنصر لا يحمل الـ directive.

- تتيح `DebugElement.styles` الوصول إلى أنماط العنصر حتى في غياب متصفح حقيقي، بفضل التجريد الذي يوفّره `DebugElement`.
  لكن لا تتردد في استغلال `nativeElement` حين يبدو ذلك أسهل أو أوضح من التجريد.

- يضيف Angular الـ directive إلى الـ injector الخاص بالعنصر الذي يُطبَّق عليه.
  ويستخدم اختبار اللون الافتراضي الـ injector الخاص بالعنصر `<h2>` الثاني للحصول على نسخة `Highlight` الخاصة به وعلى `defaultColor` فيها.

- تتيح `DebugElement.properties` الوصول إلى الخاصية المخصصة المصطنعة التي يضبطها الـ directive

## اختبار directive بمعزل عن غيره {#testing-a-directive-in-isolation}

يمكن إنشاء directive بمفرده باستخدام `TestBed.createDirective()`، وهي تعيد `DirectiveFixture`. وبدلًا من ذلك يمكنك عرضه عبر الـ template الخاص بأحد الـ components.
ويمكن اختبار الـ directive `Highlight` بهذه الطريقة، باستخدام الـ input في component اختبار محلي للتحكم في الـ directive.

```ts
@Component({
  imports: [Highlight],
  template: `<p [highlight]="color()">{{ color() }}</p>`,
})
class Test {
  readonly color = input('');
}

describe('Highlight', () => {
  let fixture: ComponentFixture<Test>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(Test);
    await fixture.whenStable();
  });

  it('should use the specified color once an input is provided', async () => {
    fixture.componentRef.setInput('color', 'blue');
    await fixture.whenStable();

    const p = fixture.nativeElement.querySelector('p');
    expect(p.style.backgroundColor).toBe('blue');
  });
});
```
