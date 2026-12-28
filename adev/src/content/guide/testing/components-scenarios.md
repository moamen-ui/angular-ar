# سيناريوهات اختبار المكوّنات

يستعرض هذا الدليل حالات الاستخدام الشائعة في اختبار المكوّنات (components).

## ربط المكوّن {#component-binding}

في تطبيق المثال، يعرض المكوّن `Banner` نص عنوان ثابتًا في قالب HTML.

بعد بضعة تغييرات، يعرض المكوّن `Banner` عنوانًا ديناميكيًا عن طريق الربط بخاصية `title` في المكوّن كما يلي.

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

رغم بساطة هذا المثال، تقرر إضافة اختبار (test) للتأكد من أن المكوّن يعرض بالفعل المحتوى الصحيح في المكان الذي تتوقعه.

### الاستعلام عن العنصر `<h1>` {#query-for-the-h1}

ستكتب سلسلة من الاختبارات التي تفحص قيمة العنصر `<h1>` الذي يحيط بربط الاستيفاء النصي (interpolation) للخاصية _title_.

تحدّث `beforeEach` ليعثر على ذلك العنصر باستخدام `querySelector` القياسية في HTML ويسنده إلى المتغير `h1`.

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

يحدث الربط (binding) عندما ينفّذ Angular **كشف التغييرات** (change detection).

في بيئة الإنتاج، يعمل كشف التغييرات تلقائيًا عندما ينشئ Angular مكوّنًا أو عندما يضغط المستخدم على مفتاح مثلًا.

لا تطلق `TestBed.createComponent` كشف التغييرات بشكل متزامن، وهي حقيقة يؤكدها الاختبار المعدّل:

```ts
it('no title in the DOM after createComponent()', () => {
  expect(h1.textContent).toEqual('');
});
```

### `whenStable()`

يمكنك أن تطلب من `TestBed` انتظار تشغيل كشف التغييرات باستخدام `await fixture.whenStable()`.
عندها فقط يحتوي `<h1>` على العنوان المتوقع.

```ts
it('should display original title', async () => {
  await fixture.whenStable();
  expect(h1.textContent).toContain(component.title());
});
```

تأخير كشف التغييرات مقصود ومفيد.
فهو يمنح المختبِر فرصة لفحص حالة المكوّن وتغييرها _قبل أن يبدأ Angular ربط البيانات ويستدعي [خطّافات دورة الحياة](guide/components/lifecycle)_.

إليك اختبارًا آخر يغيّر خاصية `title` في المكوّن _قبل_ استدعاء `fixture.whenStable()`.

```ts
it('should display a different test title', async () => {
  component.title.set('Test Title');
  await fixture.whenStable();
  expect(h1.textContent).toContain('Test Title');
});
```

### ربط الإشارات بالمُدخلات {#binding-signals-to-inputs}

لكي تنعكس التغييرات على المُدخلات (inputs) وتستمع إلى المُخرجات (outputs)، يمكنك ربط الإشارات (signals) بالمُدخلات والدوال بالمُخرجات ديناميكيًا.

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

لمحاكاة إدخال المستخدم، اعثر على عنصر الإدخال واضبط خاصيته `value`.

لكن توجد خطوة وسيطة أساسية.

لا يعرف Angular أنك ضبطت الخاصية `value` لعنصر الإدخال.
فلن يقرأ تلك الخاصية حتى تطلق حدث `input` للعنصر باستدعاء `dispatchEvent()`.

يوضّح المثال التالي، لمكوّن يستخدم `TitleCasePipe`، التسلسل الصحيح.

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

## مكوّن له تبعية {#component-with-a-dependency}

كثيرًا ما تكون للمكوّنات تبعيات (dependencies) من الخدمات (services).

يعرض المكوّن `Welcome` رسالة ترحيب للمستخدم المسجّل دخوله.
وهو يعرف هوية المستخدم من خلال خاصية في `UserAuthentication` المحقون:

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

يحتوي المكوّن `Welcome` على منطق اتخاذ قرار يتفاعل مع الخدمة، وهو منطق يجعل هذا المكوّن جديرًا بالاختبار.

### توفير بدائل اختبارية للخدمات {#provide-service-test-doubles}

لا يلزم تزويد _المكوّن قيد الاختبار_ بخدمات حقيقية.

قد يكون حقن `UserAuthentication` الحقيقي صعبًا.
فقد تطلب الخدمة الحقيقية من المستخدم بيانات تسجيل الدخول وتحاول الوصول إلى خادم مصادقة.
ويمكن أن يصعب اعتراض هذه السلوكيات. انتبه إلى أن استخدام البدائل الاختبارية (test doubles) يجعل سلوك الاختبار مختلفًا عن بيئة الإنتاج، لذا استخدمها باعتدال.

### الحصول على الخدمات المحقونة {#get-injected-services}

تحتاج الاختبارات إلى الوصول إلى `UserAuthentication` المحقون في المكوّن `Welcome`.

يمتلك Angular نظام حقن هرميًا.
فقد توجد حاقنات (injectors) على عدة مستويات، من الحاقن الجذري الذي ينشئه `TestBed` نزولًا عبر شجرة المكوّنات.

الطريقة الأكثر أمانًا للحصول على الخدمة المحقونة، وهي الطريقة التي **_تنجح دائمًا_**،
هي **الحصول عليها من حاقن _المكوّن قيد الاختبار_**.
وحاقن المكوّن هو خاصية في `DebugElement` التابع لتجهيزة الاختبار (fixture).

```ts
// UserAuthentication actually injected into the component
userAuth = fixture.debugElement.injector.get(UserAuthentication);
```

HELPFUL: هذا ليس ضروريًا _في العادة_. فكثيرًا ما تُوفَّر الخدمات في الجذر أو في تجاوزات TestBed، ويمكن استرجاعها بسهولة أكبر باستخدام `TestBed.inject()` (انظر أدناه).

### `TestBed.inject()`

هذه الطريقة أسهل تذكرًا وأقل إسهابًا من استرجاع الخدمة باستخدام `DebugElement` التابع لتجهيزة الاختبار.

في مجموعة الاختبارات هذه، المزوّد (provider) _الوحيد_ لـ `UserAuthentication` هو وحدة الاختبار الجذرية، لذا من الآمن استدعاء `TestBed.inject()` كما يلي:

```ts
userAuth = TestBed.inject(UserAuthentication);
```

HELPFUL: للاطلاع على حالة استخدام لا تعمل فيها `TestBed.inject()`، راجع قسم [_تجاوز مزوّدي المكوّن_](#override-component-providers) الذي يشرح متى يجب عليك الحصول على الخدمة من حاقن المكوّن بدلًا من ذلك، ولماذا.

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

HELPFUL: الوسيط الثاني للدالة `expect` \(مثل `'expected name'`\) هو تسمية اختيارية تظهر عند الفشل.
إذا لم يتحقق التوقع، يُلحق Vitest هذه التسمية برسالة فشل التوقع.
وفي مواصفة اختبار (spec) تحتوي على عدة توقعات، يمكن أن تساعد على توضيح الخطأ الذي حدث وأي توقع قد فشل.

تؤكد الاختبارات المتبقية منطق المكوّن عندما تُرجع الخدمة قيمًا مختلفة.
يتحقق الاختبار الثاني من أثر تغيير اسم المستخدم.
ويتحقق الاختبار الثالث من أن المكوّن يعرض الرسالة المناسبة عند عدم وجود مستخدم مسجّل الدخول.

## مكوّن له خدمة غير متزامنة {#component-with-async-service}

في هذا المثال، يستضيف قالب المكوّن `About` المكوّن `Twain`.
ويعرض المكوّن `Twain` اقتباسات Mark Twain.

```angular-html
<p class="twain">
  <i>{{ quote | async }}</i>
</p>
<button type="button" (click)="getQuote()">Next quote</button>
@if (errorMessage()) {
  <p class="error">{{ errorMessage() }}</p>
}
```

HELPFUL: تمر قيمة خاصية `quote` في المكوّن عبر `AsyncPipe`.
ويعني ذلك أن الخاصية تُرجع إما `Promise` أو `Observable`.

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

يحصل المكوّن `Twain` على الاقتباسات من `TwainQuotes` المحقون.
ويبدأ المكوّن الـ `Observable` المُرجَع بقيمة نائبة \(`'...'`\)، قبل أن تتمكن الخدمة من إرجاع أول اقتباس لها.

يعترض `catchError` أخطاء الخدمة، ويجهّز رسالة خطأ، ويُرجع القيمة النائبة على قناة النجاح.

هذه كلها ميزات ستحتاج إلى اختبارها.

### الاختبار بمحاكاة طلبات http باستخدام `HttpTestingController`. {#testing-by-mocking-http-requests-with-the-httptestingcontroller}

عند اختبار مكوّن، لا ينبغي أن يهم سوى الواجهة البرمجية العامة للخدمة.
وبوجه عام، ينبغي ألا تُجري الاختبارات نفسها استدعاءات إلى خوادم بعيدة.
بل ينبغي أن تحاكي مثل هذه الاستدعاءات.

إذا كانت خدمتك غير المتزامنة تعتمد على `HttpClient` لتحميل بيانات بعيدة، فيُنصح بإرجاع استجابات محاكاة (mock) على مستوى HTTP باستخدام `HttpTestingController`.

لمزيد من التفاصيل عن محاكاة `HttpBackend`، راجع [الدليل المخصص](guide/http/testing).

### الاختبار بتوفير تنفيذ بديل صوري للخدمة. {#testing-by-providing-a-stubbed-implementation-of-a-service}

عندما لا تكون محاكاة الطلب غير المتزامن على مستوى http ممكنة، يكون البديل الاستفادة من الجواسيس (spies).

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

لاحظ كيف يحل التنفيذ البديل الصوري (stub) محل التنفيذ الأصلي.

```ts
TestBed.configureTestingModule({
  providers: [{provide: TwainQuotes, useClass: TwainQuotesStub}],
});
```

صُمم البديل الصوري بحيث يتلقى أي مكوّن أو خدمة تحقنه التنفيذ البديل.
ويعني ذلك أن أي استدعاء لـ `getQuote` يتلقى كائنًا قابلًا للمراقبة (observable) يحمل اقتباسًا اختباريًا.

وعلى خلاف الدالة `getQuote()` الحقيقية، يتجاوز هذا الجاسوس الخادم ويُرجع كائنًا قابلًا للمراقبة متزامنًا تتوفر قيمته فورًا.

### اختبار غير متزامن باستخدام المؤقتات الوهمية في Vitest {#async-test-with-a-vitest-fake-timers}

لمحاكاة الدوال غير المتزامنة مثل `setTimeout` أو كائنات `Promise`، يمكنك الاستفادة من المؤقتات الوهمية (fake timers) في Vitest للتحكم في وقت إطلاقها.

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

بما أن الخدمة البديلة الصورية تُرجع كائنات قابلة للمراقبة غير متزامنة، فيجب أن تكون معظم اختباراتك غير متزامنة أيضًا.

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

لاحظ أن عنصر الاقتباس يعرض القيمة النائبة \(`'...'`\) في العرض الأول.
فأول اقتباس لم يصل بعد.

ثم يمكنك التأكيد على أن عنصر الاقتباس يعرض النص المتوقع.

### الاختبارات غير المتزامنة باستخدام `zone.js` و`fakeAsync` {#async-tests-with-zonejs-and-fakeasync}

الدالة المساعدة `fakeAsync` هي ساعة وهمية (mock clock) أخرى تعتمد على ترقيع الواجهات البرمجية غير المتزامنة باستخدام `zone.js`. وقد كانت تُستخدم عادةً للاختبار في التطبيقات المبنية على `zone.js`. ولم يعد استخدام `fakeAsync` موصى به.

TIP: يُفضَّل استخدام استراتيجيات الاختبار غير المتزامن الأصلية أو المؤقتات الوهمية الأخرى (وتسمى أيضًا الساعات الوهمية) مثل تلك التي يوفرها Vitest أو Jasmine.

IMPORTANT: تتطلب `fakeAsync` وجود `zone.js`. لاستخدامها مع مشغّل الاختبارات Vitest، أضف polyfill المسمى `zone.js/plugins/vitest-patch` كما هو موضّح في [دليل الترحيل إلى Vitest](guide/testing/migrating-to-vitest#zonejs-vitest-patch).

## مكوّن له مُدخلات ومُخرجات {#component-with-inputs-and-outputs}

يظهر المكوّن الذي له مُدخلات ومُخرجات عادةً داخل قالب العرض (view) لمكوّن مضيف.
ويستخدم المضيف ربط الخصائص لضبط خاصية الإدخال وربط الأحداث للاستماع إلى الأحداث التي تطلقها خاصية الإخراج.

الهدف من الاختبار هو التحقق من أن هذه الروابط تعمل كما هو متوقع.
ينبغي أن تضبط الاختبارات قيم المُدخلات وأن تستمع إلى أحداث المُخرجات.

المكوّن `DashboardHero` مثال صغير جدًا لمكوّن يؤدي هذا الدور.
فهو يعرض بطلًا واحدًا يوفره المكوّن `Dashboard`.
والنقر على ذلك البطل يخبر المكوّن `Dashboard` بأن المستخدم قد اختار البطل.

يُضمَّن المكوّن `DashboardHero` في قالب المكوّن `Dashboard` هكذا:

```angular-html
@for (hero of heroes; track hero) {
  <dashboard-hero class="col-1-4" [hero]="hero" (selected)="gotoDetail($event)" />
}
```

يظهر المكوّن `DashboardHero` داخل كتلة `@for`، التي تضبط خاصية الإدخال `hero` لكل مكوّن على قيمة التكرار وتستمع إلى حدث `selected` في المكوّن.

إليك التعريف الكامل للمكوّن:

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

مع أن اختبار مكوّن بهذه البساطة ليست له قيمة ذاتية كبيرة، فمن المفيد معرفة طريقته.
استخدم إحدى هذه الطرق:

- اختبره كما يستخدمه المكوّن `Dashboard`
- اختبره بوصفه مكوّنًا مستقلًا
- اختبره كما يستخدمه بديل عن المكوّن `Dashboard`

الهدف المباشر هو اختبار المكوّن `DashboardHero`، لا المكوّن `Dashboard`، لذا جرّب الخيارين الثاني والثالث.

### اختبار المكوّن `DashboardHero` بشكل مستقل {#test-the-dashboardhero-component-standalone}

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

لاحظ كيف تُسند شيفرة الإعداد بطلًا اختباريًا \(`expectedHero`\) إلى خاصية `hero` في المكوّن، محاكيةً الطريقة التي يضبطه بها `Dashboard` باستخدام ربط الخصائص في حلقة التكرار الخاصة به.

يتحقق الاختبار التالي من أن اسم البطل يصل إلى القالب باستخدام الربط.

```ts
it('should display hero name in uppercase', () => {
  const expectedPipedName = expectedHero.name.toUpperCase();
  expect(heroEl.textContent).toContain(expectedPipedName);
});
```

ولأن القالب يمرر اسم البطل عبر `UpperCasePipe` في Angular، فيجب أن يطابق الاختبار قيمة العنصر مع الاسم بالأحرف الكبيرة.

### النقر {#clicking}

ينبغي أن يؤدي النقر على البطل إلى إطلاق حدث `selected` يمكن للمكوّن المضيف \(والمفترض أنه `Dashboard`\) سماعه:

```ts
it('should raise selected event when clicked (triggerEventHandler)', () => {
  let selectedHero: Hero | undefined;
  comp.selected.subscribe((hero: Hero) => (selectedHero = hero));

  heroDe.triggerEventHandler('click');
  expect(selectedHero).toBe(expectedHero);
});
```

خاصية `selected` في المكوّن هي `OutputEmitterRef`، وتُخطر دالتها `subscribe` المشتركين بشكل متزامن.
يشترك الاختبار فيها _صراحةً_ تمامًا كما يفعل المكوّن المضيف _ضمنيًا_.

إذا تصرف المكوّن كما هو متوقع، فينبغي أن يؤدي النقر على عنصر البطل إلى جعل خاصية `selected` في المكوّن تبعث الكائن `hero`.

يكتشف الاختبار ذلك الحدث من خلال اشتراكه في `selected`.

### `triggerEventHandler`

`heroDe` في الاختبار السابق هو `DebugElement` يمثل العنصر `<button>` الخاص بالبطل.

وله خصائص ودوال من Angular تجرّد التعامل مع العنصر الأصلي.
يستدعي هذا الاختبار `DebugElement.triggerEventHandler` باسم الحدث "click".
ويستجيب ربط الحدث "click" باستدعاء `DashboardHero.click()`.

يمكن للدالة `DebugElement.triggerEventHandler` في Angular أن تطلق _أي حدث مربوط بالبيانات_ من خلال _اسم الحدث_.
والمعامل الثاني هو كائن الحدث الممرَّر إلى المعالج (handler).

أطلق الاختبار حدث "click".

```ts
heroDe.triggerEventHandler('click');
```

في هذه الحالة، يفترض الاختبار افتراضًا صحيحًا أن معالج الحدث في وقت التشغيل، وهو دالة `click()` في المكوّن، لا يهتم بكائن الحدث.

HELPFUL: بعض المعالجات الأخرى أقل تسامحًا.
فمثلًا، يتوقع الموجّه `RouterLink` كائنًا له خاصية `button` تحدد زر الفأرة، إن وُجد، الذي ضُغط أثناء النقر.
ويرمي الموجّه `RouterLink` خطأً إذا كان كائن الحدث مفقودًا.

### النقر على العنصر {#click-the-element}

يستدعي البديل التالي للاختبار دالة `click()` الخاصة بالعنصر الأصلي، وهذا مناسب تمامًا لـ _هذا المكوّن_.

```ts
it('should raise selected event when clicked (element.click)', () => {
  let selectedHero: Hero | undefined;
  comp.selected.subscribe((hero: Hero) => (selectedHero = hero));

  heroEl.click();
  expect(selectedHero).toBe(expectedHero);
});
```

### الدالة المساعدة `click()` {#click-helper}

النقر على زر أو رابط أو أي عنصر HTML مهمة اختبار شائعة.

اجعل ذلك متسقًا ومباشرًا بتغليف عملية _إطلاق النقر_ في دالة مساعدة مثل دالة `click()` التالية:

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

المعامل الأول هو _العنصر المراد النقر عليه_.
ويمكنك إن شئت تمرير كائن حدث مخصص بوصفه المعامل الثاني.
والقيمة الافتراضية كائن جزئي لـ [حدث فأرة بالزر الأيسر](https://developer.mozilla.org/docs/Web/API/MouseEvent/button) تقبله معالجات كثيرة، ومنها الموجّه `RouterLink`.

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

## مكوّن داخل مضيف اختباري {#component-inside-a-test-host}

أدّت الاختبارات السابقة دور المكوّن المضيف `Dashboard` بنفسها.
لكن هل يعمل المكوّن `DashboardHero` بشكل صحيح عند ربطه بالبيانات على النحو المناسب مع مكوّن مضيف؟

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

يضبط المضيف الاختباري (test host) خاصية الإدخال `hero` في المكوّن على البطل الاختباري الخاص به.
ويربط حدث `selected` في المكوّن بمعالجه `onSelected`، الذي يسجّل البطل الذي بعثه الحدث في خاصيته `selectedHero`.

وفيما بعد، ستتمكن الاختبارات من فحص `selectedHero` للتحقق من أن حدث `DashboardHero.selected` بعث البطل المتوقع.

يشبه إعداد اختبارات `test-host` إعداد الاختبارات المستقلة:

```ts
beforeEach(async () => {
  // create TestHost instead of DashboardHero
  fixture = TestBed.createComponent(TestHost);
  testHost = fixture.componentInstance;
  heroEl = fixture.nativeElement.querySelector('.hero');

  await fixture.whenStable();
});
```

يُظهر إعداد وحدة الاختبار هذا اختلافين مهمين:

- أنه _ينشئ_ المكوّن `TestHost` بدلًا من `DashboardHero`
- أن المكوّن `TestHost` يضبط `DashboardHero.hero` عن طريق ربط

تُرجع `createComponent` كائن `fixture` يحمل نسخة (instance) من `TestHost` بدلًا من نسخة من `DashboardHero`.

ولإنشاء `TestHost` أثر جانبي هو إنشاء `DashboardHero`، لأن الأخير يظهر داخل قالب الأول.
ولا يزال الاستعلام عن عنصر البطل \(`heroEl`\) يعثر عليه في DOM الاختبار، وإن كان على عمق أكبر في شجرة العناصر من السابق.

والاختبارات نفسها تكاد تكون مطابقة للنسخة المستقلة:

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
فهو يؤكد أن البطل المختار في `DashboardHero` يصل بالفعل صعودًا عبر ربط الحدث إلى المكوّن المضيف.

## مكوّن التوجيه {#routing-component}

_مكوّن التوجيه_ هو مكوّن يطلب من `Router` الانتقال إلى مكوّن آخر.
والمكوّن `Dashboard` هو _مكوّن توجيه_ لأن المستخدم يستطيع الانتقال إلى المكوّن `HeroDetail` بالنقر على أحد _أزرار الأبطال_ في لوحة المعلومات.

يوفر Angular أدوات اختبار مساعدة لتقليل الشيفرة المتكررة واختبار الشيفرة التي تعتمد على `HttpClient` بفعالية أكبر. ويمكن أيضًا استخدام الدالة `provideRouter` مباشرة في وحدة الاختبار.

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

## المكوّنات الموجَّه إليها {#routed-components}

_المكوّن الموجَّه إليه_ هو وجهة انتقال يقوم به `Router`.
وقد يكون اختباره أصعب، خصوصًا عندما يتضمن المسار (route) إلى المكوّن _معاملات_.
و`HeroDetail` _مكوّن موجَّه إليه_ وهو وجهة مسار من هذا النوع.

عندما ينقر المستخدم على بطل في _Dashboard_، يطلب `Dashboard` من `Router` الانتقال إلى `heroes/:id`.
و`:id` معامل مسار قيمته هي `id` البطل المراد تعديله.

يطابق `Router` عنوان URL ذاك مع مسار يؤدي إلى `HeroDetail`.
وينشئ كائن `ActivatedRoute` يحمل معلومات التوجيه ويحقنه في نسخة جديدة من `HeroDetail`.

إليك الخدمات المحقونة في `HeroDetail`:

```ts
private heroDetailService = inject(HeroDetailService);
private route = inject(ActivatedRoute);
private router = inject(Router);
```

يحتاج المكوّن `HeroDetail` إلى المعامل `id` ليتمكن من جلب البطل المقابل باستخدام `HeroDetailService`.
وعلى المكوّن أن يحصل على `id` من الخاصية `ActivatedRoute.paramMap` وهي `Observable`.

لا يمكنه ببساطة الإشارة إلى الخاصية `id` في `ActivatedRoute.paramMap`.
بل على المكوّن أن _يشترك_ (subscribe) في الكائن القابل للمراقبة `ActivatedRoute.paramMap` وأن يكون مستعدًا لتغيّر `id` خلال دورة حياته.

```ts
constructor() {
  // get hero when `id` param changes
  this.route.paramMap.subscribe((pmap) => this.getHero(pmap.get('id')));
}
```

يمكن للاختبارات استكشاف كيفية استجابة `HeroDetail` لقيم مختلفة للمعامل `id` عن طريق الانتقال إلى مسارات مختلفة.

## اختبارات المكوّنات المتداخلة {#nested-component-tests}

كثيرًا ما تحتوي قوالب المكوّنات على مكوّنات متداخلة، وقد تحتوي قوالب هذه على مزيد من المكوّنات.

يمكن أن تكون شجرة المكوّنات عميقة جدًا، وأحيانًا لا يكون للمكوّنات المتداخلة دور في اختبار المكوّن الموجود في أعلى الشجرة.

فالمكوّن `App` مثلًا يعرض شريط تنقل يحتوي على روابط وموجّهات `RouterLink` الخاصة بها.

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

للتحقق من الروابط دون التنقل، لا تحتاج إلى أن ينتقل `Router`، ولا تحتاج إلى `<router-outlet>` لتحديد المكان الذي يُدرج فيه `Router` _المكوّنات الموجَّه إليها_.

كما أن المكوّنين `Banner` و`Welcome` \(المشار إليهما بـ `<app-banner>` و`<app-welcome>`\) لا صلة لهما بهذا الاختبار.

ومع ذلك، فإن أي اختبار ينشئ المكوّن `App` في DOM ينشئ أيضًا نسخًا من هذه المكوّنات الثلاثة، وإذا سمحت بحدوث ذلك، فسيتعين عليك إعداد `TestBed` لإنشائها.

وإذا أهملت التصريح عنها، فلن يتعرف مصرِّف Angular على وسوم `<app-banner>` و`<app-welcome>` و`<router-outlet>` في قالب `App` وسيرمي خطأً.

وإذا صرّحت عن المكوّنات الحقيقية، فسيتعين عليك أيضًا التصريح عن المكوّنات المتداخلة _الخاصة بها_ وتوفير _جميع_ الخدمات المحقونة في _أي_ مكوّن في الشجرة.

يصف هذا القسم أسلوبين لتقليل الإعداد إلى أدنى حد.
استخدمهما، منفردين أو معًا، لتبقى مركّزًا على اختبار المكوّن الأساسي.

### استبدال المكوّنات غير المطلوبة ببدائل صورية {#stubbing-unneeded-components}

في الأسلوب الأول، تنشئ وتصرّح عن نسخ بديلة صورية من المكوّنات والموجّه التي يكون دورها في الاختبارات ضئيلًا أو معدومًا.

```ts
@Component({selector: 'app-banner', template: ''})
class BannerStub {}

@Component({selector: 'router-outlet', template: ''})
class RouterOutletStub {}

@Component({selector: 'app-welcome', template: ''})
class WelcomeStub {}
```

تطابق محدِّدات (selectors) البدائل الصورية محدِّدات المكوّنات الحقيقية المقابلة.
لكن قوالبها وأصنافها فارغة.

ثم صرّح عنها بتجاوز `imports` الخاصة بمكوّنك باستخدام `TestBed.overrideComponent`.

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

HELPFUL: يستبدل المفتاح `set` في هذا المثال جميع عمليات الاستيراد الموجودة في مكوّنك، لذا تأكد من استيراد جميع التبعيات، لا البدائل الصورية فقط. أو يمكنك استخدام المفتاحين `remove`/`add` لإزالة عمليات الاستيراد وإضافتها بشكل انتقائي.

### `NO_ERRORS_SCHEMA`

في النهج الثاني، أضف `NO_ERRORS_SCHEMA` إلى تجاوزات البيانات الوصفية (metadata) لمكوّنك.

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

يخبر `NO_ERRORS_SCHEMA` مصرِّف Angular بتجاهل العناصر والسمات غير المعروفة.

يتعرف المصرِّف على العنصر `<app-root>` والسمة `routerLink` لأنك صرّحت عن مكوّن `App` المقابل وعن `RouterLink` في إعداد `TestBed`.

لكن المصرِّف لن يرمي خطأً عندما يصادف `<app-banner>` أو `<app-welcome>` أو `<router-outlet>`.
بل يعرضها ببساطة كوسوم فارغة ويتجاهلها المتصفح.

ولم تعد بحاجة إلى المكوّنات البديلة الصورية.

### استخدام الأسلوبين معًا {#use-both-techniques-together}

هذه أساليب لـ _الاختبار السطحي للمكوّنات_ (Shallow Component Testing)، وسُمّيت كذلك لأنها تقلّص المساحة المرئية للمكوّن إلى العناصر في قالبه التي تهم الاختبارات فقط.

نهج `NO_ERRORS_SCHEMA` هو الأسهل بين الاثنين، لكن لا تفرط في استخدامه.

فـ `NO_ERRORS_SCHEMA` يمنع المصرِّف أيضًا من إخبارك بالمكوّنات والسمات المفقودة التي حذفتها سهوًا أو أخطأت في كتابتها.
وقد تهدر ساعات في مطاردة أخطاء وهمية كان المصرِّف سيكتشفها في لحظة.

ولنهج _المكوّن البديل الصوري_ ميزة أخرى.
فمع أن البدائل الصورية في _هذا_ المثال كانت فارغة، يمكنك إعطاؤها قوالب وأصنافًا مختصرة إذا احتاجت اختباراتك إلى التفاعل معها بطريقة ما.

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

### `By.directive` والموجّهات المحقونة {#bydirective-and-injected-directives}

يؤدي قليل من الإعداد الإضافي إلى إطلاق ربط البيانات الأولي والحصول على مراجع إلى روابط التنقل:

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

- حدّد موقع عناصر الروابط التي أُرفق بها موجّه باستخدام `By.directive`
- يُرجع الاستعلام أغلفة `DebugElement` حول العناصر المطابقة
- يتيح كل `DebugElement` حاقن تبعيات يحمل النسخة المحددة من الموجّه المرفق بذلك العنصر

روابط المكوّن `App` المراد التحقق منها هي كما يلي:

```angular-html
<nav>
  <a routerLink="/dashboard">Dashboard</a>
  <a routerLink="/heroes">Heroes</a>
  <a routerLink="/about">About</a>
</nav>
```

إليك بعض الاختبارات التي تؤكد أن هذه الروابط موصولة بموجّهات `routerLink` كما هو متوقع:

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

المكوّن `HeroDetail` عرض بسيط يحتوي على عنوان وحقلين للبطل وزرين.

لكن هناك قدر كبير من تعقيد القالب حتى في هذا النموذج البسيط.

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

تحتاج الاختبارات التي تختبر المكوّن إلى …

- الانتظار حتى يصل بطل قبل أن تظهر العناصر في DOM
- مرجع إلى نص العنوان
- مرجع إلى مربع إدخال الاسم لفحصه وضبطه
- مرجعان إلى الزرين حتى تتمكن من النقر عليهما

حتى نموذج صغير كهذا يمكن أن ينتج فوضى من الإعداد الشرطي الملتوي واختيار العناصر بمحدِّدات CSS.

روّض هذا التعقيد باستخدام صنف `Page` يتولى الوصول إلى خصائص المكوّن ويغلّف المنطق الذي يضبطها.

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

أصبحت الخطّافات المهمة للتعامل مع المكوّن وفحصه مرتبة بعناية ويمكن الوصول إليها من نسخة من `Page`.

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

إليك بعض اختبارات المكوّن `HeroDetail` الإضافية لتعزيز الفكرة.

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

## تجاوز مزوّدي المكوّن {#override-component-providers}

يوفر `HeroDetail` خدمة `HeroDetailService` خاصة به.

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

لا يمكن استبدال `HeroDetailService` الخاصة بالمكوّن ببديل صوري في `providers` ضمن `TestBed.configureTestingModule`.
فهؤلاء مزوّدون لـ _وحدة الاختبار_، لا للمكوّن.
وهم يجهّزون حاقن التبعيات على _مستوى تجهيزة الاختبار_.

ينشئ Angular المكوّن بحاقن _خاص_ به، وهو _ابن_ لحاقن تجهيزة الاختبار.
ويسجّل مزوّدي المكوّن \(وهو `HeroDetailService` في هذه الحالة\) لدى الحاقن الابن.

لا يستطيع الاختبار الوصول إلى خدمات الحاقن الابن من حاقن تجهيزة الاختبار.
ولا تستطيع `TestBed.configureTestingModule` إعدادها أيضًا.

وكان Angular ينشئ طوال الوقت نسخًا جديدة من `HeroDetailService` الحقيقية!

HELPFUL: يمكن أن تفشل هذه الاختبارات أو تنتهي مهلتها لو أجرت `HeroDetailService` استدعاءات XHR خاصة بها إلى خادم بعيد.
فقد لا يوجد خادم بعيد لاستدعائه.

لحسن الحظ، تفوّض `HeroDetailService` مسؤولية الوصول إلى البيانات البعيدة إلى `HeroService` محقونة.

```ts
@Service()
export class HeroDetailService {
  private heroService = inject(HeroService);
}
```

يستبدل إعداد الاختبار السابق `HeroService` الحقيقية بـ `TestHeroService` التي تعترض طلبات الخادم وتزيّف استجاباتها.

ماذا لو لم تكن محظوظًا إلى هذا الحد.
ماذا لو كان تزييف `HeroService` صعبًا؟
ماذا لو أجرت `HeroDetailService` طلباتها الخاصة إلى الخادم؟

يمكن للدالة `TestBed.overrideComponent` استبدال `providers` الخاصة بالمكوّن بـ _بدائل اختبارية_ سهلة الإدارة كما يظهر في صيغة الإعداد التالية:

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

لاحظ أن `TestBed.configureTestingModule` لم تعد توفر `HeroService` مزيفة لأنها [غير مطلوبة](#provide-a-spy-stub-herodetailservicespy).

### الدالة `overrideComponent` {#the-overridecomponent-method}

ركّز على الدالة `overrideComponent`.

```ts
.overrideComponent(HeroDetail, {
  set: {providers: [{provide: HeroDetailService, useClass: HeroDetailServiceSpy}]},
});
```

تأخذ وسيطين: نوع المكوّن المراد تجاوزه \(`HeroDetail`\) وكائن بيانات وصفية للتجاوز.
و[كائن البيانات الوصفية للتجاوز](/guide/testing/utility-apis#testbed-class-summary) نوع عام معرّف كما يلي:

```ts
type MetadataOverride<T> = {
  add?: Partial<T>;
  remove?: Partial<T>;
  set?: Partial<T>;
};
```

يمكن لكائن تجاوز البيانات الوصفية إما إضافة عناصر في خصائص البيانات الوصفية وإزالتها، أو إعادة ضبط تلك الخصائص بالكامل.
ويعيد هذا المثال ضبط البيانات الوصفية `providers` للمكوّن.

معامل النوع `T` هو نوع البيانات الوصفية التي تمررها إلى المزخرِف (decorator) `@Component`:

```ts
selector?: string;
template?: string;
templateUrl?: string;
providers?: any[];
…
```

### توفير _بديل صوري متجسس_ (`HeroDetailServiceSpy`) {#provide-a-spy-stub-herodetailservicespy}

يستبدل هذا المثال بالكامل مصفوفة `providers` الخاصة بالمكوّن بمصفوفة جديدة تحتوي على `HeroDetailServiceSpy`.

و`HeroDetailServiceSpy` نسخة بديلة صورية من `HeroDetailService` الحقيقية تزيّف جميع الميزات الضرورية لتلك الخدمة.
وهي لا تحقن `HeroService` الأدنى مستوى ولا تفوّض إليها، لذا لا حاجة إلى توفير بديل اختباري لها.

ستتأكد اختبارات المكوّن `HeroDetail` المرتبطة من أن دوال `HeroDetailService` قد استُدعيت، وذلك بالتجسس على دوال الخدمة.
ولذلك ينفّذ البديل الصوري دواله بوصفها جواسيس:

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

الآن يمكن للاختبارات التحكم في بطل المكوّن مباشرة بالتلاعب بـ `testHero` الخاص بالبديل الصوري المتجسس، والتأكد من استدعاء دوال الخدمة.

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

يمكن استدعاء الدالة `TestBed.overrideComponent` عدة مرات للمكوّن نفسه أو لمكوّنات مختلفة.
ويوفر `TestBed` دوال مشابهة هي `overrideDirective` و`overrideModule` و`overridePipe` للتعمق في أجزاء هذه الأصناف الأخرى واستبدالها.

استكشف الخيارات والتركيبات بنفسك.
