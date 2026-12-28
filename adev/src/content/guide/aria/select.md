# قائمة الاختيار (Select)

## نظرة عامة {#overview}

نمط (pattern) يجمع بين مربع التحرير والسرد (combobox) ومربع القائمة (listbox) لإنشاء قوائم منسدلة أحادية الاختيار تدعم التنقل بلوحة المفاتيح وقارئات الشاشة.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/icons/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/icons/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/icons/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/icons/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/icons/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/icons/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/icons/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/icons/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/icons/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/icons/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/icons/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/icons/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاستخدام {#usage}

يعمل نمط الاختيار على أفضل وجه عندما يحتاج المستخدمون إلى اختيار قيمة واحدة من مجموعة خيارات مألوفة.

فكّر في استخدام هذا النمط عندما:

- **تكون قائمة الخيارات ثابتة** (أقل من 20 عنصرًا) - يمكن للمستخدمين تصفحها بنظرة والاختيار دون تصفية
- **تكون الخيارات مألوفة** - يتعرف المستخدمون على الخيارات دون حاجة إلى البحث
- **تحتاج النماذج إلى حقول قياسية** - اختيار الدولة أو الولاية أو الفئة أو الحالة
- **يتعلق الأمر بالإعدادات** - قوائم منسدلة للتفضيلات أو الخيارات
- **تكون تسميات الخيارات واضحة** - لكل خيار اسم مميز يسهل تصفحه

تجنّب هذا النمط عندما:

- **تحتوي القائمة على أكثر من 20 عنصرًا** - استخدم [نمط الإكمال التلقائي](guide/aria/autocomplete) لتصفية أفضل
- **يحتاج المستخدمون إلى البحث في الخيارات** - يوفر [الإكمال التلقائي](guide/aria/autocomplete) إدخال النص والتصفية
- **يلزم الاختيار المتعدد** - استخدم [نمط الاختيار المتعدد](guide/aria/multiselect) بدلًا من ذلك
- **يكون عدد الخيارات قليلًا جدًا (2-3)** - توفر أزرار الاختيار (radio buttons) رؤية أفضل لجميع الخيارات

## الميزات {#features}

يجمع نمط الاختيار بين موجّهات (directives) [مربع التحرير والسرد](guide/aria/combobox) و[مربع القائمة](guide/aria/listbox) ليوفر قائمة منسدلة تدعم إمكانية الوصول بالكامل، مع:

- **التنقل بلوحة المفاتيح** - تنقّل بين الخيارات بمفاتيح الأسهم، واختر بمفتاح Enter، وأغلق بمفتاح Escape
- **دعم قارئات الشاشة** - سمات ARIA مدمجة للتقنيات المساعدة
- **عرض مخصص** - اعرض القيم المختارة مع أيقونات أو تنسيق أو محتوى غني
- **تفاعلية قائمة على الإشارات** - إدارة تفاعلية للحالة باستخدام إشارات Angular (signals)
- **تحديد ذكي للموضع** - يتولى CDK Overlay التعامل مع حواف نافذة العرض (viewport) والتمرير
- **دعم النص ثنائي الاتجاه** - يتعامل تلقائيًا مع اللغات المكتوبة من اليمين إلى اليسار (RTL)

## أمثلة {#examples}

### قائمة اختيار أساسية {#basic-select}

يحتاج المستخدمون إلى قائمة منسدلة قياسية للاختيار من قائمة قيم. يوفر مربع التحرير والسرد المقترن بمربع قائمة تجربة الاختيار المألوفة مع دعم كامل لإمكانية الوصول.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يُمنع إدخال النص بتطبيق الموجّه `ngCombobox` مباشرةً على عنصر مضيف غير تفاعلي (مثل `div` أو `button`) بدلًا من `<input>`. يتفاعل المستخدمون مع القائمة المنسدلة بمفاتيح الأسهم وEnter، تمامًا كما في عنصر select الأصلي.

### قائمة اختيار بعرض مخصص {#select-with-custom-display}

تحتاج الخيارات غالبًا إلى مؤشرات مرئية مثل الأيقونات أو الشارات لمساعدة المستخدمين على تمييز الخيارات بسرعة. تتيح القوالب المخصصة داخل الخيارات تنسيقًا غنيًا مع الحفاظ على إمكانية الوصول.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/icons/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/icons/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/icons/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/icons/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/icons/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/icons/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/icons/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/icons/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/icons/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/icons/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/icons/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/icons/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يعرض كل خيار أيقونة بجانب التسمية. تُحدَّث القيمة المختارة لتُظهر أيقونة الخيار المختار ونصه، مما يوفر استجابة مرئية واضحة.

### قائمة اختيار معطَّلة {#disabled-select}

يمكن تعطيل قوائم الاختيار لمنع تفاعل المستخدم عندما لا تتحقق شروط معينة في النموذج. توفر حالة التعطيل استجابة مرئية وتمنع التفاعل بلوحة المفاتيح.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/disabled/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/disabled/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/disabled/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/disabled/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/disabled/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/disabled/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/disabled/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/disabled/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/select/src/disabled/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/select/src/disabled/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/select/src/disabled/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/select/src/disabled/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

عند تعطيلها، تظهر قائمة الاختيار بمظهر معطَّل وتمنع كل تفاعل من المستخدم. تعلن قارئات الشاشة حالة التعطيل لمستخدمي التقنيات المساعدة.

## الاختبار {#testing}

يمكن اختبار نمط الاختيار باستخدام `ComboboxHarness` و`ListboxHarness` معًا من `@angular/aria/combobox/testing` و`@angular/aria/listbox/testing`.
فيما يلي مثال على كيفية استخدام أدوات تسخير الاختبار (harnesses) لاختبار مكوّن قائمة اختيار:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ComboboxHarness} from '@angular/aria/combobox/testing';
import {ListboxHarness} from '@angular/aria/listbox/testing';
import {MySelectComponent} from './my-select'; // Your component

describe('MySelectComponent', () => {
  let fixture: ComponentFixture<MySelectComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MySelectComponent],
    });

    fixture = TestBed.createComponent(MySelectComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should allow selecting an option', async () => {
    // Load the combobox harness (which acts as the select trigger)
    const select = await loader.getHarness(ComboboxHarness);

    // Verify it is closed initially
    expect(await select.isOpen()).toBe(false);

    // Open the dropdown
    await select.open();
    expect(await select.isOpen()).toBe(true);

    // Get the listbox harness from the popup
    const listbox = await select.getPopupWidget(ListboxHarness);
    const options = await listbox.getOptions();
    expect(options.length).toBe(3);

    // Click the second option
    await options[1].click();

    // Verify the dropdown closed and the value updated
    expect(await select.isOpen()).toBe(false);
    expect(await (await select.host()).text()).toContain('Option 2');
  });
});
```

## مرجع الواجهة البرمجية {#api-reference}

للاطلاع على توثيق الواجهة البرمجية بالتفصيل، راجع المراجع التالية:

- [`Combobox`](/api/aria/combobox/Combobox)
- [`ComboboxPopup`](/api/aria/combobox/ComboboxPopup)
- [`ComboboxWidget`](/api/aria/combobox/ComboboxWidget)
- [`Listbox`](/api/aria/listbox/Listbox)
- [`Option`](/api/aria/listbox/Option)

### تحديد الموضع {#positioning}

يتكامل نمط الاختيار مع [CDK Overlay](https://material.angular.dev/cdk/overlay/overview) لتحديد ذكي للموضع. استخدم `cdkConnectedOverlay` للتعامل تلقائيًا مع حواف نافذة العرض (viewport) والتمرير.
