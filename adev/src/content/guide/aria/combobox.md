# الـ combobox

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" title="نمط الـ combobox في ARIA"/>
  <docs-pill href="/api?query=combobox#angular_aria_combobox" title="مرجع الـ API الخاص بالـ combobox"/>
</docs-pill-row>

## نظرة عامة {#overview}

ينسّق هذا الـ directive بين عنصر (element) trigger (مثل حقل إدخال نصي أو زر أو `div`) وpopup، ويمثل الـ directive الأولي لأنماط autocomplete وselect وmultiselect.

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

## الاستخدام {#usage}

الـ combobox هو الـ directive الأولي الذي ينسّق بين عنصر (element) trigger تفاعلي (مثل حقل إدخال نصي أو زر أو `div`) وpopup. ويوفر الأساس لأنماط autocomplete وselect وmultiselect. فكّر في استخدام الـ combobox مباشرة عند:

- **بناء أنماط إكمال تلقائي مخصصة** - إنشاء سلوك متخصص للتصفية أو الاقتراحات
- **إنشاء components اختيار مخصصة** - تطوير قوائم منسدلة ذات متطلبات فريدة
- **التنسيق بين حقل الإدخال والـ popup** - إقران الإدخال النصي بمحتوى listbox أو tree أو dialog
- **تنفيذ تصفية مخصصة** - تصفية الخيارات المطابقة وتنسيقها في شيفرتك الخاصة

استخدم الأنماط الموثقة بدلًا منه عندما:

- تكون هناك حاجة إلى إكمال تلقائي قياسي مع تصفية - راجع [نمط Autocomplete](guide/aria/autocomplete) للاطلاع على أمثلة جاهزة للاستخدام
- تكون هناك حاجة إلى قوائم منسدلة ذات اختيار واحد - راجع [نمط Select](guide/aria/select) للاطلاع على تنفيذ كامل للقائمة المنسدلة
- تكون هناك حاجة إلى قوائم منسدلة ذات اختيار متعدد - راجع [نمط Multiselect](guide/aria/multiselect) للاختيار المتعدد بعرض موجز

NOTE: تعرض أدلة [Autocomplete](guide/aria/autocomplete) و[Select](guide/aria/select) و[Multiselect](guide/aria/multiselect) أنماطًا موثقة تجمع هذا الـ directive مع [Listbox](guide/aria/listbox) لحالات استخدام محددة.

## الميزات {#features}

يوفر الـ combobox في Angular نظام تنسيق بين حقل الإدخال والـ popup يراعي إمكانية الوصول (accessibility) بالكامل، مع:

- **عنصر (element) trigger مع popup** - ينسّق بين عنصر trigger ومحتوى الـ popup
- **تنسيق مرن** - يتكامل بسلاسة مع التخطيطات القياسية (listbox أو tree أو grid أو dialog)
- **التنقل بلوحة المفاتيح** - معالجة مفاتيح الأسهم وEnter وEscape
- **دعم قارئات الشاشة** - سمات (attribute) ARIA مدمجة، ومنها role="combobox" وaria-expanded
- **إدارة الـ popup** - إظهار وإخفاء تلقائيان بناءً على تفاعل المستخدم
- **تفاعلية (reactivity) قائمة على الـ signals** - إدارة حالة (state) تفاعلية باستخدام الـ signals في Angular

## أمثلة {#examples}

### الـ autocomplete {#autocomplete}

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

تُدار التصفية في شيفرتك الخاصة بتحديث signal يصفّي قائمة الخيارات بشكل تفاعلي (reactive). ويتنقل المستخدمون بمفاتيح الأسهم ويختارون بمفتاح Enter أو بالنقر. يمنحك ذلك تحكمًا كاملًا وأقصى قدر من المرونة لمنطق الاختيار المخصص. راجع [دليل Autocomplete](guide/aria/autocomplete) للاطلاع على أنماط التصفية وأمثلتها الكاملة.

### وضع القراءة فقط {#readonly-mode}

نمط يجمع بين الـ combobox للقراءة فقط والـ listbox لإنشاء قوائم منسدلة ذات اختيار واحد مع التنقل بلوحة المفاتيح ودعم قارئات الشاشة.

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

يمكن فتح قائمة منسدلة دون إدخال نصي باستخدام زر بوصفه الـ host trigger، أو بتطبيق سمة `readonly` الأصلية في HTML على حقل الإدخال الذي يؤدي دور الـ trigger. ويُفتح الـ popup عند النقر أو بمفاتيح الأسهم.

يوفر هذا الإعداد الأساس لنمطَي [Select](guide/aria/select) و[Multiselect](guide/aria/multiselect). راجع هذين الدليلين للاطلاع على تنفيذ كامل للقوائم المنسدلة مع الـ triggers وتحديد موضع الـ overlay.

### الـ grid لمنتقي التاريخ {#datepicker-grid}

يمكن للـ combobox أن ينسّق مع grid ثنائي الأبعاد لإنشاء منتقيات تاريخ تراعي إمكانية الوصول (accessibility). ويتنقل المستخدمون بين التواريخ داخل جدول الـ grid للتقويم بمفاتيح الأسهم الاتجاهية، ويؤكدون الاختيار بالنقر أو بمفتاح Enter أو Spacebar.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/combobox/src/datepicker/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/combobox/src/datepicker/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/combobox/src/datepicker/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/combobox/src/datepicker/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/combobox/src/datepicker/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/combobox/src/datepicker/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/combobox/src/datepicker/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/combobox/src/datepicker/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/combobox/src/datepicker/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/combobox/src/datepicker/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/combobox/src/datepicker/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/combobox/src/datepicker/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

### الـ popup على شكل dialog {#dialog-popup}

تجمع الـ popups من نوع dialog بين الـ combobox trigger وتخطيطات الـ dialog القياسية ومصائد التركيز (focus traps) (مثل `cdkTrapFocus` من CDK). استخدم الـ popups من نوع dialog عندما يتطلب الـ overlay سلوك النافذة الحاجبة (modal) أو تفاعلًا مع الخلفية.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/combobox/src/dialog/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/combobox/src/dialog/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/combobox/src/dialog/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/combobox/src/dialog/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/combobox/src/dialog/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/combobox/src/dialog/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/combobox/src/dialog/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/combobox/src/dialog/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/combobox/src/dialog/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/combobox/src/dialog/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/combobox/src/dialog/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/combobox/src/dialog/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاختبار {#testing}

يوفر Angular Aria أداة `ComboboxHarness` لاختبار الـ components التي تستخدم الـ combobox.
إليك مثالًا على كيفية استخدام الـ harness في اختبار الـ component:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ComboboxHarness} from '@angular/aria/combobox/testing';
import {MyComboboxComponent} from './my-combobox'; // Your component

describe('MyComboboxComponent', () => {
  let fixture: ComponentFixture<MyComboboxComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyComboboxComponent],
    });

    fixture = TestBed.createComponent(MyComboboxComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should allow opening and closing the popup', async () => {
    const combobox = await loader.getHarness(ComboboxHarness);

    // Verify initial state
    expect(await combobox.isOpen()).toBe(false);

    // Open the popup
    await combobox.open();
    expect(await combobox.isOpen()).toBe(true);

    // Close the popup
    await combobox.close();
    expect(await combobox.isOpen()).toBe(false);
  });
});
```

## مرجع الـ API {#api-reference}

للاطلاع على توثيق الـ API بالتفصيل، راجع مراجع الـ API التالية:

- [`Combobox`](/api/aria/combobox/Combobox)
- [`ComboboxPopup`](/api/aria/combobox/ComboboxPopup)
- [`ComboboxWidget`](/api/aria/combobox/ComboboxWidget)

### أنماط وdirectives ذات صلة {#related-patterns-and-directives}

الـ combobox هو الـ directive الأولي للأنماط الموثقة التالية:

- [Autocomplete](guide/aria/autocomplete) - نمط التصفية والاقتراحات (ينسّق بين الكتابة في حقل الإدخال وقائمة الخيارات)
- [Select](guide/aria/select) - نمط القائمة المنسدلة ذات الاختيار الواحد (يُطبَّق مباشرة على أزرار trigger غير قابلة للتحرير)
- [Multiselect](guide/aria/multiselect) - نمط الاختيار المتعدد (يُطبَّق على triggers غير قابلة للتحرير مع Listbox مفعّل فيه الاختيار المتعدد)

يقترن الـ combobox عادةً بما يلي:

- [Listbox](guide/aria/listbox) - أكثر محتويات الـ popup شيوعًا
- [Tree](guide/aria/tree) - محتوى هرمي للـ popup (راجع دليل Tree للاطلاع على أمثلة)
