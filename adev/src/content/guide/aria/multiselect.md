# الاختيار المتعدد (Multiselect)

## نظرة عامة {#overview}

يجمع نمط الاختيار المتعدد بين مشغِّل combobox للقراءة فقط ونافذة منبثقة تحوي listbox متعدد الاختيار، لإنشاء قوائم منسدلة للاختيار المتعدد تراعي إمكانية الوصول (accessibility) بدرجة عالية، مع دعم التنقل بلوحة المفاتيح وقارئات الشاشة.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/icons/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/icons/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/icons/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/icons/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاستخدام {#usage}

يكون نمط الاختيار المتعدد في أفضل حالاته عندما يحتاج المستخدمون إلى اختيار عدة عناصر مترابطة من مجموعة خيارات مألوفة.

فكّر في استخدام هذا النمط عندما:

- **يحتاج المستخدمون إلى اختيارات متعددة** - وسوم أو فئات أو مرشِّحات أو تسميات تنطبق فيها اختيارات متعددة
- **تكون قائمة الخيارات ثابتة** (أقل من 20 عنصرًا) - يستطيع المستخدمون استعراض الخيارات دون بحث
- **تُجري تصفية للمحتوى** - يمكن أن تكون عدة معايير فعّالة في الوقت نفسه
- **تُسند سمات** - تسميات أو أذونات أو ميزات يكون فيها تعدد القيم منطقيًا
- **تكون الاختيارات مترابطة** - خيارات تعمل معًا منطقيًا (مثل اختيار عدة أعضاء في فريق)

تجنب هذا النمط عندما:

- **تكون هناك حاجة إلى اختيار واحد فقط** - استخدم [نمط Select](guide/aria/select) للقوائم المنسدلة الأبسط ذات الاختيار الواحد
- **تحتوي القائمة على أكثر من 20 عنصرًا ويلزم البحث** - استخدم [نمط Autocomplete](guide/aria/autocomplete) مع إمكانية الاختيار المتعدد
- **يُتوقع اختيار معظم الخيارات أو كلها** - يوفر نمط قائمة التحقق رؤية أفضل
- **تكون الاختيارات خيارات ثنائية مستقلة** - مربعات الاختيار المنفردة تعبّر عن الاختيارات بوضوح أكبر

## الميزات {#features}

يجمع نمط الاختيار المتعدد بين موجّهات (directives) [Combobox](guide/aria/combobox) و[Listbox](guide/aria/listbox) لتوفير قائمة منسدلة تراعي إمكانية الوصول بالكامل، مع:

- **التنقل بلوحة المفاتيح** - تنقل بين الخيارات بمفاتيح الأسهم، وبدّل التحديد بمفتاح Space، وأغلق بمفتاح Escape
- **دعم قارئات الشاشة** - سمات ARIA مدمجة، ومنها aria-multiselectable
- **عرض عدد الاختيارات** - يعرض نمطًا موجزًا من الشكل "Item + 2 more" عند تعدد الاختيارات
- **تفاعلية قائمة على الإشارات** - إدارة حالة تفاعلية باستخدام إشارات (signals) Angular
- **تموضع ذكي** - يتولى CDK Overlay التعامل مع حواف نافذة العرض (viewport) والتمرير
- **اختيار مستمر** - تظل الخيارات المحددة ظاهرة مع علامات الصح بعد التحديد

## أمثلة {#examples}

### اختيار متعدد أساسي {#basic-multiselect}

يحتاج المستخدمون إلى اختيار عدة عناصر من قائمة خيارات. يوفر combobox للقراءة فقط مقترنًا بـ listbox مفعّل فيه الاختيار المتعدد وظيفة اختيار متعدد مألوفة مع دعم كامل لإمكانية الوصول.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

تفعّل السمة `multi` على `ngListbox` الاختيار المتعدد. اضغط Space لتبديل تحديد الخيارات، وتبقى النافذة المنبثقة مفتوحة لاختيارات إضافية. ويُظهر العرض أول عنصر محدد مع عدد الاختيارات الأخرى.

### اختيار متعدد بعرض مخصص {#multiselect-with-custom-display}

تحتاج الخيارات غالبًا إلى مؤشرات بصرية مثل الأيقونات أو الألوان لمساعدة المستخدمين على التعرف على الاختيارات. تتيح القوالب المخصصة داخل الخيارات تنسيقًا غنيًا، بينما تُظهر قيمة العرض ملخصًا موجزًا.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/icons/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/icons/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/icons/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/icons/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/icons/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/icons/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يعرض كل خيار أيقونة إلى جانب تسميته. وتُحدَّث قيمة العرض لإظهار أيقونة أول اختيار ونصه، متبوعين بعدد الاختيارات الإضافية. وتُظهر الخيارات المحددة علامة صح لتوفير استجابة بصرية واضحة.

### اختيار متحكَّم فيه {#controlled-selection}

تحتاج النماذج أحيانًا إلى تقييد عدد الاختيارات أو التحقق من اختيارات المستخدم. يتيح التحكم البرمجي في التحديد تطبيق هذه القيود مع الحفاظ على إمكانية الوصول.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/limited/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/limited/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/limited/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/limited/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/limited/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/limited/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/limited/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/limited/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/multiselect/src/limited/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/multiselect/src/limited/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/multiselect/src/limited/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/multiselect/src/limited/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

يقيّد هذا المثال الاختيارات بعنصرين. وعند بلوغ الحد تُعطَّل الخيارات غير المحددة لمنع المزيد من الاختيارات، ويُحدَّث عرض combobox ليعكس ما اختير.

## الاختبار {#testing}

يمكن اختبار نمط الاختيار المتعدد باستخدام مزيج من `ComboboxHarness` و`ListboxHarness` من `@angular/aria/combobox/testing` و`@angular/aria/listbox/testing`.
إليك مثالًا على كيفية استخدام أدوات تسخير الاختبار (harnesses) لاختبار مكوّن (component) للاختيار المتعدد:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ComboboxHarness} from '@angular/aria/combobox/testing';
import {ListboxHarness} from '@angular/aria/listbox/testing';
import {MyMultiselectComponent} from './my-multiselect'; // Your component

describe('MyMultiselectComponent', () => {
  let fixture: ComponentFixture<MyMultiselectComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyMultiselectComponent],
    });

    fixture = TestBed.createComponent(MyMultiselectComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should allow selecting multiple options', async () => {
    const select = await loader.getHarness(ComboboxHarness);

    // Open the dropdown
    await select.open();

    // Get the listbox harness from the popup
    const listbox = await select.getPopupWidget(ListboxHarness);
    expect(await listbox.isMulti()).toBe(true);

    const options = await listbox.getOptions();

    // Select first and second options
    await options[0].click();
    await options[1].click();

    // Verify both options are selected
    expect(await options[0].isSelected()).toBe(true);
    expect(await options[1].isSelected()).toBe(true);

    // Close the dropdown
    await select.close();

    // Verify value is updated (e.g., comma separated list or count)
    expect(await (await select.host()).text()).toContain('Option 1, Option 2');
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
