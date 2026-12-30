# إنشاء harnesses للـ components

## قبل أن تبدأ {#before-you-start}

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل النظرة العامة على الـ component harnesses](guide/testing/component-harnesses-overview). اقرأه أولًا إذا كنت حديث العهد باستخدام الـ component harnesses.

### متى يكون إنشاء harness منطقيًا؟ {#when-does-creating-a-test-harness-make-sense}

يوصي فريق Angular بإنشاء الـ harnesses للـ components المشتركة المستخدمة في أماكن كثيرة والتي فيها قدر من تفاعل المستخدم. وينطبق هذا في الغالب على مكتبات عناصر الواجهة وما شابهها من الـ components القابلة لإعادة الاستخدام. وتكون الـ harnesses مفيدة في هذه الحالات لأنها توفّر لمستهلكي هذه الـ components المشتركة API مدعومًا جيدًا للتفاعل مع الـ component. ويمكن للاختبارات التي تستخدم الـ harnesses أن تتجنب الاعتماد على تفاصيل التنفيذ غير الموثوقة في هذه الـ components المشتركة، مثل بنية الـ DOM ومستمعي الأحداث (event listener) بعينهم.

أما الـ components التي تظهر في مكان واحد فقط، كصفحة في تطبيق، فلا تقدّم الـ harnesses فيها فائدة كبيرة. ففي هذه الحالات، يمكن لاختبارات الـ component أن تعتمد بشكل معقول على تفاصيل تنفيذ هذا الـ component، لأن الاختبارات والـ components تُحدَّث في الوقت نفسه. ومع ذلك، تظل للـ harnesses بعض القيمة إذا كنت ستستخدم الـ harness في اختبارات الوحدة (unit test) والاختبارات الشاملة (end-to-end test) معًا.

### تثبيت CDK {#cdk-installation}

[مجموعة تطوير الـ components (CDK)](https://material.angular.dev/cdk/categories) هي مجموعة من اللبنات السلوكية الأساسية لبناء الـ components. ولاستخدام الـ component harnesses، ثبّت أولًا `@angular/cdk` من npm. يمكنك فعل ذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

## توسيع `ComponentHarness` {#extending-componentharness}

الصنف المجرّد `ComponentHarness` هو الصنف الأساسي (class) لجميع الـ component harnesses. لإنشاء harness مخصص لـ component، وسّع `ComponentHarness` ونفّذ الخاصية الثابتة `hostSelector`.

تحدد الخاصية `hostSelector` العناصر (element) في الـ DOM التي تطابق هذا الصنف الفرعي من الـ harness. وفي معظم الحالات، ينبغي أن يكون `hostSelector` مطابقًا للـ selector الخاص بالـ `Component` أو الـ `Directive` المقابل. تأمّل مثلًا هذا الـ popup component البسيط:

```ts
@Component({
  selector: 'my-popup',
  template: `
    <button (click)="toggle()">{{ triggerText() }}</button>
    @if (isOpen()) {
      <div class="my-popup-content"><ng-content /></div>
    }
  `,
})
class MyPopup {
  triggerText = input('');

  isOpen = signal(false);

  toggle() {
    this.isOpen.update((value) => !value);
  }
}
```

في هذه الحالة، يبدو أبسط harness للـ component على النحو التالي:

```ts
class MyPopupHarness extends ComponentHarness {
  static hostSelector = 'my-popup';
}
```

ومع أن الأصناف الفرعية من `ComponentHarness` لا تتطلب سوى الخاصية `hostSelector`، فإن معظم الـ harnesses ينبغي أن تنفّذ أيضًا دالة ثابتة باسم `with` لتوليد نسخ من `HarnessPredicate`. يتناول [قسم ترشيح الـ harnesses](guide/testing/using-component-harnesses#filtering-harnesses) هذا الأمر بمزيد من التفصيل.

## العثور على العناصر في الـ DOM الخاص بالـ component {#finding-elements-in-the-components-dom}

تمثل كل نسخة من صنف (class) فرعي من `ComponentHarness` نسخة معينة من الـ component المقابل. يمكنك الوصول إلى الـ host element للـ component عبر الدالة `host() ` من الصنف الأساسي `ComponentHarness`.

ويقدّم `ComponentHarness` أيضًا عدة دوال (function) لتحديد مواقع العناصر (element) داخل الـ DOM الخاص بالـ component. وهذه الدوال هي `locatorFor()` و`locatorForOptional()` و`locatorForAll()`. تنشئ هذه الدوال دوالَّ تعثر على العناصر، ولا تعثر على العناصر مباشرةً. ويحمي هذا الأسلوب من الـ caching لمراجع عناصر لم تعد محدَّثة. فمثلًا، عندما تُخفي كتلة `@if` عنصرًا ثم تُظهره، تكون النتيجة عنصر DOM جديدًا؛ واستخدام الدوال يضمن أن تشير الاختبارات دائمًا إلى الحالة (state) الحالية للـ DOM.

راجع [صفحة مرجع الـ API لـ ComponentHarness](/api/cdk/testing/ComponentHarness) للاطلاع على القائمة الكاملة وتفاصيل دوال `locatorFor` المختلفة.

على سبيل المثال، يمكن لمثال `MyPopupHarness` المذكور أعلاه أن يوفّر دوالّ للحصول على عنصر الـ trigger وعنصر المحتوى على النحو التالي:

```ts
class MyPopupHarness extends ComponentHarness {
  static hostSelector = 'my-popup';

  // Gets the trigger element
  getTriggerElement = this.locatorFor('button');

  // Gets the content element.
  getContentElement = this.locatorForOptional('.my-popup-content');
}
```

## التعامل مع نسخ `TestElement` {#working-with-testelement-instances}

`TestElement` هو تجريد صُمِّم ليعمل عبر بيئات اختبار مختلفة، مثل اختبارات الوحدة (unit test) وWebDriver وغيرها. عند استخدام الـ harnesses، ينبغي أن تُجري كل تفاعلات الـ DOM عبر هذه الواجهة (interface). أما الوسائل الأخرى للوصول إلى عناصر (element) DOM، مثل `document.querySelector()`، فلا تعمل في جميع بيئات الاختبار.

يحتوي `TestElement` على عدد من الدوال للتفاعل مع الـ DOM الأساسي، مثل `blur()` و`click()` و`getAttribute()` وغيرها. راجع [صفحة مرجع الـ API لـ TestElement](/api/cdk/testing/TestElement) للاطلاع على القائمة الكاملة للدوال.

لا تكشف نسخ `TestElement` لمستخدمي الـ harness إلا إذا كان العنصر مما يعرّفه مستهلك الـ component مباشرةً، مثل الـ host element للـ component. فكشف نسخ `TestElement` للعناصر الداخلية يدفع المستخدمين إلى الاعتماد على بنية الـ DOM الداخلية للـ component.

وبدلًا من ذلك، وفّر دوالّ أضيق تركيزًا للإجراءات المحددة التي قد يتخذها المستخدم النهائي أو للحالة (state) المعينة التي قد يلاحظها. فمثلًا، يمكن لـ `MyPopupHarness` من الأقسام السابقة أن يوفّر دوالّ مثل `toggle` و`isOpen`:

```ts
class MyPopupHarness extends ComponentHarness {
  static hostSelector = 'my-popup';

  protected getTriggerElement = this.locatorFor('button');
  protected getContentElement = this.locatorForOptional('.my-popup-content');

  /** Toggles the open state of the popup. */
  async toggle() {
    const trigger = await this.getTriggerElement();
    return trigger.click();
  }

  /** Checks if the popup us open. */
  async isOpen() {
    const content = await this.getContentElement();
    return !!content;
  }
}
```

## تحميل الـ harnesses للـ components الفرعية {#loading-harnesses-for-subcomponents}

كثيرًا ما تتألف الـ components الأكبر من components فرعية. ويمكنك أن تعكس هذه البنية في الـ component harness أيضًا. فلكل دالة من دوال `locatorFor` في `ComponentHarness` توقيع بديل يمكن استخدامه لتحديد مواقع الـ harnesses الفرعية بدلًا من العناصر (element).

راجع [صفحة مرجع الـ API لـ ComponentHarness](/api/cdk/testing/ComponentHarness) للاطلاع على القائمة الكاملة لدوال locatorFor المختلفة.

تأمّل مثلًا menu مبنيًا باستخدام الـ popup أعلاه:

```ts
@Directive({
  selector: 'my-menu-item',
})
class MyMenuItem {}

@Component({
  selector: 'my-menu',
  template: `
    <my-popup>
      <ng-content />
    </my-popup>
  `,
})
class MyMenu {
  triggerText = input('');

  items = contentChildren(MyMenuItem);
}
```

يمكن للـ harness الخاص بـ `MyMenu` حينئذٍ أن يستفيد من harnesses أخرى لـ `MyPopup` و`MyMenuItem`:

```ts
class MyMenuHarness extends ComponentHarness {
  static hostSelector = 'my-menu';

  protected getPopupHarness = this.locatorFor(MyPopupHarness);

  /** Gets the currently shown menu items (empty list if menu is closed). */
  getItems = this.locatorForAll(MyMenuItemHarness);

  /** Toggles open state of the menu. */
  async toggle() {
    const popupHarness = await this.getPopupHarness();
    return popupHarness.toggle();
  }
}

class MyMenuItemHarness extends ComponentHarness {
  static hostSelector = 'my-menu-item';
}
```

## ترشيح نسخ الـ harness باستخدام `HarnessPredicate` {#filtering-harness-instances-with-harnesspredicate}

عندما تحتوي صفحة على نسخ متعددة من component معين، قد ترغب في الترشيح بناءً على خاصية (property) ما في الـ component للحصول على نسخة معينة منه. فمثلًا، قد تريد زرًا بنص محدد، أو menu بمعرّف (ID) معين. ويمكن للصنف `HarnessPredicate` أن يلتقط معايير كهذه لصنف (class) فرعي من `ComponentHarness`. ومع أن كاتب الاختبار قادر على إنشاء نسخ `HarnessPredicate` يدويًا، فإن الأمر أسهل عندما يوفّر الصنف الفرعي من `ComponentHarness` دالة مساعدة لإنشاء المسندات (predicates) لعمليات الترشيح الشائعة.

ينبغي أن تنشئ دالة ثابتة `with()` في كل صنف فرعي من `ComponentHarness` تُرجع `HarnessPredicate` لذلك الصنف. ويتيح ذلك لكتّاب الاختبارات كتابة شيفرة سهلة الفهم، مثل `loader.getHarness(MyMenuHarness.with({selector: '#menu1'}))`. وإضافةً إلى خياري الـ selector والسلف القياسيين، ينبغي أن تضيف الدالة `with` أي خيارات أخرى منطقية للصنف الفرعي المعني.

أما الـ harnesses التي تحتاج إلى إضافة خيارات أخرى فينبغي أن توسّع الواجهة `BaseHarnessFilters` وتضيف خصائص اختيارية إضافية حسب الحاجة. ويوفّر `HarnessPredicate` عدة دوال مساعدة لإضافة الخيارات: `stringMatches()` و`addOption()` و`add()`. راجع [صفحة الـ API لـ HarnessPredicate](/api/cdk/testing/HarnessPredicate) للاطلاع على الوصف الكامل.

فعند التعامل مع menu مثلًا، من المفيد الترشيح بناءً على نص الـ trigger، وترشيح عناصر الـ menu بناءً على نصها:

```ts
interface MyMenuHarnessFilters extends BaseHarnessFilters {
  /** Filters based on the trigger text for the menu. */
  triggerText?: string | RegExp;
}

interface MyMenuItemHarnessFilters extends BaseHarnessFilters {
  /** Filters based on the text of the menu item. */
  text?: string | RegExp;
}

class MyMenuHarness extends ComponentHarness {
  static hostSelector = 'my-menu';

  /** Creates a `HarnessPredicate` used to locate a particular `MyMenuHarness`. */
  static with(options: MyMenuHarnessFilters): HarnessPredicate<MyMenuHarness> {
    return new HarnessPredicate(MyMenuHarness, options).addOption(
      'trigger text',
      options.triggerText,
      (harness, text) => HarnessPredicate.stringMatches(harness.getTriggerText(), text),
    );
  }

  protected getPopupHarness = this.locatorFor(MyPopupHarness);

  /** Gets the text of the menu trigger. */
  async getTriggerText(): Promise<string> {
    const popupHarness = await this.getPopupHarness();
    return popupHarness.getTriggerText();
  }
}

class MyMenuItemHarness extends ComponentHarness {
  static hostSelector = 'my-menu-item';

  /** Creates a `HarnessPredicate` used to locate a particular `MyMenuItemHarness`. */
  static with(options: MyMenuItemHarnessFilters): HarnessPredicate<MyMenuItemHarness> {
    return new HarnessPredicate(MyMenuItemHarness, options).addOption(
      'text',
      options.text,
      (harness, text) => HarnessPredicate.stringMatches(harness.getText(), text),
    );
  }

  /** Gets the text of the menu item. */
  async getText(): Promise<string> {
    const host = await this.host();
    return host.text();
  }
}
```

يمكنك تمرير `HarnessPredicate` بدلًا من صنف `ComponentHarness` إلى أي من الـ APIs في `HarnessLoader` أو `LocatorFactory` أو `ComponentHarness`. ويتيح ذلك لكتّاب الاختبارات استهداف نسخة معينة من الـ component بسهولة عند إنشاء نسخة من الـ harness. كما يتيح لمؤلف الـ harness الاستفادة من `HarnessPredicate` نفسه لتفعيل APIs أقوى في صنف الـ harness الخاص به. تأمّل مثلًا الدالة `getItems` في `MyMenuHarness` المعروضة أعلاه. إن إضافة API للترشيح تتيح لمستخدمي الـ harness البحث عن عناصر معينة في الـ menu:

```ts
class MyMenuHarness extends ComponentHarness {
  static hostSelector = 'my-menu';

  /** Gets a list of items in the menu, optionally filtered based on the given criteria. */
  async getItems(filters: MyMenuItemHarnessFilters = {}): Promise<MyMenuItemHarness[]> {
    const getFilteredItems = this.locatorForAll(MyMenuItemHarness.with(filters));
    return getFilteredItems();
  }
  ...
}
```

## إنشاء `HarnessLoader` للعناصر التي تستخدم الـ content projection {#creating-harnessloader-for-elements-that-use-content-projection}

تستقبل بعض الـ components محتوى إضافيًا وتعرضه داخل الـ template الخاص بها. راجع [دليل الـ content projection](guide/components/content-projection) لمزيد من المعلومات.

أضف نسخة من `HarnessLoader` محصورة النطاق في العنصر (element) الذي يحتوي على `<ng-content>` عند إنشاء harness لـ component يستخدم الـ content projection. ويتيح ذلك لمستخدم الـ harness تحميل harnesses إضافية لأي components مُرِّرت بوصفها محتوى. ويحتوي `ComponentHarness` على عدة دوال يمكن استخدامها لإنشاء نسخ HarnessLoader لحالات كهذه: `harnessLoaderFor()` و`harnessLoaderForOptional()` و`harnessLoaderForAll()`. راجع [صفحة مرجع الـ API لواجهة HarnessLoader](/api/cdk/testing/HarnessLoader) لمزيد من التفاصيل.

فمثلًا، يمكن لمثال `MyPopupHarness` المذكور أعلاه أن يوسّع `ContentContainerComponentHarness` لإضافة دعم تحميل الـ harnesses داخل `<ng-content>` الخاص بالـ component.

```ts
class MyPopupHarness extends ContentContainerComponentHarness<string> {
  static hostSelector = 'my-popup';
}
```

## الوصول إلى العناصر خارج الـ host element للـ component {#accessing-elements-outside-of-the-components-host-element}

قد يحتاج الـ component harness أحيانًا إلى الوصول إلى عناصر (element) خارج الـ host element للـ component المقابل له. فمثلًا، كثيرًا ما تُلحِق الشيفرة التي تعرض عنصرًا عائمًا أو popup عناصر DOM مباشرةً بجسم المستند، كما يفعل الـ service `Overlay` في Angular CDK.

وفي هذه الحالة، يوفّر `ComponentHarness` دالة يمكن استخدامها للحصول على `LocatorFactory` للـ root element في المستند. ويدعم `LocatorFactory` معظم الـ APIs نفسها التي يدعمها الصنف الأساسي `ComponentHarness`، ويمكن استخدامه بعدئذٍ للاستعلام بالنسبة إلى الـ root element للمستند.

تأمّل ما لو كان الـ component `MyPopup` أعلاه يستخدم الـ CDK overlay لمحتوى الـ popup، بدلًا من عنصر في الـ template الخاص به. في هذه الحالة، سيتعين على `MyPopupHarness` الوصول إلى عنصر المحتوى عبر الدالة `documentRootLocatorFactory()` التي تحصل على locator factory متجذّر في الـ root للمستند.

```ts
class MyPopupHarness extends ComponentHarness {
  static hostSelector = 'my-popup';

  /** Gets a `HarnessLoader` whose root element is the popup's content element. */
  async getHarnessLoaderForContent(): Promise<HarnessLoader> {
    const rootLocator = this.documentRootLocatorFactory();
    return rootLocator.harnessLoaderFor('my-popup-content');
  }
}
```

## انتظار المهام غير المتزامنة {#waiting-for-asynchronous-tasks}

تؤدي دوال `TestElement` تلقائيًا إلى تشغيل الـ change detection في Angular وانتظار المهام داخل `NgZone`. وفي معظم الحالات، لا يحتاج مؤلفو الـ harnesses إلى أي جهد خاص لانتظار المهام غير المتزامنة (asynchronous). ومع ذلك، هناك بعض الحالات الحدّية التي قد لا يكون فيها هذا كافيًا.

ففي بعض الظروف، قد تتطلب رسوم Angular المتحركة دورة ثانية من الـ change detection ثم استقرار `NgZone` قبل أن تُفرَّغ أحداث (event) الرسوم المتحركة بالكامل. وفي الحالات التي يلزم فيها ذلك، يوفّر `ComponentHarness` الدالة `forceStabilize()` التي يمكن استدعاؤها لإجراء الجولة الثانية.

يمكنك استخدام `NgZone.runOutsideAngular()` لجدولة المهام خارج NgZone. استدعِ الدالة `waitForTasksOutsideAngular()` على الـ harness المقابل إذا احتجت إلى انتظار المهام خارج `NgZone` صراحةً، لأن هذا لا يحدث تلقائيًا.
