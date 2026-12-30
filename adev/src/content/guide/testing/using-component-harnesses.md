# استخدام الـ component harnesses في الاختبارات

## قبل أن تبدأ {#before-you-start}

TIP: يفترض هذا الدليل أنك قرأت بالفعل [الدليل العام للـ component harnesses](guide/testing/component-harnesses-overview). اقرأه أولًا إذا لم يسبق لك استخدام الـ component harnesses.

### تثبيت CDK {#cdk-installation}

[Component Dev Kit (CDK)](https://material.angular.dev/cdk/categories) مجموعة من السلوكيات الأولية لبناء الـ components. لاستخدام الـ component harnesses، ثبّت أولًا `@angular/cdk` من npm. يمكنك القيام بذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

## بيئات الـ test harness ومحمِّلاتها {#test-harness-environments-and-loaders}

يمكنك استخدام الـ component test harnesses في بيئات اختبار مختلفة. يدعم Angular CDK بيئتين مدمجتين:

- اختبارات الوحدة (unit test) باستخدام `TestBed` في Angular
- الاختبارات الشاملة (end-to-end test) باستخدام [WebDriver](https://developer.mozilla.org/en-US/docs/Web/WebDriver)

توفر كل بيئة <strong>محمِّل الـ harness</strong> (harness loader). ينشئ المحمِّل نسخ الـ harnesses التي تستخدمها في اختباراتك. انظر أدناه للاطلاع على إرشادات أكثر تحديدًا حول بيئات الاختبار المدعومة.

تتطلب بيئات الاختبار الإضافية bindings مخصصة. راجع [دليل إضافة دعم الـ harnesses لبيئات اختبار إضافية](guide/testing/component-harnesses-testing-environments) لمزيد من المعلومات.

### استخدام المحمِّل من `TestbedHarnessEnvironment` لاختبارات الوحدة {#using-the-loader-from-testbedharnessenvironment-for-unit-tests}

في اختبارات الوحدة (unit test)، يمكنك إنشاء محمِّل الـ harness (harness loader) من [TestbedHarnessEnvironment](/api/cdk/testing/testbed/TestbedHarnessEnvironment). تستخدم هذه البيئة [الـ component fixture](api/core/testing/ComponentFixture) الذي أنشأه `TestBed` في Angular.

لإنشاء محمِّل الـ harness جذره العنصر (element) الجذر للـ fixture، استخدم الدالة `loader()`:

```ts
const fixture = TestBed.createComponent(MyComponent);

// Create a harness loader from the fixture
const loader = TestbedHarnessEnvironment.loader(fixture);
...

// Use the loader to get harness instances
const myComponentHarness = await loader.getHarness(MyComponent);
```

لإنشاء محمِّل للـ harnesses الخاصة بالعناصر التي تقع خارج الـ fixture، استخدم الدالة `documentRootLoader()`. على سبيل المثال، غالبًا ما تُلحق الشيفرة التي تعرض عنصرًا عائمًا أو نافذة منبثقة عناصر DOM مباشرةً بجسم المستند، مثل الـ service `Overlay` في Angular CDK.

يمكنك أيضًا إنشاء محمِّل الـ harness مباشرةً باستخدام `harnessForFixture()` للحصول على harness للعنصر الجذر لذلك الـ fixture مباشرةً.

### استخدام المحمِّل من `SeleniumWebDriverHarnessEnvironment` للاختبارات الشاملة {#using-the-loader-from-seleniumwebdriverharnessenvironment-for-end-to-end-tests}

في الاختبارات الشاملة (end-to-end test) القائمة على WebDriver، يمكنك إنشاء محمِّل الـ harness (harness loader) باستخدام `SeleniumWebDriverHarnessEnvironment`.

استخدم الدالة `loader()` للحصول على نسخة محمِّل الـ harness لمستند HTML الحالي، وجذره العنصر (element) الجذر للمستند. تستخدم هذه البيئة عميل (client) WebDriver.

```ts
let wd: webdriver.WebDriver = getMyWebDriverClient();
const loader = SeleniumWebDriverHarnessEnvironment.loader(wd);
...
const myComponentHarness = await loader.getHarness(MyComponent);
```

## استخدام محمِّل الـ harness {#using-a-harness-loader}

تقابل نسخ محمِّل الـ harness (harness loader) عنصر DOM محددًا، وتُستخدم لإنشاء نسخ الـ component harnesses للعناصر (element) الواقعة تحت ذلك العنصر.

للحصول على `ComponentHarness` لأول نسخة من العنصر، استخدم الدالة `getHarness()`. وللحصول على جميع نسخ `ComponentHarness`، استخدم الدالة `getAllHarnesses()`.

```ts
// Get harness for first instance of the element
const myComponentHarness = await loader.getHarness(MyComponent);

// Get harnesses for all instances of the element
const myComponentHarnesses = await loader.getAllHarnesses(MyComponent);
```

إضافةً إلى `getHarness` و`getAllHarnesses`، لدى `HarnessLoader` عدة دوال (function) مفيدة أخرى للاستعلام عن الـ harnesses:

- `getHarnessAtIndex(...)`: تحصل على الـ harness لـ component يطابق المعايير المعطاة عند فهرس محدد.
- `countHarnesses(...)`: تحسب عدد نسخ الـ component التي تطابق المعايير المعطاة.
- `hasHarness(...)`: تتحقق مما إذا كانت نسخة واحدة على الأقل من الـ component تطابق المعايير المعطاة.

على سبيل المثال، لنفترض وجود component زر dialog قابل لإعادة الاستخدام يفتح dialog عند النقر. يحتوي على الـ components التالية، ولكل منها harness مقابل:

- `MyDialogButton` (يجمع بين `MyButton` و`MyDialog` بـ API مريح)
- `MyButton` (component زر قياسي)
- `MyDialog` (dialog يُلحقه `MyDialogButton` بـ `document.body` عند النقر)

يحمّل الاختبار التالي الـ harnesses لكل من هذه الـ components:

```ts
let fixture: ComponentFixture<MyDialogButton>;
let loader: HarnessLoader;
let rootLoader: HarnessLoader;

beforeEach(() => {
  fixture = TestBed.createComponent(MyDialogButton);
  loader = TestbedHarnessEnvironment.loader(fixture);
  rootLoader = TestbedHarnessEnvironment.documentRootLoader(fixture);
});

it('loads harnesses', async () => {
  // Load a harness for the bootstrapped component with `harnessForFixture`
  dialogButtonHarness = await TestbedHarnessEnvironment.harnessForFixture(
    fixture,
    MyDialogButtonHarness,
  );

  // The button element is inside the fixture's root element, so we use `loader`.
  const buttonHarness = await loader.getHarness(MyButtonHarness);

  // Click the button to open the dialog
  await buttonHarness.click();

  // The dialog is appended to `document.body`, outside of the fixture's root element,
  // so we use `rootLoader` in this case.
  const dialogHarness = await rootLoader.getHarness(MyDialogHarness);

  // ... make some assertions
});
```

### سلوك الـ harnesses في البيئات المختلفة {#harness-behavior-in-different-environments}

قد لا تتصرف الـ harnesses بالطريقة نفسها تمامًا في جميع البيئات. فبعض الفروق لا مفر منها بين تفاعل المستخدم الحقيقي والأحداث (event) المحاكاة المولّدة في اختبارات الوحدة (unit test). يبذل Angular CDK أقصى جهده لتوحيد السلوك قدر الإمكان.

### التفاعل مع العناصر الأبناء {#interacting-with-child-elements}

للتفاعل مع العناصر (element) الواقعة تحت العنصر الجذر لمحمِّل الـ harness (harness loader) هذا، استخدم نسخة `HarnessLoader` الخاصة بعنصر ابن (child). لأول نسخة من العنصر الابن، استخدم الدالة `getChildLoader()`. ولجميع نسخ العنصر الابن، استخدم الدالة `getAllChildLoaders()`.

```ts
const myComponentHarness = await loader.getHarness(MyComponent);

// Get loader for first instance of child element with '.child' selector
const childLoader = await loader.getChildLoader('.child');

// Get loaders for all instances of child elements with '.child' selector
const allChildLoaders = await loader.getAllChildLoaders('.child');
```

### تصفية الـ harnesses {#filtering-harnesses}

عندما تحتوي الصفحة على نسخ متعددة من component معين، قد ترغب في التصفية بناءً على خاصية (property) ما للـ component للحصول على نسخة محددة منه. ويمكنك لهذا الغرض استخدام <strong>شرط الـ harness</strong> (harness predicate)، وهو صنف (class) يُستخدم لربط صنف `ComponentHarness` بدوال (function) شرط يمكن استخدامها لتصفية نسخ الـ component.

عندما تطلب harness من `HarnessLoader`، فأنت في الواقع تقدم HarnessQuery. ويمكن أن يكون الاستعلام أحد شيئين:

- الـ constructor لـ harness. وهذا يحصل على ذلك الـ harness فحسب
- `HarnessPredicate`، وتحصل على الـ harnesses المصفّاة بناءً على شرط واحد أو أكثر

تدعم `HarnessPredicate` بعض عوامل التصفية الأساسية (الـ selector والـ ancestor) التي تعمل على أي شيء يرث من `ComponentHarness`.

```ts
// Example of loading a MyButtonComponentHarness with a harness predicate
const disabledButtonPredicate = new HarnessPredicate(MyButtonComponentHarness, {
  selector: '[disabled]',
});
const disabledButton = await loader.getHarness(disabledButtonPredicate);
```

ومع ذلك، من الشائع أن تنفّذ الـ harnesses دالة ثابتة (static) `with()` تقبل خيارات تصفية خاصة بالـ component وتعيد `HarnessPredicate`.

```ts
// Example of loading a MyButtonComponentHarness with a specific selector
const button = await loader.getHarness(MyButtonComponentHarness.with({selector: 'btn'}));
```

لمزيد من التفاصيل، راجع توثيق الـ harness المعني، لأن خيارات التصفية الإضافية خاصة بكل تنفيذ لـ harness.

## استخدام الـ APIs الخاصة بالـ test harness {#using-test-harness-apis}

مع أن كل harness يعرّف API خاصًا بالـ component المقابل له، فإنها تشترك جميعها في صنف (class) أساسي مشترك، هو [ComponentHarness](/api/cdk/testing/ComponentHarness). يعرّف هذا الصنف الأساسي خاصية (property) ثابتة (static)، `hostSelector`، تطابق صنف الـ harness مع نسخ الـ component في الـ DOM.

وفيما عدا ذلك، يكون الـ API لأي harness خاصًا بالـ component المقابل له؛ ارجع إلى توثيق الـ component لمعرفة كيفية استخدام harness معين.

على سبيل المثال، فيما يلي اختبار لـ component يستخدم [الـ harness الخاص بـ component شريط التمرير في Angular Material](https://material.angular.dev/components/slider/api#MatSliderHarness):

```ts
it('should get value of slider thumb', async () => {
  const slider = await loader.getHarness(MatSliderHarness);
  const thumb = await slider.getEndThumb();
  expect(await thumb.getValue()).toBe(50);
});
```

## التكامل مع الـ change detection في Angular {#interop-with-angular-change-detection}

افتراضيًا، تشغّل الـ test harnesses [الـ change detection](/best-practices/runtime-performance) في Angular قبل قراءة حالة (state) عنصر (element) DOM وبعد التفاعل معه.

قد تحتاج أحيانًا إلى تحكم أدق في الـ change detection داخل اختباراتك، مثل التحقق من حالة component بينما لا تزال عملية غير متزامنة (asynchronous) معلقة. في هذه الحالات، استخدم الدالة `manualChangeDetection` لتعطيل المعالجة التلقائية للـ change detection ضمن كتلة من الشيفرة.

```ts
it('checks state while async action is in progress', async () => {
  const buttonHarness = await loader.getHarness(MyButtonHarness);
  await manualChangeDetection(async () => {
    await buttonHarness.click();
    fixture.detectChanges();
    // Check expectations while async click operation is in progress.
    expect(isProgressSpinnerVisible()).toBe(true);
    await fixture.whenStable();
    // Check expectations after async click operation complete.
    expect(isProgressSpinnerVisible()).toBe(false);
  });
});
```

جميع دوال (function) الـ harnesses تقريبًا غير متزامنة، وتعيد `Promise` لدعم ما يلي:

- دعم اختبارات الوحدة (unit test)
- دعم الاختبارات الشاملة (end-to-end test)
- عزل الاختبارات عن التغييرات في السلوك غير المتزامن

يوصي فريق Angular باستخدام [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) لتحسين قابلية قراءة الاختبار. يوقف استدعاء `await` تنفيذ اختبارك حتى يُحل `Promise` المرتبط.

أحيانًا قد ترغب في تنفيذ عدة إجراءات في الوقت نفسه والانتظار حتى تكتمل جميعها بدلًا من تنفيذ كل إجراء بالتتابع. على سبيل المثال، قراءة خصائص (property) متعددة لـ component واحد. في هذه الحالات، استخدم الدالة `parallel` لتنفيذ العمليات بالتوازي. تعمل الدالة parallel على نحو مشابه لـ `Promise.all`، مع تحسين عمليات التحقق الخاصة بالـ change detection أيضًا.

```ts
it('reads properties in parallel', async () => {
  const checkboxHarness = await loader.getHarness(MyCheckboxHarness);
  // Read the checked and intermediate properties simultaneously.
  const [checked, indeterminate] = await parallel(() => [
    checkboxHarness.isChecked(),
    checkboxHarness.isIndeterminate(),
  ]);
  expect(checked).toBe(false);
  expect(indeterminate).toBe(true);
});
```
