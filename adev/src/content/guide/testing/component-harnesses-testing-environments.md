# إضافة دعم الـ harnesses لبيئات اختبار إضافية

## قبل أن تبدأ {#before-you-start}

TIP: يفترض هذا الدليل أنك قرأت [دليل النظرة العامة على الـ component harnesses](guide/testing/component-harnesses-overview). اقرأه أولًا إن لم يسبق لك استخدام الـ component harnesses.

### متى تكون إضافة دعم لبيئة اختبار منطقية؟ {#when-does-adding-support-for-a-test-environment-make-sense}

لاستخدام الـ component harnesses في البيئتين التاليتين، يمكنك استخدام البيئتين المدمجتين في Angular CDK:

- اختبارات الوحدة (unit test)
- اختبارات WebDriver الشاملة (end-to-end test)

لاستخدام بيئة اختبار مدعومة، اقرأ [دليل إنشاء harnesses للـ components](guide/testing/creating-component-harnesses).

وبخلاف ذلك، لإضافة دعم لبيئات أخرى، تحتاج إلى تعريف كيفية التفاعل مع عنصر (element) DOM وكيف تعمل تفاعلات الـ DOM في بيئتك. تابع القراءة لمعرفة المزيد.

### تثبيت CDK {#cdk-installation}

[Component Dev Kit (CDK)](https://material.angular.dev/cdk/categories) هي مجموعة من اللبنات السلوكية الأساسية لبناء الـ components. لاستخدام الـ component harnesses، ثبّت أولًا `@angular/cdk` من npm. يمكنك فعل ذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

## إنشاء تنفيذ لـ `TestElement` {#creating-a-testelement-implementation}

يجب على كل بيئة اختبار أن تعرّف تنفيذًا لـ `TestElement`. الواجهة (interface) `TestElement` هي تمثيل لعنصر (element) DOM لا يرتبط ببيئة بعينها. فهي تمكّن الـ harnesses من التفاعل مع عناصر DOM أيًّا كانت البيئة التي تعمل فيها. ولأن بعض البيئات (مثل WebDriver) لا تدعم التفاعل مع عناصر DOM بشكل متزامن (synchronous)، فإن جميع دوال `TestElement` غير متزامنة (asynchronous)، وتعيد `Promise` تحمل نتيجة العملية.

توفّر `TestElement` عددًا من الدوال للتفاعل مع عنصر DOM الذي تمثّله، مثل `blur()` و`click()` و`getAttribute()` وغيرها. راجع [صفحة مرجع الـ API الخاصة بـ TestElement](/api/cdk/testing/TestElement) للاطلاع على القائمة الكاملة للدوال.

تتكون الواجهة `TestElement` في معظمها من دوال تشبه الدوال المتاحة في `HTMLElement`. وتوجد دوال مماثلة في معظم بيئات الاختبار، ما يجعل تنفيذ الدوال يسيرًا إلى حد بعيد. غير أن هناك فرقًا مهمًا ينبغي ملاحظته عند تنفيذ الدالة `sendKeys`، وهو أن رموز المفاتيح في التعداد (enum) `TestKey` تختلف على الأرجح عن رموز المفاتيح المستخدمة في بيئة الاختبار. وعلى مؤلفي البيئات أن يحافظوا على جدول يربط رموز `TestKey` بالرموز المستخدمة في بيئة الاختبار المعنية.

ويمثّل التنفيذان [UnitTestElement](/api/cdk/testing/testbed/UnitTestElement) و[SeleniumWebDriverElement](/api/cdk/testing/selenium-webdriver/SeleniumWebDriverElement) في Angular CDK مثالين جيدين على تنفيذ هذه الواجهة.

## إنشاء تنفيذ لـ `HarnessEnvironment` {#creating-a-harnessenvironment-implementation}

يستخدم كُتّاب الاختبارات `HarnessEnvironment` لإنشاء نسخ من الـ component harnesses لاستخدامها في الاختبارات. `HarnessEnvironment` صنف (class) مجرد يجب توسيعه لإنشاء صنف فرعي ملموس للبيئة الجديدة. وعند دعم بيئة اختبار جديدة، أنشئ صنفًا فرعيًا من `HarnessEnvironment` يضيف تنفيذات ملموسة لجميع الأعضاء المجردة.

لـ `HarnessEnvironment` معامِل (parameter) نوع generic: `HarnessEnvironment<E>`. ويمثّل هذا المعامِل `E` نوع العنصر (element) الخام في البيئة. فعلى سبيل المثال، هذا المعامِل هو Element في بيئات اختبارات الوحدة (unit test).

وفيما يلي الدوال المجردة التي يجب تنفيذها:

| الدالة                                                       | الوصف                                                                                                                                                                |
| :----------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `abstract getDocumentRoot(): E`                              | تحصل على العنصر الجذر للبيئة (مثل `document.body`).                                                                                                                  |
| `abstract createTestElement(element: E): TestElement`        | تنشئ `TestElement` للعنصر الخام المعطى.                                                                                                                              |
| `abstract createEnvironment(element: E): HarnessEnvironment` | تنشئ `HarnessEnvironment` جذرها العنصر الخام المعطى.                                                                                                                 |
| `abstract getAllRawElements(selector: string): Promise<E[]>` | تحصل على جميع العناصر الخام تحت العنصر الجذر للبيئة التي تطابق الـ selector المعطى.                                                                                          |
| `abstract forceStabilize(): Promise<void>`                   | تحصل على `Promise` تُحسم حين يستقر `NgZone`. وإضافةً إلى ذلك، تأمر `NgZone` بالاستقرار عند الاقتضاء (مثل استدعاء `flush()` في اختبار `fakeAsync`).                         |
| `abstract waitForTasksOutsideAngular(): Promise<void>`       | تحصل على `Promise` تُحسم حين يستقر الـ zone الأب (parent) لـ `NgZone`.                                                                                                     |

وإضافةً إلى تنفيذ الدوال الناقصة، ينبغي أن يوفّر هذا الصنف طريقة تتيح لكُتّاب الاختبارات الحصول على نسخ من `ComponentHarness`. ينبغي لك أن تعرّف constructor محميًا (protected) وأن توفّر دالة ثابتة (static) باسم `loader` تُرجع نسخة من `HarnessLoader`. ويتيح هذا لكُتّاب الاختبارات كتابة شيفرة مثل: `SomeHarnessEnvironment.loader().getHarness(...)`. وبحسب احتياجات البيئة المعنية، قد يوفّر الصنف عدة دوال ثابتة مختلفة أو يشترط تمرير وسائط (argument). (فمثلًا تأخذ الدالة `loader` في `TestbedHarnessEnvironment` وسيطًا من النوع `ComponentFixture`، ويوفّر الصنف دوال ثابتة إضافية تُسمى `documentRootLoader` و`harnessForFixture`).

ويمثّل التنفيذان [`TestbedHarnessEnvironment`](/api/cdk/testing/testbed/TestbedHarnessEnvironment) و[SeleniumWebDriverHarnessEnvironment](/api/cdk/testing/selenium-webdriver/SeleniumWebDriverHarnessEnvironment) في Angular CDK مثالين جيدين على تنفيذ هذه الواجهة (interface).

## التعامل مع الـ change detection التلقائي {#handling-auto-change-detection}

لدعم `manualChangeDetection` والـ APIs المتوازية، ينبغي أن تثبّت بيئتك معالجًا (handler) لحالة الـ change detection التلقائي.

عندما تريد بيئتك البدء في معالجة حالة الـ change detection التلقائي، يمكنها استدعاء `handleAutoChangeDetectionStatus(handler)`. وستتلقى دالة (function) المعالج كائن (object) `AutoChangeDetectionStatus` له خاصيتان (property) هما `isDisabled` و`onDetectChangesNow()`. راجع [صفحة مرجع الـ API الخاصة بـ AutoChangeDetectionStatus](/api/cdk/testing/AutoChangeDetectionStatus) لمزيد من المعلومات.
وإذا أرادت بيئتك التوقف عن معالجة حالة الـ change detection التلقائي، فيمكنها استدعاء `stopHandlingAutoChangeDetectionStatus()`.
