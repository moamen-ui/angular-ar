# إنشاء أدوات تسخير الاختبار لمكوّناتك

## قبل أن تبدأ {#before-you-start}

TIP: يفترض هذا الدليل أنك قرأت بالفعل [دليل النظرة العامة على أدوات تسخير المكوّنات](guide/testing/component-harnesses-overview). اقرأه أولًا إذا كنت حديث العهد باستخدام أدوات تسخير المكوّنات.

### متى يكون إنشاء أداة تسخير الاختبار منطقيًا؟ {#when-does-creating-a-test-harness-make-sense}

يوصي فريق Angular بإنشاء أدوات تسخير اختبار (harness) للمكوّنات (components) المشتركة المستخدمة في أماكن كثيرة والتي فيها قدر من تفاعل المستخدم. وينطبق هذا في الغالب على مكتبات عناصر الواجهة وما شابهها من المكوّنات القابلة لإعادة الاستخدام. وتكون أدوات التسخير مفيدة في هذه الحالات لأنها توفّر لمستهلكي هذه المكوّنات المشتركة واجهة برمجية مدعومة جيدًا للتفاعل مع المكوّن. ويمكن للاختبارات التي تستخدم أدوات التسخير أن تتجنب الاعتماد على تفاصيل التنفيذ غير الموثوقة في هذه المكوّنات المشتركة، مثل بنية DOM ومستمعي أحداث بعينهم.

أما المكوّنات التي تظهر في مكان واحد فقط، كصفحة في تطبيق، فلا تقدّم أدوات التسخير فيها فائدة كبيرة. ففي هذه الحالات، يمكن لاختبارات المكوّن أن تعتمد بشكل معقول على تفاصيل تنفيذ هذا المكوّن، لأن الاختبارات والمكوّنات تُحدَّث في الوقت نفسه. ومع ذلك، تظل لأدوات التسخير بعض القيمة إذا كنت ستستخدم أداة التسخير في اختبارات الوحدة والاختبارات من طرف إلى طرف معًا.

### تثبيت CDK {#cdk-installation}

[مجموعة تطوير المكوّنات (CDK)](https://material.angular.dev/cdk/categories) هي مجموعة من اللبنات السلوكية الأساسية لبناء المكوّنات. ولاستخدام أدوات تسخير المكوّنات، ثبّت أولًا `@angular/cdk` من npm. يمكنك فعل ذلك من الطرفية باستخدام Angular CLI:

```shell
ng add @angular/cdk
```

## توسيع `ComponentHarness` {#extending-componentharness}

الصنف المجرّد `ComponentHarness` هو الصنف الأساسي لجميع أدوات تسخير المكوّنات. لإنشاء أداة تسخير مخصصة لمكوّن، وسّع `ComponentHarness` ونفّذ الخاصية الثابتة `hostSelector`.

تحدد الخاصية `hostSelector` العناصر في DOM التي تطابق هذا الصنف الفرعي من أداة التسخير. وفي معظم الحالات، ينبغي أن يكون `hostSelector` مطابقًا لمحدِّد (selector) الـ `Component` أو الـ `Directive` المقابل. تأمّل مثلًا هذا المكوّن البسيط للنافذة المنبثقة:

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

في هذه الحالة، تبدو أبسط أداة تسخير للمكوّن على النحو التالي:

```ts
class MyPopupHarness extends ComponentHarness {
  static hostSelector = 'my-popup';
}
```

ومع أن الأصناف الفرعية من `ComponentHarness` لا تتطلب سوى الخاصية `hostSelector`، فإن معظم أدوات التسخير ينبغي أن تنفّذ أيضًا دالة ثابتة باسم `with` لتوليد نسخ (instance) من `HarnessPredicate`. يتناول [قسم ترشيح أدوات التسخير](guide/testing/using-component-harnesses#filtering-harnesses) هذا الأمر بمزيد من التفصيل.

## العثور على العناصر في DOM الخاص بالمكوّن {#finding-elements-in-the-components-dom}

تمثل كل نسخة من صنف فرعي من `ComponentHarness` نسخة معينة من المكوّن المقابل. يمكنك الوصول إلى العنصر المضيف (host element) للمكوّن عبر الدالة `host() ` من الصنف الأساسي `ComponentHarness`.

ويقدّم `ComponentHarness` أيضًا عدة دوال لتحديد مواقع العناصر داخل DOM الخاص بالمكوّن. وهذه الدوال هي `locatorFor()` و`locatorForOptional()` و`locatorForAll()`. تنشئ هذه الدوال دوالَّ تعثر على العناصر، ولا تعثر على العناصر مباشرةً. ويحمي هذا الأسلوب من الاحتفاظ بمراجع لعناصر لم تعد محدَّثة. فمثلًا، عندما تُخفي كتلة `@if` عنصرًا ثم تُظهره، تكون النتيجة عنصر DOM جديدًا؛ واستخدام الدوال يضمن أن تشير الاختبارات دائمًا إلى الحالة الحالية لـ DOM.

راجع [صفحة مرجع الواجهة البرمجية لـ ComponentHarness](/api/cdk/testing/ComponentHarness) للاطلاع على القائمة الكاملة وتفاصيل دوال `locatorFor` المختلفة.

على سبيل المثال، يمكن لمثال `MyPopupHarness` المذكور أعلاه أن يوفّر دوالّ للحصول على عنصر المشغِّل وعنصر المحتوى على النحو التالي:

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

`TestElement` هو تجريد صُمِّم ليعمل عبر بيئات اختبار مختلفة (اختبارات الوحدة وWebDriver وغيرها). عند استخدام أدوات التسخير، ينبغي أن تُجري كل تفاعلات DOM عبر هذه الواجهة. أما الوسائل الأخرى للوصول إلى عناصر DOM، مثل `document.querySelector()`، فلا تعمل في جميع بيئات الاختبار.

يحتوي `TestElement` على عدد من الدوال للتفاعل مع DOM الأساسي، مثل `blur()` و`click()` و`getAttribute()` وغيرها. راجع [صفحة مرجع الواجهة البرمجية لـ TestElement](/api/cdk/testing/TestElement) للاطلاع على القائمة الكاملة للدوال.

لا تكشف نسخ `TestElement` لمستخدمي أداة التسخير إلا إذا كان العنصر مما يعرّفه مستهلك المكوّن مباشرةً، مثل العنصر المضيف للمكوّن. فكشف نسخ `TestElement` للعناصر الداخلية يدفع المستخدمين إلى الاعتماد على بنية DOM الداخلية للمكوّن.

وبدلًا من ذلك، وفّر دوالّ أضيق تركيزًا للإجراءات المحددة التي قد يتخذها المستخدم النهائي أو للحالة المعينة التي قد يلاحظها. فمثلًا، يمكن لـ `MyPopupHarness` من الأقسام السابقة أن يوفّر دوالّ مثل `toggle` و`isOpen`:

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

## تحميل أدوات التسخير للمكوّنات الفرعية {#loading-harnesses-for-subcomponents}

كثيرًا ما تتألف المكوّنات الأكبر من مكوّنات فرعية. ويمكنك أن تعكس هذه البنية في أداة تسخير المكوّن أيضًا. فلكل دالة من دوال `locatorFor` في `ComponentHarness` توقيع بديل يمكن استخدامه لتحديد مواقع أدوات التسخير الفرعية بدلًا من العناصر.

راجع [صفحة مرجع الواجهة البرمجية لـ ComponentHarness](/api/cdk/testing/ComponentHarness) للاطلاع على القائمة الكاملة لدوال locatorFor المختلفة.

تأمّل مثلًا قائمة مبنية باستخدام النافذة المنبثقة أعلاه:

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

يمكن لأداة تسخير `MyMenu` حينئذٍ أن تستفيد من أدوات تسخير أخرى لـ `MyPopup` و`MyMenuItem`:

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

## ترشيح نسخ أداة التسخير باستخدام `HarnessPredicate` {#filtering-harness-instances-with-harnesspredicate}

عندما تحتوي صفحة على نسخ متعددة من مكوّن معين، قد ترغب في الترشيح بناءً على خاصية ما في المكوّن للحصول على نسخة معينة منه. فمثلًا، قد تريد زرًا بنص محدد، أو قائمة بمعرّف (ID) معين. ويمكن للصنف `HarnessPredicate` أن يلتقط معايير كهذه لصنف فرعي من `ComponentHarness`. ومع أن كاتب الاختبار قادر على إنشاء نسخ `HarnessPredicate` يدويًا، فإن الأمر أسهل عندما يوفّر الصنف الفرعي من `ComponentHarness` دالة مساعدة لإنشاء المسندات (predicates) لعمليات الترشيح الشائعة.

ينبغي أن تنشئ دالة ثابتة `with()` في كل صنف فرعي من `ComponentHarness` تُرجع `HarnessPredicate` لذلك الصنف. ويتيح ذلك لكتّاب الاختبارات كتابة شيفرة سهلة الفهم، مثل `loader.getHarness(MyMenuHarness.with({selector: '#menu1'}))`. وإضافةً إلى خياري المحدِّد والسلف القياسيين، ينبغي أن تضيف الدالة `with` أي خيارات أخرى منطقية للصنف الفرعي المعني.

أما أدوات التسخير التي تحتاج إلى إضافة خيارات أخرى فينبغي أن توسّع الواجهة `BaseHarnessFilters` وتضيف خصائص اختيارية إضافية حسب الحاجة. ويوفّر `HarnessPredicate` عدة دوال مساعدة لإضافة الخيارات: `stringMatches()` و`addOption()` و`add()`. راجع [صفحة API لـ HarnessPredicate](/api/cdk/testing/HarnessPredicate) للاطلاع على الوصف الكامل.

فعند التعامل مع قائمة مثلًا، من المفيد الترشيح بناءً على نص المشغِّل، وترشيح عناصر القائمة بناءً على نصها:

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

يمكنك تمرير `HarnessPredicate` بدلًا من صنف `ComponentHarness` إلى أي من واجهات برمجية في `HarnessLoader` أو `LocatorFactory` أو `ComponentHarness`. ويتيح ذلك لكتّاب الاختبارات استهداف نسخة معينة من المكوّن بسهولة عند إنشاء نسخة من أداة التسخير. كما يتيح لمؤلف أداة التسخير الاستفادة من `HarnessPredicate` نفسه لتفعيل واجهات برمجية أقوى في صنف أداة التسخير الخاص به. تأمّل مثلًا الدالة `getItems` في `MyMenuHarness` المعروضة أعلاه. إن إضافة واجهة برمجية للترشيح تتيح لمستخدمي أداة التسخير البحث عن عناصر قائمة معينة:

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

## إنشاء `HarnessLoader` للعناصر التي تستخدم إسقاط المحتوى {#creating-harnessloader-for-elements-that-use-content-projection}

تُسقِط بعض المكوّنات محتوى إضافيًا داخل قالب المكوّن. راجع [دليل إسقاط المحتوى (content projection)](guide/components/content-projection) لمزيد من المعلومات.

أضف نسخة من `HarnessLoader` محصورة النطاق في العنصر الذي يحتوي على `<ng-content>` عند إنشاء أداة تسخير لمكوّن يستخدم إسقاط المحتوى. ويتيح ذلك لمستخدم أداة التسخير تحميل أدوات تسخير إضافية لأي مكوّنات مُرِّرت بوصفها محتوى. ويحتوي `ComponentHarness` على عدة دوال يمكن استخدامها لإنشاء نسخ HarnessLoader لحالات كهذه: `harnessLoaderFor()` و`harnessLoaderForOptional()` و`harnessLoaderForAll()`. راجع [صفحة مرجع الواجهة البرمجية لواجهة HarnessLoader](/api/cdk/testing/HarnessLoader) لمزيد من التفاصيل.

فمثلًا، يمكن لمثال `MyPopupHarness` المذكور أعلاه أن يوسّع `ContentContainerComponentHarness` لإضافة دعم تحميل أدوات التسخير داخل `<ng-content>` الخاص بالمكوّن.

```ts
class MyPopupHarness extends ContentContainerComponentHarness<string> {
  static hostSelector = 'my-popup';
}
```

## الوصول إلى العناصر خارج العنصر المضيف للمكوّن {#accessing-elements-outside-of-the-components-host-element}

قد تحتاج أداة تسخير المكوّن أحيانًا إلى الوصول إلى عناصر خارج العنصر المضيف للمكوّن المقابل لها. فمثلًا، كثيرًا ما تُلحِق الشيفرة التي تعرض عنصرًا عائمًا أو نافذة منبثقة عناصر DOM مباشرةً بجسم المستند، كما تفعل خدمة `Overlay` في Angular CDK.

وفي هذه الحالة، يوفّر `ComponentHarness` دالة يمكن استخدامها للحصول على `LocatorFactory` للعنصر الجذر في المستند. ويدعم `LocatorFactory` معظم واجهات برمجية نفسها التي يدعمها الصنف الأساسي `ComponentHarness`، ويمكن استخدامه بعدئذٍ للاستعلام بالنسبة إلى العنصر الجذر للمستند.

تأمّل ما لو كان المكوّن `MyPopup` أعلاه يستخدم تراكب CDK لمحتوى النافذة المنبثقة، بدلًا من عنصر في قالبه الخاص. في هذه الحالة، سيتعين على `MyPopupHarness` الوصول إلى عنصر المحتوى عبر الدالة `documentRootLocatorFactory()` التي تحصل على مصنع محدِّدات مواقع متجذّر في جذر المستند.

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

تؤدي دوال `TestElement` تلقائيًا إلى تشغيل كشف التغييرات (change detection) في Angular وانتظار المهام داخل `NgZone`. وفي معظم الحالات، لا يحتاج مؤلفو أدوات التسخير إلى أي جهد خاص لانتظار المهام غير المتزامنة. ومع ذلك، هناك بعض الحالات الحدّية التي قد لا يكون فيها هذا كافيًا.

ففي بعض الظروف، قد تتطلب رسوم Angular المتحركة دورة ثانية من كشف التغييرات ثم استقرار `NgZone` قبل أن تُفرَّغ أحداث الرسوم المتحركة بالكامل. وفي الحالات التي يلزم فيها ذلك، يوفّر `ComponentHarness` الدالة `forceStabilize()` التي يمكن استدعاؤها لإجراء الجولة الثانية.

يمكنك استخدام `NgZone.runOutsideAngular()` لجدولة المهام خارج NgZone. استدعِ الدالة `waitForTasksOutsideAngular()` على أداة التسخير المقابلة إذا احتجت إلى انتظار المهام خارج `NgZone` صراحةً، لأن هذا لا يحدث تلقائيًا.
