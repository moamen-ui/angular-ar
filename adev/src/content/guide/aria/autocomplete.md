# الـ autocomplete

## نظرة عامة {#overview}

حقل إدخال يراعي إمكانية الوصول (accessibility) يصفّي الخيارات ويقترحها أثناء كتابة المستخدمين، فيساعدهم على العثور على القيم في قائمة واختيارها.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاستخدام {#usage}

يكون الـ autocomplete في أفضل حالاته عندما يحتاج المستخدمون إلى الاختيار من مجموعة كبيرة من الخيارات تكون الكتابة فيها أسرع من التمرير. فكّر في استخدام الـ autocomplete عندما:

- **تكون قائمة الخيارات طويلة** (أكثر من 20 عنصرًا) - الكتابة تضيّق الاختيارات أسرع من التمرير في قائمة منسدلة
- **يعرف المستخدمون ما يبحثون عنه** - يمكنهم كتابة جزء من القيمة المتوقعة (مثل اسم ولاية أو منتج أو اسم مستخدم)
- **تتبع الخيارات أنماطًا متوقعة** - يستطيع المستخدمون تخمين المطابقات الجزئية (مثل رموز البلدان أو نطاقات البريد الإلكتروني أو الفئات)
- **تكون السرعة مهمة** - تستفيد النماذج من الاختيار السريع دون تنقل مطوّل

تجنب الـ autocomplete عندما:

- تحتوي القائمة على أقل من 10 خيارات - توفر القائمة المنسدلة العادية أو مجموعة أزرار الاختيار رؤية أفضل
- يحتاج المستخدمون إلى استعراض الخيارات - إذا كان الاكتشاف مهمًا، فاعرض كل الخيارات منذ البداية
- تكون الخيارات غير مألوفة - لا يستطيع المستخدمون كتابة ما لا يعرفون بوجوده في القائمة

## الميزات {#features}

يوفر الـ autocomplete في Angular تنفيذًا لـ combobox يراعي إمكانية الوصول (accessibility) بالكامل، مع:

- **التنقل بلوحة المفاتيح** - تنقل بين الخيارات بمفاتيح الأسهم، واختر بمفتاح Enter، وأغلق بمفتاح Escape
- **دعم قارئات الشاشة** - سمات (attribute) ARIA مدمجة للتقنيات المساعدة
- **سلوك إبراز ديناميكي** - دعم مدمج لاقتراحات التحديد المضمّنة (inline)
- **تفاعلية (reactivity) قائمة على الـ signals** - إدارة حالة (state) تفاعلية باستخدام الـ signals في Angular
- **تكامل مع Popover API** - يستفيد من الـ Popover API الأصلي في HTML للحصول على أفضل تموضع
- **دعم النصوص ثنائية الاتجاه** - يتعامل تلقائيًا مع اللغات التي تُكتب من اليمين إلى اليسار (RTL)

## أمثلة {#examples}

### وضع التحديد التلقائي {#auto-select-mode}

يتوقع المستخدمون الذين يكتبون جزءًا من النص تأكيدًا فوريًا على أن ما أدخلوه يطابق خيارًا متاحًا. يحدّث وضع التحديد التلقائي قيمة حقل الإدخال لتطابق أول خيار مصفّى أثناء كتابة المستخدمين، مما يقلل عدد ضغطات المفاتيح اللازمة ويمنحهم تأكيدًا فوريًا بأن بحثهم يسير في الاتجاه الصحيح.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### وضع التحديد اليدوي {#manual-selection-mode}

يُبقي وضع التحديد اليدوي النص المكتوب دون تغيير أثناء تنقل المستخدمين في قائمة الاقتراحات، مما يمنع الالتباس الناتج عن التحديثات التلقائية. ولا يتغير حقل الإدخال إلا عندما يؤكد المستخدمون اختيارهم صراحةً بمفتاح Enter أو بالنقر.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/manual/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/manual/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/manual/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/manual/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/manual/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/manual/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/manual/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/manual/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/manual/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/manual/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/manual/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/manual/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### وضع الإبراز {#highlight-mode}

يتيح وضع الإبراز للمستخدم التنقل بين الخيارات بمفاتيح الأسهم دون تغيير قيمة حقل الإدخال أثناء استعراضه، إلى أن يختار صراحةً خيارًا جديدًا بمفتاح Enter أو بالنقر.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/highlight/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/highlight/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/highlight/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/highlight/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/highlight/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/highlight/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/highlight/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/highlight/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/highlight/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/highlight/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/highlight/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/highlight/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### التكامل مع Signal Forms {#signal-forms-integration}

يتكامل Angular Aria بسلاسة مع الـ API [Signal Forms](guide/forms/signals/overview) المعتمد على الـ signals. يمكنك تغليف حقول الإدخال المعقدة في components من نوع control مخصص قابلة لإعادة الاستخدام تنفّذ `FormValueControl`.

يوضح المثال التالي component لاختيار البلد ينفّذ `FormValueControl<string>`، ومربوطًا بالنموذج الأب (parent) باستخدام `[formField]`، ومحميًا بقواعد تحقق (validation) معرَّفة في الـ schema.

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/app.ts"/>
  <docs-code header="app.html" path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/app.html"/>
  <docs-code header="country-selector.ts" path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/country-selector.ts"/>
  <docs-code header="country-selector.html" path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/country-selector.html"/>
  <docs-code header="country-selector.css" path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/country-selector.css"/>
  <docs-code header="app.css" path="adev/src/content/examples/aria/autocomplete/src/signal-forms/app/app.css"/>
</docs-code-multifile>

## الاختبار {#testing}

يمكن اختبار نمط الـ autocomplete باستخدام مزيج من `ComboboxHarness` و`ListboxHarness` من `@angular/aria/combobox/testing` و`@angular/aria/listbox/testing`.
إليك مثالًا على كيفية استخدام الـ harnesses لاختبار component للـ autocomplete:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ComboboxHarness} from '@angular/aria/combobox/testing';
import {ListboxHarness} from '@angular/aria/listbox/testing';
import {MyAutocompleteComponent} from './my-autocomplete'; // Your component

describe('MyAutocompleteComponent', () => {
  let fixture: ComponentFixture<MyAutocompleteComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyAutocompleteComponent],
    });

    fixture = TestBed.createComponent(MyAutocompleteComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should filter options based on input', async () => {
    const combobox = await loader.getHarness(ComboboxHarness);

    // Type in the input to trigger filtering
    await combobox.setValue('ap');
    expect(await combobox.isOpen()).toBe(true);

    // Get the listbox harness from the popup
    const listbox = await combobox.getPopupWidget(ListboxHarness);
    const options = await listbox.getOptions();

    // Verify options are filtered (e.g., 'Apple', 'Apricot')
    expect(options.length).toBe(2);
    expect(await options[0].getText()).toBe('Apple');

    // Select the first option
    await options[0].click();

    // Verify the input value is updated and popup is closed
    expect(await combobox.isOpen()).toBe(false);
    expect(await combobox.getValue()).toBe('Apple');
  });
});
```

## مرجع الـ API {#api-reference}

للاطلاع على توثيق الـ API بالتفصيل، راجع مراجع الـ API التالية:

- [`Combobox`](/api/aria/combobox/Combobox)
- [`ComboboxPopup`](/api/aria/combobox/ComboboxPopup)
- [`ComboboxWidget`](/api/aria/combobox/ComboboxWidget)
- [`Listbox`](/api/aria/listbox/Listbox)
- [`Option`](/api/aria/listbox/Option)
