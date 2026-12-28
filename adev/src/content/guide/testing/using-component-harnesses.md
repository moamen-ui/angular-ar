# استخدام أدوات تسخير المكوّنات في الاختبارات

## قبل أن تبدأ {#before-you-start}

TIP: يفترض هذا الدليل أنك قرأت بالفعل [الدليل العام لأدوات تسخير المكوّنات (component harnesses)](guide/testing/component-harnesses-overview). اقرأه أولًا إذا لم يسبق لك استخدام أدوات تسخير المكوّنات.

### تثبيت CDK {#cdk-installation}

[Component Dev Kit (CDK)](https://material.angular.dev/cdk/categories) مجموعة من السلوكيات الأولية لبناء المكوّنات. لاستخدام أدوات تسخير المكوّنات، ثبّت أولًا `@angular/cdk` من npm. يمكنك القيام بذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

## بيئات أدوات تسخير الاختبار ومحمِّلاتها {#test-harness-environments-and-loaders}

يمكنك استخدام أدوات تسخير اختبار المكوّنات (test harnesses) في بيئات اختبار مختلفة. تدعم Angular CDK بيئتين مدمجتين:

- اختبارات الوحدة باستخدام `TestBed` في Angular
- الاختبارات من طرف إلى طرف (end-to-end) باستخدام [WebDriver](https://developer.mozilla.org/en-US/docs/Web/WebDriver)

توفر كل بيئة <strong>محمِّل أدوات التسخير</strong> (harness loader). ينشئ المحمِّل نسخ (instances) أدوات التسخير التي تستخدمها في اختباراتك. انظر أدناه للاطلاع على إرشادات أكثر تحديدًا حول بيئات الاختبار المدعومة.

تتطلب بيئات الاختبار الإضافية روابط مخصصة. راجع [دليل إضافة دعم أدوات التسخير لبيئات اختبار إضافية](guide/testing/component-harnesses-testing-environments) لمزيد من المعلومات.

### استخدام المحمِّل من `TestbedHarnessEnvironment` لاختبارات الوحدة {#using-the-loader-from-testbedharnessenvironment-for-unit-tests}

في اختبارات الوحدة، يمكنك إنشاء محمِّل أدوات تسخير من [TestbedHarnessEnvironment](/api/cdk/testing/testbed/TestbedHarnessEnvironment). تستخدم هذه البيئة [fixture للمكوّن](api/core/testing/ComponentFixture) أنشأتها `TestBed` في Angular.

لإنشاء محمِّل أدوات تسخير جذره العنصر الجذر لـ fixture، استخدم الدالة `loader()`:

```ts
const fixture = TestBed.createComponent(MyComponent);

// Create a harness loader from the fixture
const loader = TestbedHarnessEnvironment.loader(fixture);
...

// Use the loader to get harness instances
const myComponentHarness = await loader.getHarness(MyComponent);
```

لإنشاء محمِّل لأدوات تسخير العناصر التي تقع خارج fixture، استخدم الدالة `documentRootLoader()`. على سبيل المثال، غالبًا ما تُلحق الشيفرة التي تعرض عنصرًا عائمًا أو نافذة منبثقة عناصر DOM مباشرةً بجسم المستند، مثل الخدمة `Overlay` في Angular CDK.

يمكنك أيضًا إنشاء محمِّل أدوات تسخير مباشرةً باستخدام `harnessForFixture()` للحصول على أداة تسخير للعنصر الجذر لتلك fixture مباشرةً.

### استخدام المحمِّل من `SeleniumWebDriverHarnessEnvironment` للاختبارات من طرف إلى طرف {#using-the-loader-from-seleniumwebdriverharnessenvironment-for-end-to-end-tests}

في الاختبارات من طرف إلى طرف القائمة على WebDriver، يمكنك إنشاء محمِّل أدوات تسخير باستخدام `SeleniumWebDriverHarnessEnvironment`.

استخدم الدالة `loader()` للحصول على نسخة محمِّل أدوات التسخير لمستند HTML الحالي، وجذره العنصر الجذر للمستند. تستخدم هذه البيئة عميل WebDriver.

```ts
let wd: webdriver.WebDriver = getMyWebDriverClient();
const loader = SeleniumWebDriverHarnessEnvironment.loader(wd);
...
const myComponentHarness = await loader.getHarness(MyComponent);
```

## استخدام محمِّل أدوات التسخير {#using-a-harness-loader}

تقابل نسخ محمِّل أدوات التسخير عنصر DOM محددًا، وتُستخدم لإنشاء نسخ أدوات تسخير المكوّنات للعناصر الواقعة تحت ذلك العنصر.

للحصول على `ComponentHarness` لأول نسخة من العنصر، استخدم الدالة `getHarness()`. وللحصول على جميع نسخ `ComponentHarness`، استخدم الدالة `getAllHarnesses()`.

```ts
// Get harness for first instance of the element
const myComponentHarness = await loader.getHarness(MyComponent);

// Get harnesses for all instances of the element
const myComponentHarnesses = await loader.getAllHarnesses(MyComponent);
```

إضافةً إلى `getHarness` و`getAllHarnesses`، لدى `HarnessLoader` عدة دوال مفيدة أخرى للاستعلام عن أدوات التسخير:

- `getHarnessAtIndex(...)`: تحصل على أداة التسخير لمكوّن يطابق المعايير المعطاة عند فهرس محدد.
- `countHarnesses(...)`: تحسب عدد نسخ المكوّن التي تطابق المعايير المعطاة.
- `hasHarness(...)`: تتحقق مما إذا كانت نسخة واحدة على الأقل من المكوّن تطابق المعايير المعطاة.

على سبيل المثال، لنفترض وجود مكوّن زر حوار قابل لإعادة الاستخدام يفتح مربع حوار عند النقر. يحتوي على المكوّنات التالية، ولكل منها أداة تسخير مقابلة:

- `MyDialogButton` (يجمع بين `MyButton` و`MyDialog` بواجهة برمجية مريحة)
- `MyButton` (مكوّن زر قياسي)
- `MyDialog` (مربع حوار يُلحقه `MyDialogButton` بـ `document.body` عند النقر)

يحمّل الاختبار التالي أدوات تسخير لكل من هذه المكوّنات:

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

### سلوك أدوات التسخير في البيئات المختلفة {#harness-behavior-in-different-environments}

قد لا تتصرف أدوات التسخير بالطريقة نفسها تمامًا في جميع البيئات. فبعض الفروق لا مفر منها بين تفاعل المستخدم الحقيقي والأحداث المحاكاة المولّدة في اختبارات الوحدة. تبذل Angular CDK أقصى جهدها لتوحيد السلوك قدر الإمكان.

### التفاعل مع العناصر الأبناء {#interacting-with-child-elements}

للتفاعل مع العناصر الواقعة تحت العنصر الجذر لمحمِّل أدوات التسخير هذا، استخدم نسخة `HarnessLoader` الخاصة بعنصر ابن. لأول نسخة من العنصر الابن، استخدم الدالة `getChildLoader()`. ولجميع نسخ العنصر الابن، استخدم الدالة `getAllChildLoaders()`.

```ts
const myComponentHarness = await loader.getHarness(MyComponent);

// Get loader for first instance of child element with '.child' selector
const childLoader = await loader.getChildLoader('.child');

// Get loaders for all instances of child elements with '.child' selector
const allChildLoaders = await loader.getAllChildLoaders('.child');
```

### تصفية أدوات التسخير {#filtering-harnesses}

عندما تحتوي الصفحة على نسخ متعددة من مكوّن معين، قد ترغب في التصفية بناءً على خاصية ما للمكوّن للحصول على نسخة محددة منه. ويمكنك لهذا الغرض استخدام <strong>شرط أداة التسخير</strong> (harness predicate)، وهو صنف يُستخدم لربط صنف `ComponentHarness` بدوال شرط يمكن استخدامها لتصفية نسخ المكوّن.

عندما تطلب أداة تسخير من `HarnessLoader`، فأنت في الواقع تقدم HarnessQuery. ويمكن أن يكون الاستعلام أحد شيئين:

- دالة البناء (constructor) لأداة تسخير. وهذه تحصل على أداة التسخير تلك فحسب
- `HarnessPredicate`، وتحصل على أدوات التسخير المصفّاة بناءً على شرط واحد أو أكثر

تدعم `HarnessPredicate` بعض عوامل التصفية الأساسية (selector وancestor) التي تعمل على أي شيء يرث من `ComponentHarness`.

```ts
// Example of loading a MyButtonComponentHarness with a harness predicate
const disabledButtonPredicate = new HarnessPredicate(MyButtonComponentHarness, {
  selector: '[disabled]',
});
const disabledButton = await loader.getHarness(disabledButtonPredicate);
```

ومع ذلك، من الشائع أن تنفّذ أدوات التسخير دالة ثابتة `with()` تقبل خيارات تصفية خاصة بالمكوّن وتعيد `HarnessPredicate`.

```ts
// Example of loading a MyButtonComponentHarness with a specific selector
const button = await loader.getHarness(MyButtonComponentHarness.with({selector: 'btn'}));
```

لمزيد من التفاصيل، راجع توثيق أداة التسخير المعنية، لأن خيارات التصفية الإضافية خاصة بكل تنفيذ لأداة تسخير.

## استخدام واجهات أدوات تسخير الاختبار البرمجية {#using-test-harness-apis}

مع أن كل أداة تسخير تعرّف واجهة برمجية خاصة بمكوّنها المقابل، فإنها تشترك جميعها في صنف أساسي مشترك، هو [ComponentHarness](/api/cdk/testing/ComponentHarness). يعرّف هذا الصنف الأساسي خاصية ثابتة، `hostSelector`، تطابق صنف أداة التسخير مع نسخ المكوّن في DOM.

وفيما عدا ذلك، تكون الواجهة البرمجية لأي أداة تسخير خاصة بمكوّنها المقابل؛ ارجع إلى توثيق المكوّن لمعرفة كيفية استخدام أداة تسخير معينة.

على سبيل المثال، فيما يلي اختبار لمكوّن يستخدم [أداة تسخير مكوّن شريط التمرير في Angular Material](https://material.angular.dev/components/slider/api#MatSliderHarness):

```ts
it('should get value of slider thumb', async () => {
  const slider = await loader.getHarness(MatSliderHarness);
  const thumb = await slider.getEndThumb();
  expect(await thumb.getValue()).toBe(50);
});
```

## التكامل مع كشف التغييرات في Angular {#interop-with-angular-change-detection}

افتراضيًا، تشغّل أدوات تسخير الاختبار [كشف التغييرات](/best-practices/runtime-performance) (change detection) في Angular قبل قراءة حالة (state) عنصر DOM وبعد التفاعل معه.

قد تحتاج أحيانًا إلى تحكم أدق في كشف التغييرات داخل اختباراتك، مثل التحقق من حالة مكوّن بينما لا تزال عملية غير متزامنة (async) معلقة. في هذه الحالات، استخدم الدالة `manualChangeDetection` لتعطيل المعالجة التلقائية لكشف التغييرات ضمن كتلة من الشيفرة.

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

جميع دوال أدوات التسخير تقريبًا غير متزامنة، وتعيد `Promise` لدعم ما يلي:

- دعم اختبارات الوحدة
- دعم الاختبارات من طرف إلى طرف
- عزل الاختبارات عن التغييرات في السلوك غير المتزامن

يوصي فريق Angular باستخدام [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function) لتحسين قابلية قراءة الاختبار. يوقف استدعاء `await` تنفيذ اختبارك حتى تُحل `Promise` المرتبطة.

أحيانًا قد ترغب في تنفيذ عدة إجراءات في الوقت نفسه والانتظار حتى تكتمل جميعها بدلًا من تنفيذ كل إجراء بالتتابع. على سبيل المثال، قراءة خصائص متعددة لمكوّن واحد. في هذه الحالات، استخدم الدالة `parallel` لتنفيذ العمليات بالتوازي. تعمل الدالة parallel على نحو مشابه لـ `Promise.all`، مع تحسين عمليات التحقق الخاصة بكشف التغييرات أيضًا.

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
