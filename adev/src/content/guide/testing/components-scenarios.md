# سيناريوهات اختبار الـ components

يستعرض هذا الدليل حالات الاستخدام الشائعة في اختبار الـ components.

## الـ component binding {#component-binding}

في تطبيق المثال، يعرض الـ component `Banner` نص عنوان ثابتًا (static) في الـ HTML template.

بعد بضعة تغييرات، يعرض الـ component `Banner` عنوانًا ديناميكيًا عن طريق الـ binding بخاصية `title` في الـ component كما يلي.

```angular-ts {header: "banner.ts"}
import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-banner',
  template: '<h1>{{ title() }}</h1>',
  styles: ['h1 { color: green; font-size: 350%}'],
})
export class Banner {
  title = signal('Test Tour of Heroes');
}
```

رغم بساطة هذا المثال، تقرر إضافة اختبار للتأكد من أن الـ component يعرض بالفعل المحتوى الصحيح في المكان الذي تتوقعه.

### الاستعلام عن العنصر `<h1>` {#query-for-the-h1}

ستكتب سلسلة من الاختبارات التي تفحص قيمة العنصر `<h1>` الذي يحيط بالـ interpolation binding للخاصية (property) _title_.

تحدّث `beforeEach` ليعثر على ذلك العنصر (element) باستخدام `querySelector` القياسية في HTML ويسنده إلى المتغير `h1`.

```ts {header: "banner.component.spec.ts"}
let component: Banner;
let fixture: ComponentFixture<Banner>;
let h1: HTMLElement;

beforeEach(() => {
  fixture = TestBed.createComponent(Banner);
  component = fixture.componentInstance; // Banner test instance
  h1 = fixture.nativeElement.querySelector('h1');
});
```

### `createComponent()` لا تربط البيانات {#createcomponent-does-not-bind-data}

في اختبارك الأول، تريد أن تتأكد من أن الشاشة تعرض `title` الافتراضي.
وقد يدفعك حدسك إلى كتابة اختبار يفحص `<h1>` فورًا هكذا:

```ts
it('should display original title', () => {
  expect(h1.textContent).toContain(component.title());
});
```

_يفشل هذا الاختبار_ وتظهر الرسالة:

```shell {hideCopy}
expected '' to contain 'Test Tour of Heroes'.
```

يحدث الـ binding عندما ينفّذ Angular **الـ change detection**.

في بيئة الإنتاج، يعمل الـ change detection تلقائيًا عندما ينشئ Angular component أو عندما يضغط المستخدم على مفتاح مثلًا.

لا تطلق `TestBed.createComponent` الـ change detection بشكل متزامن (synchronous)، وهي حقيقة يؤكدها الاختبار المعدّل:

```ts
it('no title in the DOM after createComponent()', () => {
  expect(h1.textContent).toEqual('');
});
```

### `whenStable()`

يمكنك أن تطلب من `TestBed` انتظار تشغيل الـ change detection باستخدام `await fixture.whenStable()`.
عندها فقط يحتوي `<h1>` على العنوان المتوقع.

```ts
it('should display original title', async () => {
  await fixture.whenStable();
  expect(h1.textContent).toContain(component.title());
});
```

تأخير الـ change detection مقصود ومفيد.
فهو يمنح المختبِر فرصة لفحص الحالة (state) في الـ component وتغييرها _قبل أن يبدأ Angular الـ data binding ويستدعي [الـ lifecycle hooks](guide/components/lifecycle)_.

إليك اختبارًا آخر يغيّر خاصية `title` في الـ component _قبل_ استدعاء `fixture.whenStable()`.

```ts
it('should display a different test title', async () => {
  component.title.set('Test Title');
  await fixture.whenStable();
  expect(h1.textContent).toContain('Test Title');
});
```

### ربط الـ signals بالـ inputs {#binding-signals-to-inputs}

لكي تنعكس التغييرات على الـ inputs وتستمع إلى الـ outputs، يمكنك ربط الـ signals بالـ inputs والدوال (function) بالـ outputs ديناميكيًا.

```ts
import {inputBinding, outputBinding} from '@angular/core';
import {TestBed} from '@angular/core/testing';

const fixture = TestBed.createComponent(ValueDisplay, {
  bindings: [
    inputBinding('value', value),
    outputBinding('valueChange', () =>  (/* ... */) ),
  ],
});
```

### تغيير قيمة حقل إدخال باستخدام `dispatchEvent()` {#change-an-input-value-with-dispatchevent}

لمحاكاة إدخال المستخدم، اعثر على عنصر (element) الإدخال واضبط خاصيته `value`.

لكن توجد خطوة وسيطة أساسية.

لا يعرف Angular أنك ضبطت الخاصية `value` لعنصر الإدخال.
فلن يقرأ تلك الخاصية (property) حتى تطلق حدث `input` للعنصر باستدعاء `dispatchEvent()`.

يوضّح المثال التالي، لـ component يستخدم `TitleCasePipe`، التسلسل الصحيح.

```ts
it('should convert hero name to Title Case', async () => {
  const hostElement = fixture.nativeElement;
  const nameInput: HTMLInputElement = hostElement.querySelector('input')!;
  const nameDisplay: HTMLElement = hostElement.querySelector('span')!;

  // simulate user entering a new name into the input box
  nameInput.value = 'quick BROWN  fOx';

  // Dispatch a DOM event so that Angular learns of input value change.
  nameInput.dispatchEvent(new Event('input'));

  // Wait for Angular to update the display binding through the title pipe
  await fixture.whenStable();

  expect(nameDisplay.textContent).toBe('Quick Brown  Fox');
});
```

## الـ component الذي له dependency {#component-with-a-dependency}

كثيرًا ما تكون للـ components dependencies من الـ services.

يعرض الـ component `Welcome` رسالة ترحيب للمستخدم المسجّل دخوله.
وهو يعرف هوية المستخدم من خلال خاصية (property) في `UserAuthentication` المحقون:

```angular-ts
import {Component, computed, inject} from '@angular/core';
import {UserAuthentication} from '../model/user.authentication';

@Component({
  selector: 'app-welcome',
  template: '<h3 class="welcome"><i>{{ welcome() }}</i></h3>',
})
export class Welcome {
  private userAuth = inject(UserAuthentication);
  welcome = computed(() =>
    this.userAuth.isLoggedIn() ? `Welcome, ${this.userAuth.user().name}` : 'Please log in.',
  );
}
```

يحتوي الـ component `Welcome` على منطق اتخاذ قرار يتفاعل مع الـ service، وهو منطق يجعل هذا الـ component جديرًا بالاختبار.

### توفير بدائل اختبارية للـ services {#provide-service-test-doubles}

لا يلزم تزويد _الـ component قيد الاختبار_ بـ services حقيقية.

قد يكون حقن `UserAuthentication` الحقيقي صعبًا.
فقد يطلب الـ service الحقيقي من المستخدم بيانات تسجيل الدخول ويحاول الوصول إلى خادم (server) مصادقة.
ويمكن أن يصعب اعتراض هذه السلوكيات. انتبه إلى أن استخدام البدائل الاختبارية (test doubles) يجعل سلوك الاختبار مختلفًا عن بيئة الإنتاج، لذا استخدمها باعتدال.

### الحصول على الـ services المحقونة {#get-injected-services}

تحتاج الاختبارات إلى الوصول إلى `UserAuthentication` المحقون في الـ component `Welcome`.

يمتلك Angular نظام حقن هرميًا.
فقد توجد injectors على عدة مستويات، من الـ root injector الذي ينشئه `TestBed` نزولًا عبر شجرة (tree) الـ components.

الطريقة الأكثر أمانًا للحصول على الـ service المحقون، وهي الطريقة التي **_تنجح دائمًا_**،
هي **الحصول عليه من الـ injector الخاص بـ _الـ component قيد الاختبار_**.
والـ component injector هو خاصية (property) في `DebugElement` التابع للـ fixture.

```ts
// UserAuthentication actually injected into the component
userAuth = fixture.debugElement.injector.get(UserAuthentication);
```

HELPFUL: هذا ليس ضروريًا _في العادة_. فكثيرًا ما تُوفَّر الـ services في الـ root أو في تجاوزات TestBed، ويمكن استرجاعها بسهولة أكبر باستخدام `TestBed.inject()` (انظر أدناه).

### `TestBed.inject()`

هذه الطريقة أسهل تذكرًا وأقل إسهابًا من استرجاع الـ service باستخدام `DebugElement` التابع للـ fixture.

في مجموعة الاختبارات هذه، الـ provider _الوحيد_ لـ `UserAuthentication` هو الـ root testing module، لذا من الآمن استدعاء `TestBed.inject()` كما يلي:

```ts
userAuth = TestBed.inject(UserAuthentication);
```

HELPFUL: للاطلاع على حالة استخدام لا تعمل فيها `TestBed.inject()`، راجع قسم [_تجاوز providers الـ component_](#override-component-providers) الذي يشرح متى يجب عليك الحصول على الـ service من الـ component injector بدلًا من ذلك، ولماذا.

### الإعداد النهائي والاختبارات {#final-setup-and-tests}

إليك `beforeEach()` كاملة، باستخدام `TestBed.inject()`:

```ts
let fixture: ComponentFixture<Welcome>;
let comp: Welcome;
let userAuth: UserAuthentication; // the TestBed injected service
let el: HTMLElement; // the DOM element with the welcome message

beforeEach(() => {
  fixture = TestBed.createComponent(Welcome);
  comp = fixture.componentInstance;

  // UserAuthentication from the root injector
  userAuth = TestBed.inject(UserAuthentication);

  //  get the "welcome" element by CSS selector (e.g., by class name)
  el = fixture.nativeElement.querySelector('.welcome');
});
```

وإليك بعض الاختبارات:

```ts
it('should welcome the user', async () => {
  await fixture.whenStable();
  const content = el.textContent;

  expect(content, '"Welcome ..."').toContain('Welcome');
  expect(content, 'expected name').toContain('Test User');
});

it('should welcome "Bubba"', async () => {
  userAuth.user.set({name: 'Bubba'}); // welcome message hasn't been shown yet
  await fixture.whenStable();

  expect(el.textContent).toContain('Bubba');
});

it('should request login if not logged in', async () => {
  userAuth.isLoggedIn.set(false); // welcome message hasn't been shown yet
  await fixture.whenStable();
  const content = el.textContent;

  expect(content, 'not welcomed').not.toContain('Welcome');
  expect(content, '"log in"').toMatch(/log in/i);
});
```

الاختبار الأول اختبار تحقق أساسي؛ فهو يؤكد أن `UserAuthentication` يُستدعى ويعمل.

HELPFUL: الوسيط (argument) الثاني للدالة `expect` \(مثل `'expected name'`\) هو تسمية اختيارية تظهر عند الفشل.
إذا لم يتحقق التوقع، يُلحق Vitest هذه التسمية برسالة فشل التوقع.
وفي مواصفة اختبار (spec) تحتوي على عدة توقعات، يمكن أن تساعد على توضيح الخطأ الذي حدث وأي توقع قد فشل.

تؤكد الاختبارات المتبقية منطق الـ component عندما يُرجع الـ service قيمًا مختلفة.
يتحقق الاختبار الثاني من أثر تغيير اسم المستخدم.
ويتحقق الاختبار الثالث من أن الـ component يعرض الرسالة المناسبة عند عدم وجود مستخدم مسجّل الدخول.

## الـ component الذي له service غير متزامن {#component-with-async-service}

في هذا المثال، يستضيف الـ template الخاص بالـ component `About` الـ component `Twain`.
ويعرض الـ component `Twain` اقتباسات Mark Twain.

```angular-html
<p class="twain">
  <i>{{ quote | async }}</i>
</p>
<button type="button" (click)="getQuote()">Next quote</button>
@if (errorMessage()) {
  <p class="error">{{ errorMessage() }}</p>
}
```

HELPFUL: تمر قيمة خاصية `quote` في الـ component عبر `AsyncPipe`.
ويعني ذلك أن الخاصية (property) تُرجع إما `Promise` أو `Observable`.

في هذا المثال، تخبرك الدالة `TwainQuotes.getQuote()` بأن الخاصية `quote` تُرجع `Observable`.

```ts
getQuote() {
  this.errorMessage.set('');
  this.quote = this.twainQuotes.getQuote().pipe(
    startWith('...'),
    catchError((err: any) => {
      this.errorMessage.set(err.message || err.toString());
      return of('...'); // reset message to placeholder
    }),
  );
}
```

يحصل الـ component `Twain` على الاقتباسات من `TwainQuotes` المحقون.
ويبدأ الـ component الـ `Observable` المُرجَع بقيمة placeholder \(`'...'`\)، قبل أن يتمكن الـ service من إرجاع أول اقتباس له.

يعترض `catchError` أخطاء الـ service، ويجهّز رسالة خطأ، ويُرجع قيمة الـ placeholder على قناة النجاح.

هذه كلها ميزات ستحتاج إلى اختبارها.

### الاختبار بعمل mock لطلبات http باستخدام `HttpTestingController`. {#testing-by-mocking-http-requests-with-the-httptestingcontroller}

عند اختبار component، لا ينبغي أن يهم سوى الـ API العام للـ service.
وبوجه عام، ينبغي ألا تُجري الاختبارات نفسها استدعاءات إلى خوادم (server) بعيدة.
بل ينبغي أن تحاكي مثل هذه الاستدعاءات.

إذا كان الـ service غير المتزامن يعتمد على `HttpClient` لتحميل بيانات بعيدة، فيُنصح بإرجاع استجابات (response) mock على مستوى HTTP باستخدام `HttpTestingController`.

لمزيد من التفاصيل عن عمل mock لـ `HttpBackend`، راجع [الدليل المخصص](guide/http/testing).

### الاختبار بتوفير تنفيذ stub للـ service. {#testing-by-providing-a-stubbed-implementation-of-a-service}

عندما لا يكون عمل mock للطلب (request) غير المتزامن (asynchronous) على مستوى http ممكنًا، يكون البديل الاستفادة من الـ spies.

يعرض الإعداد في `app/twain/twain-quotes.spec.ts` إحدى طرق فعل ذلك:

```ts {header: "twain.spec.ts"}
class TwainQuotesStub implements TwainQuotes {
  private testQuote = 'Test Quote';

  getQuote() {
    return of(this.testQuote);
  }

  // ... Implement everything to conform to the API
}

beforeEach(async () => {
  TestBed.configureTestingModule({
    providers: [{provide: TwainQuotes, useClass: TwainQuotesStub}],
  });

  fixture = TestBed.createComponent(Twain);
  component = fixture.componentInstance;
  await fixture.whenStable();
  quoteEl = fixture.nativeElement.querySelector('.twain');
});
```

لاحظ كيف يحل الـ stub implementation محل التنفيذ الأصلي.

```ts
TestBed.configureTestingModule({
  providers: [{provide: TwainQuotes, useClass: TwainQuotesStub}],
});
```

صُمم الـ stub بحيث يتلقى أي component أو service يحقنه الـ stub implementation.
ويعني ذلك أن أي استدعاء لـ `getQuote` يتلقى observable يحمل اقتباسًا اختباريًا.

وعلى خلاف الدالة `getQuote()` الحقيقية، يتجاوز هذا الـ spy الخادم (server) ويُرجع observable متزامنًا تتوفر قيمته فورًا.

### اختبار غير متزامن باستخدام المؤقتات الوهمية في Vitest {#async-test-with-a-vitest-fake-timers}

لعمل mock للدوال (function) غير المتزامنة (asynchronous) مثل `setTimeout` أو كائنات `Promise`، يمكنك الاستفادة من المؤقتات الوهمية (fake timers) في Vitest للتحكم في وقت إطلاقها.

```ts
it('should display error when TwainQuotes service fails', async () => {
  class TwainQuotesStub implements TwainQuotes {
    getQuote() {
      return defer(() => {
        return new Promise<string>((_, reject) => {
          setTimeout(() => reject('TwainService test failure'));
        });
      });
    }

    // ... Implement everything to conform to the API
  }

  TestBed.configureTestingModule({
    providers: [{provide: TwainQuotes, useClass: TwainQuotesStub}],
  });

  vi.useFakeTimers(); // setting up the fake timers
  const fixture = TestBed.createComponent(TwainComponent);

  // rendering isn't async, we need to flush
  await vi.runAllTimersAsync();

  await expect(fixture.nativeElement.querySelector('.error')!.textContent).toMatch(/test failure/);
  expect(fixture.nativeElement.querySelector('.twain')!.textContent).toBe('...');

  vi.useRealTimers(); // resets to regular async execution
});
```

### مزيد من الاختبارات غير المتزامنة {#more-async-tests}

بما أن الـ stubbed service يُرجع observables غير متزامنة (asynchronous)، فيجب أن تكون معظم اختباراتك غير متزامنة أيضًا.

إليك اختبارًا يوضّح تدفق البيانات الذي تتوقعه في العالم الحقيقي.

```ts
class MockTwainQuotes implements TwainQuotes {
  private subject = new Subject<string>();

  getQuote() {
    return this.subject.asObservable();
  }

  emit(val: string) {
    this.subject.next(val);
  }
}

it('should show quote after getQuote (success)', async () => {
  vi.useFakeTimers();

  TestBed.configureTestingModule({
    providers: [{provide: TwainQuotes, useClass: MockTwainQuotes}],
  });

  const fixture = TestBed.createComponent(TwainComponent);
  const twainQuotes = TestBed.inject(TwainQuotes) as MockTwainQuotes;
  await vi.runAllTimersAsync(); // render before the quote is received

  const quoteEl = fixture.nativeElement.querySelector('.twain');
  expect(quoteEl.textContent).toBe('...');

  twainQuotes.emit('Twain Quote'); // emits the quote
  await vi.runAllTimersAsync(); // render with the quote received

  expect(quoteEl.textContent).toBe('Twain Quote');
  expect(fixture.nativeElement.querySelector('.error')).toBeNull();

  vi.useRealTimers();
});
```

لاحظ أن عنصر (element) الاقتباس يعرض قيمة الـ placeholder \(`'...'`\) في العرض الأول.
فأول اقتباس لم يصل بعد.

ثم يمكنك التأكيد على أن عنصر الاقتباس يعرض النص المتوقع.

### الاختبارات غير المتزامنة باستخدام `zone.js` و`fakeAsync` {#async-tests-with-zonejs-and-fakeasync}

الدالة (function) المساعدة `fakeAsync` هي mock clock أخرى تعتمد على ترقيع الـ APIs غير المتزامنة (asynchronous) باستخدام `zone.js`. وقد كانت تُستخدم عادةً للاختبار في التطبيقات المبنية على `zone.js`. ولم يعد استخدام `fakeAsync` موصى به.

TIP: يُفضَّل استخدام استراتيجيات الاختبار غير المتزامن الأصلية أو المؤقتات الوهمية الأخرى (وتسمى أيضًا الـ mock clocks) مثل تلك التي يوفرها Vitest أو Jasmine.

IMPORTANT: تتطلب `fakeAsync` وجود `zone.js`. لاستخدامها مع مشغّل الاختبارات Vitest، أضف polyfill المسمى `zone.js/plugins/vitest-patch` كما هو موضّح في [دليل الـ migration إلى Vitest](guide/testing/migrating-to-vitest#zonejs-vitest-patch).

## الـ component الذي له inputs وoutputs {#component-with-inputs-and-outputs}

يظهر الـ component الذي له inputs وoutputs عادةً داخل الـ view template للـ host component.
ويستخدم الـ host الـ property binding لضبط الـ input والـ event binding للاستماع إلى الأحداث (event) التي يطلقها الـ output.

الهدف من الاختبار هو التحقق من أن هذه الـ bindings تعمل كما هو متوقع.
ينبغي أن تضبط الاختبارات قيم الـ inputs وأن تستمع إلى أحداث الـ outputs.

الـ component `DashboardHero` مثال صغير جدًا لـ component يؤدي هذا الدور.
فهو يعرض بطلًا واحدًا يوفره الـ component `Dashboard`.
والنقر على ذلك البطل يخبر الـ component `Dashboard` بأن المستخدم قد اختار البطل.

يُضمَّن الـ component `DashboardHero` في الـ template الخاص بالـ component `Dashboard` هكذا:

```angular-html
@for (hero of heroes; track hero) {
  <dashboard-hero class="col-1-4" [hero]="hero" (selected)="gotoDetail($event)" />
}
```

يظهر الـ component `DashboardHero` داخل كتلة `@for`، التي تضبط الـ input `hero` لكل component على قيمة التكرار وتستمع إلى حدث `selected` في الـ component.

إليك التعريف الكامل للـ component:

```angular-ts
@Component({
  selector: 'dashboard-hero',
  imports: [UpperCasePipe],
  template: `
    <button type="button" (click)="click()" class="hero">
      {{ hero().name | uppercase }}
    </button>
  `,
})
export class DashboardHero {
  readonly hero = input.required<Hero>();
  readonly selected = output<Hero>();

  click() {
    this.selected.emit(this.hero());
  }
}
```

مع أن اختبار component بهذه البساطة ليست له قيمة ذاتية كبيرة، فمن المفيد معرفة طريقته.
استخدم إحدى هذه الطرق:

- اختبره كما يستخدمه الـ component `Dashboard`
- اختبره بوصفه standalone component
- اختبره كما يستخدمه بديل عن الـ component `Dashboard`

الهدف المباشر هو اختبار الـ component `DashboardHero`، لا الـ component `Dashboard`، لذا جرّب الخيارين الثاني والثالث.

### اختبار الـ component `DashboardHero` بشكل standalone {#test-the-dashboardhero-component-standalone}

إليك جوهر إعداد ملف المواصفات.

```ts
let fixture: ComponentFixture<DashboardHero>;
let comp: DashboardHero;
let heroDe: DebugElement;
let heroEl: HTMLElement;
let expectedHero: Hero;

beforeEach(async () => {
  fixture = TestBed.createComponent(DashboardHero);
  comp = fixture.componentInstance;

  // find the hero's DebugElement and element
  heroDe = fixture.debugElement.query(By.css('.hero'));
  heroEl = heroDe.nativeElement;

  // mock the hero supplied by the parent component
  expectedHero = {id: 42, name: 'Test Name'};

  // simulate the parent setting the input property with that hero
  fixture.componentRef.setInput('hero', expectedHero);

  // wait for initial data binding
  await fixture.whenStable();
});
```

لاحظ كيف تُسند شيفرة الإعداد بطلًا اختباريًا \(`expectedHero`\) إلى خاصية `hero` في الـ component، محاكيةً الطريقة التي يضبطه بها `Dashboard` باستخدام الـ property binding في حلقة التكرار الخاصة به.

يتحقق الاختبار التالي من أن اسم البطل يصل إلى الـ template باستخدام الـ binding.

```ts
it('should display hero name in uppercase', () => {
  const expectedPipedName = expectedHero.name.toUpperCase();
  expect(heroEl.textContent).toContain(expectedPipedName);
});
```

ولأن الـ template يمرر اسم البطل عبر `UpperCasePipe` في Angular، فيجب أن يطابق الاختبار قيمة العنصر (element) مع الاسم بالأحرف الكبيرة.

### النقر {#clicking}

ينبغي أن يؤدي النقر على البطل إلى إطلاق حدث `selected` يمكن للـ host component \(والمفترض أنه `Dashboard`\) سماعه:

```ts
it('should raise selected event when clicked (triggerEventHandler)', () => {
  let selectedHero: Hero | undefined;
  comp.selected.subscribe((hero: Hero) => (selectedHero = hero));

  heroDe.triggerEventHandler('click');
  expect(selectedHero).toBe(expectedHero);
});
```

خاصية `selected` في الـ component هي `OutputEmitterRef`، وتُخطر دالتها `subscribe` الـ subscribers بشكل متزامن (synchronous).
يعمل الاختبار subscribe فيها _صراحةً_ تمامًا كما يفعل الـ host component _ضمنيًا_.

إذا تصرف الـ component كما هو متوقع، فينبغي أن يؤدي النقر على عنصر (element) البطل إلى جعل خاصية `selected` في الـ component تُصدر الكائن `hero`.

يكتشف الاختبار ذلك الحدث (event) من خلال الـ subscription في `selected`.

### `triggerEventHandler`

`heroDe` في الاختبار السابق هو `DebugElement` يمثل العنصر `<button>` الخاص بالبطل.

وله خصائص (property) ودوال من Angular تجرّد التعامل مع العنصر (element) الأصلي.
يستدعي هذا الاختبار `DebugElement.triggerEventHandler` باسم الحدث (event) "click".
ويستجيب الـ event binding "click" باستدعاء `DashboardHero.click()`.

يمكن للدالة `DebugElement.triggerEventHandler` في Angular أن تطلق _أي حدث مربوط بالبيانات_ من خلال _اسم الحدث_.
والمعامل (parameter) الثاني هو كائن (object) الحدث الممرَّر إلى المعالج (handler).

أطلق الاختبار حدث "click".

```ts
heroDe.triggerEventHandler('click');
```

في هذه الحالة، يفترض الاختبار افتراضًا صحيحًا أن معالج الحدث في وقت التشغيل (runtime)، وهو دالة `click()` في الـ component، لا يهتم بكائن الحدث.

HELPFUL: بعض المعالجات الأخرى أقل تسامحًا.
فمثلًا، يتوقع الـ directive `RouterLink` كائنًا له خاصية `button` تحدد زر الفأرة، إن وُجد، الذي ضُغط أثناء النقر.
ويرمي الـ directive `RouterLink` خطأً إذا كان كائن الحدث مفقودًا.

### النقر على العنصر {#click-the-element}

يستدعي البديل التالي للاختبار دالة `click()` الخاصة بالعنصر (element) الأصلي، وهذا مناسب تمامًا لـ _هذا الـ component_.

```ts
it('should raise selected event when clicked (element.click)', () => {
  let selectedHero: Hero | undefined;
  comp.selected.subscribe((hero: Hero) => (selectedHero = hero));

  heroEl.click();
  expect(selectedHero).toBe(expectedHero);
});
```

### الدالة المساعدة `click()` {#click-helper}

النقر على زر أو رابط أو أي عنصر HTML (element) مهمة اختبار شائعة.

اجعل ذلك متسقًا ومباشرًا بتغليف عملية _إطلاق النقر_ في دالة (function) مساعدة مثل دالة `click()` التالية:

```ts
/** Button events to pass to `DebugElement.triggerEventHandler` for RouterLink event handler */
export const ButtonClickEvents = {
  left: {button: 0},
  right: {button: 2},
};

/** Simulate element click. Defaults to mouse left-button click event. */
export function click(
  el: DebugElement | HTMLElement,
  eventObj: any = ButtonClickEvents.left,
): void {
  if (el instanceof HTMLElement) {
    el.click();
  } else {
    el.triggerEventHandler('click', eventObj);
  }
}
```

المعامل (parameter) الأول هو _العنصر المراد النقر عليه_.
ويمكنك إن شئت تمرير كائن (object) حدث (event) مخصص بوصفه المعامل الثاني.
والقيمة الافتراضية كائن جزئي لـ [حدث فأرة بالزر الأيسر](https://developer.mozilla.org/docs/Web/API/MouseEvent/button) تقبله معالجات (handler) كثيرة، ومنها الـ directive `RouterLink`.

IMPORTANT: الدالة المساعدة `click()` **ليست** من أدوات الاختبار في Angular.
بل هي دالة معرّفة في _شيفرة المثال الخاصة بهذا الدليل_.
وتستخدمها جميع اختبارات المثال.
وإذا أعجبتك، فأضفها إلى مجموعتك الخاصة من الدوال المساعدة.

إليك الاختبار السابق وقد أُعيدت كتابته باستخدام دالة النقر المساعدة.

```ts
it('should raise selected event when clicked (click helper with DebugElement)', () => {
  let selectedHero: Hero | undefined;
  comp.selected.subscribe((hero: Hero) => (selectedHero = hero));

  click(heroDe); // click helper with DebugElement

  expect(selectedHero).toBe(expectedHero);
});
```

## الـ component داخل الـ test host {#component-inside-a-test-host}

أدّت الاختبارات السابقة دور الـ host component `Dashboard` بنفسها.
لكن هل يعمل الـ component `DashboardHero` بشكل صحيح عند ربطه بالبيانات على النحو المناسب مع host component؟

```angular-ts
@Component({
  imports: [DashboardHero],
  template: ` <dashboard-hero [hero]="hero" (selected)="onSelected($event)" />`,
})
class TestHost {
  hero: Hero = {id: 42, name: 'Test Name'};
  selectedHero: Hero | undefined;

  onSelected(hero: Hero) {
    this.selectedHero = hero;
  }
}
```

يضبط الـ test host الـ input `hero` في الـ component على البطل الاختباري الخاص به.
ويربط حدث `selected` في الـ component بمعالجه `onSelected`، الذي يسجّل البطل الذي أصدره الحدث (event) في خاصيته `selectedHero`.

وفيما بعد، ستتمكن الاختبارات من فحص `selectedHero` للتحقق من أن حدث `DashboardHero.selected` أصدر البطل المتوقع.

يشبه إعداد اختبارات `test-host` إعداد اختبارات الـ standalone:

```ts
beforeEach(async () => {
  // create TestHost instead of DashboardHero
  fixture = TestBed.createComponent(TestHost);
  testHost = fixture.componentInstance;
  heroEl = fixture.nativeElement.querySelector('.hero');

  await fixture.whenStable();
});
```

يُظهر إعداد الـ testing module هذا اختلافين مهمين:

- أنه _ينشئ_ الـ component `TestHost` بدلًا من `DashboardHero`
- أن الـ component `TestHost` يضبط `DashboardHero.hero` عن طريق binding

تُرجع `createComponent` كائن `fixture` يحمل نسخة من `TestHost` بدلًا من نسخة من `DashboardHero`.

ولإنشاء `TestHost` side effect هو إنشاء `DashboardHero`، لأن الأخير يظهر داخل الـ template الخاص بالأول.
ولا يزال الاستعلام عن عنصر (element) البطل \(`heroEl`\) يعثر عليه في الـ DOM الاختباري، وإن كان على عمق أكبر في شجرة (tree) العناصر من السابق.

والاختبارات نفسها تكاد تكون مطابقة للنسخة الـ standalone:

```ts
it('should display hero name', () => {
  const expectedPipedName = testHost.hero.name.toUpperCase();
  expect(heroEl.textContent).toContain(expectedPipedName);
});

it('should raise selected event when clicked', () => {
  click(heroEl);
  // selected hero should be the same data bound hero
  expect(testHost.selectedHero).toBe(testHost.hero);
});
```

لا يختلف سوى اختبار حدث الاختيار.
فهو يؤكد أن البطل المختار في `DashboardHero` يصل بالفعل صعودًا عبر الـ event binding إلى الـ host component.

## الـ routing component {#routing-component}

_الـ routing component_ هو component يطلب من `Router` الانتقال إلى component آخر.
والـ component `Dashboard` هو _routing component_ لأن المستخدم يستطيع الانتقال إلى الـ component `HeroDetail` بالنقر على أحد _أزرار الأبطال_ في لوحة المعلومات.

يوفر Angular أدوات اختبار مساعدة لتقليل الـ boilerplate واختبار الشيفرة التي تعتمد على `HttpClient` بفعالية أكبر. ويمكن أيضًا استخدام الدالة `provideRouter` مباشرة في الـ test module.

```ts
beforeEach(async () => {
  TestBed.configureTestingModule({
    providers: [
      provideRouter([{path: '**', component: Dashboard}]),
      provideHttpClientTesting(),
      HeroService,
    ],
  });
  harness = await RouterTestingHarness.create();
  comp = await harness.navigateByUrl('/', Dashboard);
  TestBed.inject(HttpTestingController).expectOne('api/heroes').flush(getTestHeroes());
});
```

ينقر الاختبار التالي على البطل المعروض ويؤكد أننا ننتقل إلى عنوان URL المتوقع.

```ts
it('should tell navigate when hero clicked', async () => {
  // get first <dashboard-hero> DebugElement
  const heroDe = harness.routeDebugElement!.query(By.css('dashboard-hero'));
  heroDe.triggerEventHandler('selected', comp.heroes[0]);

  // expecting to navigate to id of the component's first hero
  const id = comp.heroes[0].id;
  expect(TestBed.inject(Router).url, 'should nav to HeroDetail for first hero').toEqual(
    `/heroes/${id}`,
  );
});
```

## الـ routed components {#routed-components}

_الـ routed component_ هو وجهة انتقال يقوم به `Router`.
وقد يكون اختباره أصعب، خصوصًا عندما يتضمن الـ route إلى الـ component _معاملات_ (parameter).
و`HeroDetail` _routed component_ وهو وجهة route من هذا النوع.

عندما ينقر المستخدم على بطل في _Dashboard_، يطلب `Dashboard` من `Router` الانتقال إلى `heroes/:id`.
و`:id` هو route parameter قيمته هي `id` البطل المراد تعديله.

يطابق `Router` عنوان URL ذاك مع route يؤدي إلى `HeroDetail`.
وينشئ كائن `ActivatedRoute` يحمل معلومات الـ routing ويحقنه في نسخة جديدة من `HeroDetail`.

إليك الـ services المحقونة في `HeroDetail`:

```ts
private heroDetailService = inject(HeroDetailService);
private route = inject(ActivatedRoute);
private router = inject(Router);
```

يحتاج الـ component `HeroDetail` إلى المعامل `id` ليتمكن من جلب البطل المقابل باستخدام `HeroDetailService`.
وعلى الـ component أن يحصل على `id` من الخاصية `ActivatedRoute.paramMap` وهي `Observable`.

لا يمكنه ببساطة الإشارة إلى الخاصية `id` في `ActivatedRoute.paramMap`.
بل على الـ component أن _يعمل subscribe_ في الـ observable `ActivatedRoute.paramMap` وأن يكون مستعدًا لتغيّر `id` خلال دورة حياته.

```ts
constructor() {
  // get hero when `id` param changes
  this.route.paramMap.subscribe((pmap) => this.getHero(pmap.get('id')));
}
```

يمكن للاختبارات استكشاف كيفية استجابة `HeroDetail` لقيم مختلفة للمعامل `id` عن طريق الانتقال إلى routes مختلفة.

## اختبارات الـ components المتداخلة {#nested-component-tests}

كثيرًا ما تحتوي templates الـ components على components متداخلة (nested)، وقد تحتوي الـ templates الخاصة بها على مزيد من الـ components.

يمكن أن تكون شجرة (tree) الـ components عميقة جدًا، وأحيانًا لا يكون للـ components المتداخلة دور في اختبار الـ component الموجود في أعلى الشجرة.

فالـ component `App` مثلًا يعرض شريط تنقل يحتوي على روابط والـ directives `RouterLink` الخاصة بها.

```angular-html
<app-banner />
<app-welcome />

<nav>
  <a routerLink="/dashboard">Dashboard</a>
  <a routerLink="/heroes">Heroes</a>
  <a routerLink="/about">About</a>
</nav>

<router-outlet />
```

للتحقق (validation) من الروابط دون التنقل، لا تحتاج إلى أن ينتقل `Router`، ولا تحتاج إلى `<router-outlet>` لتحديد المكان الذي يُدرج فيه `Router` _الـ routed components_.

كما أن الـ components `Banner` و`Welcome` \(المشار إليها بـ `<app-banner>` و`<app-welcome>`\) لا صلة لها بهذا الاختبار.

ومع ذلك، فإن أي اختبار ينشئ الـ component `App` في الـ DOM ينشئ أيضًا نسخًا من هذه الـ components الثلاث، وإذا سمحت بحدوث ذلك، فسيتعين عليك إعداد `TestBed` لإنشائها.

وإذا أهملت التصريح عنها، فلن يتعرف مصرِّف (compiler) Angular على وسوم `<app-banner>` و`<app-welcome>` و`<router-outlet>` في الـ template الخاص بـ `App` وسيرمي خطأً.

وإذا صرّحت عن الـ components الحقيقية، فسيتعين عليك أيضًا التصريح عن الـ components المتداخلة _الخاصة بها_ وتوفير _جميع_ الـ services المحقونة في _أي_ component في الشجرة.

يصف هذا القسم أسلوبين لتقليل الإعداد إلى أدنى حد.
استخدمهما، منفردين أو معًا، لتبقى مركّزًا على اختبار الـ component الأساسي.

### استبدال الـ components غير المطلوبة بـ stubs {#stubbing-unneeded-components}

في الأسلوب الأول، تنشئ وتصرّح عن نسخ stub من الـ components والـ directive التي يكون دورها في الاختبارات ضئيلًا أو معدومًا.

```ts
@Component({selector: 'app-banner', template: ''})
class BannerStub {}

@Component({selector: 'router-outlet', template: ''})
class RouterOutletStub {}

@Component({selector: 'app-welcome', template: ''})
class WelcomeStub {}
```

تطابق الـ selectors في الـ stubs الـ selectors في الـ components الحقيقية المقابلة.
لكن الـ templates والأصناف (class) فيها فارغة.

ثم صرّح عنها بتجاوز `imports` الخاصة بالـ component باستخدام `TestBed.overrideComponent`.

```ts
let comp: App;
let fixture: ComponentFixture<App>;

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), UserAuthentication],
  }).overrideComponent(App, {
    set: {
      imports: [RouterLink, BannerStub, RouterOutletStub, WelcomeStub],
    },
  });

  fixture = TestBed.createComponent(App);
  comp = fixture.componentInstance;
});
```

HELPFUL: يستبدل المفتاح `set` في هذا المثال جميع عمليات الاستيراد الموجودة في الـ component، لذا تأكد من استيراد جميع الـ dependencies، لا الـ stubs فقط. أو يمكنك استخدام المفتاحين `remove`/`add` لإزالة عمليات الاستيراد وإضافتها بشكل انتقائي.

### `NO_ERRORS_SCHEMA`

في النهج الثاني، أضف `NO_ERRORS_SCHEMA` إلى تجاوزات الـ metadata للـ component.

```ts
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), UserAuthentication],
  }).overrideComponent(App, {
    set: {
      imports: [], // resets all imports
      schemas: [NO_ERRORS_SCHEMA],
    },
  });
});
```

يخبر `NO_ERRORS_SCHEMA` مصرِّف (compiler) Angular بتجاهل العناصر (element) والسمات (attribute) غير المعروفة.

يتعرف المصرِّف على العنصر `<app-root>` والسمة `routerLink` لأنك صرّحت عن الـ component `App` المقابل وعن `RouterLink` في إعداد `TestBed`.

لكن المصرِّف لن يرمي خطأً عندما يصادف `<app-banner>` أو `<app-welcome>` أو `<router-outlet>`.
بل يعرضها ببساطة كوسوم فارغة ويتجاهلها المتصفح.

ولم تعد بحاجة إلى الـ stub components.

### استخدام الأسلوبين معًا {#use-both-techniques-together}

هذه أساليب لـ _الاختبار السطحي للـ components_ (Shallow Component Testing)، وسُمّيت كذلك لأنها تقلّص المساحة المرئية للـ component إلى العناصر (element) في الـ template الخاص به التي تهم الاختبارات فقط.

نهج `NO_ERRORS_SCHEMA` هو الأسهل بين الاثنين، لكن لا تفرط في استخدامه.

فـ `NO_ERRORS_SCHEMA` يمنع المصرِّف (compiler) أيضًا من إخبارك بالـ components والسمات (attribute) المفقودة التي حذفتها سهوًا أو أخطأت في كتابتها.
وقد تهدر ساعات في مطاردة أخطاء وهمية كان المصرِّف سيكتشفها في لحظة.

ولنهج _الـ stub component_ ميزة أخرى.
فمع أن الـ stubs في _هذا_ المثال كانت فارغة، يمكنك إعطاؤها templates وأصنافًا (class) مختصرة إذا احتاجت اختباراتك إلى التفاعل معها بطريقة ما.

في الممارسة العملية، ستجمع بين الأسلوبين في الإعداد نفسه، كما يظهر في هذا المثال.

```ts
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), UserAuthentication],
  }).overrideComponent(App, {
    remove: {imports: [RouterOutlet, Welcome]},
    set: {schemas: [NO_ERRORS_SCHEMA]},
  });
});
```

ينشئ مصرِّف Angular الـ `BannerStub` للعنصر `<app-banner>` ويطبّق `RouterLink` على الروابط التي تحمل السمة `routerLink`، لكنه يتجاهل الوسمين `<app-welcome>` و`<router-outlet>`.

### `By.directive` والـ directives المحقونة {#bydirective-and-injected-directives}

يؤدي قليل من الإعداد الإضافي إلى إطلاق الـ data binding الأولي والحصول على مراجع إلى روابط التنقل:

```ts
beforeEach(async () => {
  await fixture.whenStable();

  // find DebugElements with an attached RouterLinkStubDirective
  linkDes = fixture.debugElement.queryAll(By.directive(RouterLink));

  // get attached link directive instances
  // using each DebugElement's injector
  routerLinks = linkDes.map((de) => de.injector.get(RouterLink));
});
```

ثلاث نقاط جديرة باهتمام خاص:

- حدّد موقع عناصر (element) الروابط التي أُرفق بها directive باستخدام `By.directive`
- يُرجع الاستعلام أغلفة `DebugElement` حول العناصر المطابقة
- يتيح كل `DebugElement` dependency injector يحمل النسخة المحددة من الـ directive المرفق بذلك العنصر

روابط الـ component `App` المراد التحقق (validation) منها هي كما يلي:

```angular-html
<nav>
  <a routerLink="/dashboard">Dashboard</a>
  <a routerLink="/heroes">Heroes</a>
  <a routerLink="/about">About</a>
</nav>
```

إليك بعض الاختبارات التي تؤكد أن هذه الروابط موصولة بالـ directives `routerLink` كما هو متوقع:

```ts
it('can get RouterLinks from template', () => {
  expect(routerLinks.length, 'should have 3 routerLinks').toBe(3);
  expect(routerLinks[0].href).toBe('/dashboard');
  expect(routerLinks[1].href).toBe('/heroes');
  expect(routerLinks[2].href).toBe('/about');
});

it('can click Heroes link in template', async () => {
  const heroesLinkDe = linkDes[1]; // heroes link DebugElement

  TestBed.inject(Router).resetConfig([{path: '**', children: []}]);
  heroesLinkDe.triggerEventHandler('click', {button: 0});

  await fixture.whenStable();

  expect(TestBed.inject(Router).url).toBe('/heroes');
});
```

## استخدام كائن `page` {#use-a-page-object}

الـ component `HeroDetail` هو view بسيط يحتوي على عنوان وحقلين للبطل وزرين.

لكن هناك قدر كبير من تعقيد الـ template حتى في هذا النموذج البسيط.

```angular-html
@if (hero) {
  <div>
    <h2>
      <span>{{ hero.name | titlecase }}</span> Details
    </h2>
    <div><span>id: </span>{{ hero.id }}</div>
    <div>
      <label for="name">name: </label>
      <input id="name" [(ngModel)]="hero.name" placeholder="name" />
    </div>
    <button type="button" (click)="save()">Save</button>
    <button type="button" (click)="cancel()">Cancel</button>
  </div>
}
```

تحتاج الاختبارات التي تختبر الـ component إلى …

- الانتظار حتى يصل بطل قبل أن تظهر العناصر (element) في الـ DOM
- مرجع إلى نص العنوان
- مرجع إلى مربع إدخال الاسم لفحصه وضبطه
- مرجعان إلى الزرين حتى تتمكن من النقر عليهما

حتى نموذج صغير كهذا يمكن أن ينتج فوضى من الإعداد الشرطي الملتوي واختيار العناصر بمحدِّدات CSS.

روّض هذا التعقيد باستخدام صنف `Page` يتولى الوصول إلى خصائص (property) الـ component ويغلّف المنطق الذي يضبطها.

إليك صنف `Page` من هذا النوع لملف `hero-detail.component.spec.ts`

```ts
class Page {
  // getter properties wait to query the DOM until called.
  get buttons() {
    return this.queryAll<HTMLButtonElement>('button');
  }
  get saveBtn() {
    return this.buttons[0];
  }
  get cancelBtn() {
    return this.buttons[1];
  }
  get nameDisplay() {
    return this.query<HTMLElement>('span');
  }
  get nameInput() {
    return this.query<HTMLInputElement>('input');
  }

  //// query helpers ////
  private query<T>(selector: string): T {
    return harness.routeNativeElement!.querySelector(selector)! as T;
  }

  private queryAll<T>(selector: string): T[] {
    return harness.routeNativeElement!.querySelectorAll(selector) as any as T[];
  }
}
```

أصبحت الـ hooks المهمة للتعامل مع الـ component وفحصه مرتبة بعناية ويمكن الوصول إليها من نسخة من `Page`.

تنشئ الدالة `createComponent` كائن `page` وتملأ الفراغات بمجرد وصول `hero`.

```ts
async function createComponent(id: number) {
  harness = await RouterTestingHarness.create();
  component = await harness.navigateByUrl(`/heroes/${id}`, HeroDetail);
  page = new Page();

  const request = TestBed.inject(HttpTestingController).expectOne(`api/heroes/?id=${id}`);
  const hero = getTestHeroes().find((h) => h.id === Number(id));
  request.flush(hero ? [hero] : []);
  await harness.fixture.whenStable();
}
```

إليك بعض اختبارات الـ component `HeroDetail` الإضافية لتعزيز الفكرة.

```ts
it("should display that hero's name", () => {
  expect(page.nameDisplay.textContent).toBe(expectedHero.name);
});

it('should navigate when click cancel', () => {
  click(page.cancelBtn);
  expect(TestBed.inject(Router).url).toEqual(`/heroes/${expectedHero.id}`);
});

it('should save when click save but not navigate immediately', () => {
  click(page.saveBtn);
  expect(TestBed.inject(HttpTestingController).expectOne({method: 'PUT', url: 'api/heroes'}));
  expect(TestBed.inject(Router).url).toEqual('/heroes/41');
});

it('should navigate when click save and save resolves', async () => {
  click(page.saveBtn);
  await harness.fixture.whenStable();
  expect(TestBed.inject(Router).url).toEqual('/heroes/41');
});

it('should convert hero name to Title Case', async () => {
  // get the name's input and display elements from the DOM
  const hostElement: HTMLElement = harness.routeNativeElement!;
  const nameInput: HTMLInputElement = hostElement.querySelector('input')!;
  const nameDisplay: HTMLElement = hostElement.querySelector('span')!;

  // simulate user entering a new name into the input box
  nameInput.value = 'quick BROWN  fOx';

  // Dispatch a DOM event so that Angular learns of input value change.
  nameInput.dispatchEvent(new Event('input'));

  // Wait for Angular to update the display binding through the title pipe
  await harness.fixture.whenStable();

  expect(nameDisplay.textContent).toBe('Quick Brown  Fox');
});
```

## تجاوز providers الـ component {#override-component-providers}

يوفر `HeroDetail` الـ service `HeroDetailService` الخاص به.

```ts
@Component({
  /* ... */
  providers: [HeroDetailService],
})
export class HeroDetail {
  private heroDetailService = inject(HeroDetailService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
}
```

لا يمكن استبدال `HeroDetailService` الخاص بالـ component بـ stub في `providers` ضمن `TestBed.configureTestingModule`.
فهذه providers للـ _testing module_، لا للـ component.
وهي تجهّز الـ dependency injector على _مستوى الـ fixture_.

ينشئ Angular الـ component بـ injector _خاص_ به، وهو _ابن_ (child) للـ fixture injector.
ويسجّل providers الـ component \(وهو `HeroDetailService` في هذه الحالة\) لدى الـ injector الابن.

لا يستطيع الاختبار الوصول إلى الـ services في الـ injector الابن من الـ fixture injector.
ولا تستطيع `TestBed.configureTestingModule` إعدادها أيضًا.

وكان Angular ينشئ طوال الوقت نسخًا جديدة من `HeroDetailService` الحقيقي!

HELPFUL: يمكن أن تفشل هذه الاختبارات أو تنتهي مهلتها لو أجرى `HeroDetailService` استدعاءات XHR خاصة به إلى خادم (server) بعيد.
فقد لا يوجد خادم بعيد لاستدعائه.

لحسن الحظ، يفوّض `HeroDetailService` مسؤولية الوصول إلى البيانات البعيدة إلى `HeroService` محقون.

```ts
@Service()
export class HeroDetailService {
  private heroService = inject(HeroService);
}
```

يستبدل إعداد الاختبار السابق `HeroService` الحقيقي بـ `TestHeroService` الذي يعترض طلبات (request) الخادم ويزيّف استجاباتها.

ماذا لو لم تكن محظوظًا إلى هذا الحد.
ماذا لو كان تزييف `HeroService` صعبًا؟
ماذا لو أجرى `HeroDetailService` طلباته الخاصة إلى الخادم؟

يمكن للدالة `TestBed.overrideComponent` استبدال `providers` الخاصة بالـ component بـ _بدائل اختبارية_ (test doubles) سهلة الإدارة كما يظهر في صيغة الإعداد التالية:

```ts
beforeEach(async () => {
  await TestBed.configureTestingModule({
    providers: [
      provideRouter([
        {path: 'heroes', component: HeroList},
        {path: 'heroes/:id', component: HeroDetail},
      ]),
      // HeroDetailService at this level is IRRELEVANT!
      {provide: HeroDetailService, useValue: {}},
    ],
  }).overrideComponent(HeroDetail, {
    set: {providers: [{provide: HeroDetailService, useClass: HeroDetailServiceSpy}]},
  });
});
```

لاحظ أن `TestBed.configureTestingModule` لم تعد توفر `HeroService` مزيفًا لأنه [غير مطلوب](#provide-a-spy-stub-herodetailservicespy).

### الدالة `overrideComponent` {#the-overridecomponent-method}

ركّز على الدالة `overrideComponent`.

```ts
.overrideComponent(HeroDetail, {
  set: {providers: [{provide: HeroDetailService, useClass: HeroDetailServiceSpy}]},
});
```

تأخذ وسيطين (argument): نوع (type) الـ component المراد تجاوزه \(`HeroDetail`\) وكائن (object) metadata للتجاوز.
و[كائن الـ metadata للتجاوز](/guide/testing/utility-apis#testbed-class-summary) هو generic معرّف كما يلي:

```ts
type MetadataOverride<T> = {
  add?: Partial<T>;
  remove?: Partial<T>;
  set?: Partial<T>;
};
```

يمكن لكائن تجاوز الـ metadata إما إضافة عناصر (element) في خصائص (property) الـ metadata وإزالتها، أو إعادة ضبط تلك الخصائص بالكامل.
ويعيد هذا المثال ضبط الـ metadata `providers` للـ component.

معامل (parameter) النوع `T` هو نوع الـ metadata الذي تمرّره إلى الـ decorator `@Component`:

```ts
selector?: string;
template?: string;
templateUrl?: string;
providers?: any[];
…
```

### توفير _spy stub_ (`HeroDetailServiceSpy`) {#provide-a-spy-stub-herodetailservicespy}

يستبدل هذا المثال بالكامل مصفوفة `providers` الخاصة بالـ component بمصفوفة (array) جديدة تحتوي على `HeroDetailServiceSpy`.

و`HeroDetailServiceSpy` نسخة stub من `HeroDetailService` الحقيقي تزيّف جميع الميزات الضرورية لتلك الـ service.
وهي لا تحقن `HeroService` الأدنى مستوى ولا تفوّض إليه، لذا لا حاجة إلى توفير بديل اختباري (test double) له.

ستتأكد اختبارات الـ component `HeroDetail` المرتبطة من أن دوال `HeroDetailService` قد استُدعيت، وذلك بعمل spy على دوال الـ service.
ولذلك ينفّذ الـ stub دواله بوصفها spies:

```ts
import {vi} from 'vitest';

class HeroDetailServiceSpy {
  testHero: Hero = {...testHero};

  /* emit cloned test hero */
  getHero = vi.fn(() => asyncData({...this.testHero}));

  /* emit clone of test hero, with changes merged in */
  saveHero = vi.fn((hero: Hero) => asyncData(Object.assign(this.testHero, hero)));
}
```

### اختبارات التجاوز {#the-override-tests}

الآن يمكن للاختبارات التحكم في بطل الـ component مباشرة بالتلاعب بـ `testHero` الخاص بالـ spy stub، والتأكد من استدعاء دوال الـ service.

```ts
let hdsSpy: HeroDetailServiceSpy;

beforeEach(async () => {
  harness = await RouterTestingHarness.create();
  component = await harness.navigateByUrl(`/heroes/${testHero.id}`, HeroDetail);
  page = new Page();
  // get the component's injected HeroDetailServiceSpy
  hdsSpy = harness.routeDebugElement!.injector.get(HeroDetailService) as any;

  harness.detectChanges();
});

it('should have called `getHero`', () => {
  expect(hdsSpy.getHero, 'getHero called once').toHaveBeenCalledTimes(1);
});

it("should display stub hero's name", () => {
  expect(page.nameDisplay.textContent).toBe(hdsSpy.testHero.name);
});

it('should save stub hero change', async () => {
  const origName = hdsSpy.testHero.name;
  const newName = 'New Name';

  page.nameInput.value = newName;

  page.nameInput.dispatchEvent(new Event('input')); // tell Angular

  expect(component.hero.name, 'component hero has new name').toBe(newName);
  expect(hdsSpy.testHero.name, 'service hero unchanged before save').toBe(origName);

  click(page.saveBtn);
  expect(hdsSpy.saveHero, 'saveHero called once').toHaveBeenCalledTimes(1);

  await harness.fixture.whenStable();
  expect(hdsSpy.testHero.name, 'service hero has new name after save').toBe(newName);
  expect(TestBed.inject(Router).url).toEqual('/heroes');
});
```

### مزيد من التجاوزات {#more-overrides}

يمكن استدعاء الدالة `TestBed.overrideComponent` عدة مرات للـ component نفسه أو لـ components مختلفة.
ويوفر `TestBed` دوال مشابهة هي `overrideDirective` و`overrideModule` و`overridePipe` للتعمق في أجزاء هذه الأصناف (class) الأخرى واستبدالها.

استكشف الخيارات والتركيبات بنفسك.
