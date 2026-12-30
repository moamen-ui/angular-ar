# الـ tree

<docs-pill-row>
  <docs-pill href="https://www.w3.org/WAI/ARIA/apg/patterns/treeview/" title="نمط الـ tree في ARIA"/>
  <docs-pill href="/api/aria/tree/Tree" title="مرجع الـ API الخاص بالـ tree"/>
</docs-pill-row>

## نظرة عامة {#overview}

يعرض الـ tree بيانات هرمية يمكن فيها توسيع العناصر لإظهار العناصر الأبناء (child) أو طيّها لإخفائها. يتنقل المستخدمون بمفاتيح الأسهم، ويوسّعون العقد (node) ويطوونها، ويحددون العناصر اختياريًا في حالات التنقل أو اختيار البيانات.

<docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.ts">
  <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.ts"/>
  <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.html"/>
  <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.css"/>
</docs-code-multifile>

## الاستخدام {#usage}

تصلح الـ trees لعرض البيانات الهرمية التي يحتاج المستخدمون إلى التنقل فيها عبر بنى متداخلة (nested).

**استخدم الـ trees عند:**

- بناء التنقل في نظام الملفات
- عرض التسلسل الهرمي للمجلدات والمستندات
- إنشاء بنى menus متداخلة
- عرض المخططات التنظيمية
- تصفح البيانات الهرمية
- تنفيذ تنقل في الموقع بأقسام متداخلة

**تجنب الـ trees عند:**

- عرض قوائم مسطحة (استخدم [Listbox](guide/aria/listbox) بدلًا من ذلك)
- عرض جداول البيانات (استخدم [Grid](guide/aria/grid) بدلًا من ذلك)
- إنشاء قوائم منسدلة بسيطة (استخدم [Select](guide/aria/select) بدلًا من ذلك)
- بناء تنقل مسار التصفح (breadcrumb) (استخدم أنماط مسار التصفح)

## الميزات {#features}

- **التنقل الهرمي** - بنية tree متداخلة (nested) مع إمكانية التوسيع والطي
- **أوضاع التحديد** - تحديد فردي أو متعدد بسلوك صريح أو تابع للتركيز
- **التحديد يتبع التركيز** - تحديد تلقائي اختياري عند تغير التركيز
- **التنقل بلوحة المفاتيح** - مفاتيح الأسهم وHome وEnd والبحث أثناء الكتابة
- **التوسيع/الطي** - السهمان الأيمن والأيسر أو Enter لتبديل حالة العقد (node) الأب (parent)
- **العناصر المعطلة** - تعطيل عقد محددة مع إدارة التركيز
- **أوضاع التركيز** - استراتيجيتا التركيز: roving tabindex أو activedescendant
- **دعم RTL** - التنقل للغات المكتوبة من اليمين إلى اليسار

## أمثلة {#examples}

### الـ tree للتنقل {#navigation-tree}

استخدم الـ tree للتنقل حيث يؤدي النقر على العناصر إلى تنفيذ إجراءات بدلًا من تحديدها.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/nav/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/nav/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/nav/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/nav/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

اضبط `[nav]="true"` لتفعيل وضع التنقل. يستخدم هذا الوضع `aria-current` للإشارة إلى الصفحة الحالية بدلًا من التحديد.

### التحديد الفردي {#single-selection}

فعّل التحديد الفردي للحالات التي يختار فيها المستخدمون عنصرًا واحدًا من الـ tree.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/single-select/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/single-select/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/single-select/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/single-select/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/single-select/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

اترك `[multi]="false"` (الافتراضي) للتحديد الفردي. يضغط المستخدمون على Space لتحديد العنصر الذي عليه التركيز.

### التحديد المتعدد {#multi-selection}

اسمح للمستخدمين بتحديد عدة عناصر من الـ tree.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/multi-select/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/multi-select/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/multi-select/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/multi-select/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/multi-select/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/multi-select/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/multi-select/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/multi-select/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

اضبط `[multi]="true"` على الـ tree. يحدد المستخدمون العناصر منفردة بمفتاح Space أو يحددون نطاقات بمفتاح Shift مع مفاتيح الأسهم.

### التحديد يتبع التركيز {#selection-follows-focus}

عندما يتبع التحديد التركيز، يُحدَّد العنصر الذي عليه التركيز تلقائيًا. وهذا يبسّط التفاعل في حالات التنقل.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/single-select-follow-focus/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

اضبط `[selectionMode]="'follow'"` على الـ tree. يُحدَّث التحديد تلقائيًا أثناء تنقل المستخدمين بمفاتيح الأسهم.

### عناصر الـ tree المعطلة {#disabled-tree-items}

عطّل عقدًا (node) محددة في الـ tree لمنع التفاعل معها. تحكّم في إمكانية تلقي العناصر المعطلة للتركيز.

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/disabled-focusable/basic/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/disabled-focusable/basic/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/disabled-focusable/basic/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/disabled-focusable/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/tree/src/disabled-focusable/retro/app/app.ts">
      <docs-code header="TS" path="adev/src/content/examples/aria/tree/src/disabled-focusable/retro/app/app.ts"/>
      <docs-code header="HTML" path="adev/src/content/examples/aria/tree/src/disabled-focusable/retro/app/app.html"/>
      <docs-code header="CSS" path="adev/src/content/examples/aria/tree/src/disabled-focusable/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

عندما يكون `[softDisabled]="true"` على الـ tree، يمكن للعناصر المعطلة تلقي التركيز لكن لا يمكن تفعيلها أو تحديدها. وعندما يكون `[softDisabled]="false"`، تُتخطّى العناصر المعطلة أثناء التنقل بلوحة المفاتيح.

## الاختبار {#testing}

يوفر Angular Aria الـ component harnesses لاختبار الـ components الخاصة بالـ tree.
إليك مثالًا على كيفية استخدام الـ harnesses في اختبار الـ component:

```typescript
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {HarnessLoader} from '@angular/cdk/testing';
import {TestbedHarnessEnvironment} from '@angular/cdk/testing/testbed';
import {TreeHarness} from '@angular/aria/tree/testing';
import {MyTreeComponent} from './my-tree'; // Your component

describe('MyTreeComponent', () => {
  let fixture: ComponentFixture<MyTreeComponent>;
  let loader: HarnessLoader;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MyTreeComponent],
    });

    fixture = TestBed.createComponent(MyTreeComponent);
    await fixture.whenStable();
    loader = TestbedHarnessEnvironment.loader(fixture);
  });

  it('should navigate and expand tree items', async () => {
    const tree = await loader.getHarness(TreeHarness);

    // Get top-level structure representation
    expect(await tree.getTreeStructure()).toEqual({
      children: [{text: 'public'}, {text: 'src'}, {text: 'package.json'}],
    });

    // Get all items (currently visible)
    const items = await tree.getItems();
    expect(items.length).toBe(3);

    // Expand the first item ('public')
    expect(await items[0].isExpanded()).toBe(false);
    await items[0].click();
    expect(await items[0].isExpanded()).toBe(true);

    // Verifying tree structure updates after expansion
    expect(await tree.getTreeStructure()).toEqual({
      children: [
        {
          text: 'public',
          children: [{text: 'index.html'}, {text: 'styles.css'}],
        },
        {text: 'src'},
        {text: 'package.json'},
      ],
    });
  });
});
```

## مرجع الـ API {#api-reference}

للاطلاع على توثيق الـ API بالتفصيل، راجع مراجع الـ API التالية:

- [`Tree`](/api/aria/tree/Tree)
- [`TreeItem`](/api/aria/tree/TreeItem)
- [`TreeItemGroup`](/api/aria/tree/TreeItemGroup)
