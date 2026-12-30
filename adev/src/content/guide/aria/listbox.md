# الـ listbox

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/listbox/" title="نمط الـ listbox"/>
  <docs-pill href="/api?query=listbox#angular_aria_listbox" title="مرجع الـ API للـ listbox"/>
</docs-pill-row>

## نظرة عامة {#overview}

الـ directive الذي يعرض قائمة خيارات يختار منها المستخدمون، ويدعم التنقل بلوحة المفاتيح والاختيار الفردي أو المتعدد وقارئات الشاشة.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/listbox/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/listbox/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/listbox/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

## الاستخدام {#usage}

الـ listbox هو directive أساسي تستخدمه أنماط [Select](guide/aria/select) و[Multiselect](guide/aria/multiselect) و[Autocomplete](guide/aria/autocomplete). لمعظم احتياجات القوائم المنسدلة، استخدم تلك الأنماط الموثقة بدلًا منه.

فكّر في استخدام الـ listbox مباشرة عند:

- **بناء components مخصصة للاختيار** - إنشاء واجهات (interface) متخصصة بسلوك محدد
- **قوائم الاختيار الظاهرة** - عرض العناصر القابلة للتحديد مباشرة على الصفحة (لا في قوائم منسدلة)
- **أنماط التكامل المخصصة** - التكامل مع متطلبات فريدة للـ popups أو التخطيط

تجنب الـ listbox عندما:

- **تكون هناك حاجة إلى قوائم تنقل** - استخدم الـ directive [Menu](guide/aria/menu) للإجراءات والأوامر

## الميزات {#features}

يوفر الـ listbox في Angular تنفيذًا للقائمة يراعي إمكانية الوصول (accessibility) بالكامل، ويشمل:

- **التنقل بلوحة المفاتيح** - تنقل بين الخيارات بمفاتيح الأسهم، واختر بمفتاح Enter أو Space
- **دعم قارئات الشاشة** - سمات (attribute) ARIA مدمجة، ومنها role="listbox"
- **الاختيار الفردي أو المتعدد** - تتحكم السمة `multi` في وضع الاختيار
- **أفقي أو عمودي** - السمة `orientation` لتحديد اتجاه التخطيط
- **البحث أثناء الكتابة** - اكتب أحرفًا للانتقال إلى الخيارات المطابقة
- **تفاعلية (reactivity) قائمة على الـ signals** - إدارة حالة (state) تفاعلية باستخدام الـ signals في Angular

## أمثلة {#examples}

### الـ listbox الأساسي {#basic-listbox}

تحتاج التطبيقات أحيانًا إلى قوائم قابلة للتحديد تظهر مباشرة على الصفحة بدلًا من أن تكون مخفية في قائمة منسدلة. يوفر الـ listbox المستقل التنقل بلوحة المفاتيح والتحديد لواجهات (interface) القوائم الظاهرة هذه.

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/basic/app/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/basic/app/app.ts" />
  <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/basic/app/app.html" />
</docs-code-multifile>

يوفر الـ model signal المسمى `value` الـ two-way binding مع العناصر المحددة. مع `selectionMode="explicit"`، يضغط المستخدمون على Space أو Enter لاختيار الخيارات. لأنماط القوائم المنسدلة التي تجمع الـ listbox مع combobox وتموضع الـ overlay، راجع نمط [Select](guide/aria/select).

### الـ listbox الأفقي {#horizontal-listbox}

يكون العرض الأفقي أنسب للقوائم أحيانًا، كما في الواجهات (interface) الشبيهة بالـ toolbars أو الاختيارات على نمط الـ tabs. تغيّر السمة `orientation` كلًا من التخطيط واتجاه التنقل بلوحة المفاتيح.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/horizontal/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/horizontal/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/horizontal/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/listbox/src/horizontal/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/horizontal/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/horizontal/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/horizontal/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/listbox/src/horizontal/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/horizontal/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/horizontal/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/horizontal/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/listbox/src/horizontal/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

مع `orientation="horizontal"`، يُستخدم مفتاحا السهمين الأيسر والأيمن للتنقل بين الخيارات بدلًا من مفتاحي السهمين لأعلى ولأسفل. يتعامل الـ listbox تلقائيًا مع اللغات المكتوبة من اليمين إلى اليسار (RTL) بعكس اتجاه التنقل.

### أوضاع التحديد {#selection-modes}

يدعم الـ listbox وضعين للتحديد يتحكمان في توقيت تحديد العناصر.

يحدد الوضع `'follow'` العنصر الذي عليه التركيز تلقائيًا، مما يوفر تفاعلًا أسرع عندما يتغير التحديد كثيرًا. أما الوضع `'explicit'` فيتطلب الضغط على Space أو Enter لتأكيد التحديد، مما يمنع التغييرات غير المقصودة أثناء التنقل. تستخدم أنماط القوائم المنسدلة عادةً الوضع `'follow'` للاختيار الفردي.

#### الصريح {#explicit}

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/modes/app/explicit/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/modes/app/explicit/app.ts" />
  <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/modes/app/explicit/app.html" />
</docs-code-multifile>

#### التابع {#follow}

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/listbox/src/modes/app/follow/app.ts">
  <docs-code header="app.ts" path="adev/src/content/examples/aria/listbox/src/modes/app/follow/app.ts" />
  <docs-code header="app.html" path="adev/src/content/examples/aria/listbox/src/modes/app/follow/app.html" />
</docs-code-multifile>

| الوضع        | الوصف                                                                                   |
| ------------ | --------------------------------------------------------------------------------------- |
| `'follow'`   | يحدد العنصر الذي عليه التركيز تلقائيًا، مما يوفر تفاعلًا أسرع عندما يتغير التحديد كثيرًا |
| `'explicit'` | يتطلب الضغط على Space أو Enter لتأكيد التحديد، مما يمنع التغييرات غير المقصودة أثناء التنقل |

TIP: تستخدم أنماط القوائم المنسدلة عادةً الوضع `'follow'` للاختيار الفردي.

## الاختبار {#testing}

يوفر Angular Aria الـ component harnesses لاختبار الـ components الخاصة بالـ listbox.
إليك مثالًا على كيفية استخدام الـ harnesses في اختبار الـ component:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {ListboxHarness} from '@angular/aria/listbox/testing';
import {MyListboxComponent} from './my-listbox'; // Your component

describe('MyListboxComponent', () => {
  let fixture: ComponentFixture<MyListboxComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyListboxComponent],
    });

    fixture = TestBed.createComponent(MyListboxComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should allow selecting options', async () => {
    const listbox = await loader.getHarness(ListboxHarness);

    // Verify listbox properties
    expect(await listbox.isMulti()).toBe(true);

    // Get all options
    const options = await listbox.getOptions();
    expect(options.length).toBe(2);

    // Click an option
    await options[0].click();

    // Verify option is selected
    expect(await options[0].isSelected()).toBe(true);

    // Filter options by text
    const bananaOption = await listbox.getOptions({text: 'Banana'});
    expect(bananaOption.length).toBe(1);
  });
});
```

## مرجع الـ API {#api-reference}

للاطلاع على توثيق الـ API بالتفصيل، راجع مراجع الـ API التالية:

- [`Listbox`](/api/aria/listbox/Listbox)
- [`Option`](/api/aria/listbox/Option)

### أنماط ذات صلة {#related-patterns}

تستخدم أنماط القوائم المنسدلة الموثقة التالية الـ listbox:

- [Select](guide/aria/select) - نمط قائمة منسدلة ذات اختيار فردي يستخدم combobox للقراءة فقط + listbox
- [Multiselect](guide/aria/multiselect) - نمط قائمة منسدلة ذات اختيار متعدد يستخدم combobox للقراءة فقط + listbox مع `multi`
- [Autocomplete](guide/aria/autocomplete) - نمط قائمة منسدلة قابلة للتصفية يستخدم combobox + listbox

للاطلاع على أنماط القوائم المنسدلة الكاملة مع الـ trigger والـ popup وتموضع الـ overlay، راجع أدلة تلك الأنماط بدلًا من استخدام الـ listbox وحده.
