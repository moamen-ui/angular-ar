<docs-decorative-header title="Angular Aria" imgSrc="adev/src/assets/images/aria.svg"> <!-- markdownlint-disable-line -->
</docs-decorative-header>

## ما هو Angular Aria؟ {#what-is-angular-aria}

يبدو بناء components يمكن للجميع الوصول إليها أمرًا بسيطًا، لكن تنفيذها وفق [إرشادات W3C لإمكانية الوصول](https://www.w3.org/TR/wcag/) يتطلب جهدًا كبيرًا وخبرة في إمكانية الوصول (accessibility).

Angular Aria هو مجموعة من الـ directives من نوع headless التي تراعي إمكانية الوصول وتنفّذ [أنماط WAI-ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/) الشائعة. تتولى الـ directives التعامل مع لوحة المفاتيح، وسمات (attribute) ARIA، وإدارة التركيز، ودعم قارئات الشاشة. كل ما عليك فعله هو توفير بنية HTML وتنسيقات CSS ومنطق العمل!

## التثبيت {#installation}

<docs-code-multifile>
  <docs-code header="npm" language="shell">
    npm install @angular/aria
  </docs-code>
  <docs-code header="yarn" language="shell">
    yarn add @angular/aria
  </docs-code>
  <docs-code header="pnpm" language="shell">
    pnpm add @angular/aria
  </docs-code>
  <docs-code header="bun" language="shell">
    bun add @angular/aria
  </docs-code>
</docs-code-multifile>

## معرض الأمثلة {#showcase}

لنأخذ مثلًا menu الـ toolbar. قد تبدو صفًا «بسيطًا» من الأزرار المرتبطة بمنطق محدد، لكن التنقل بلوحة المفاتيح وقارئات الشاشة يضيفان قدرًا كبيرًا من التعقيد غير المتوقع لمن لا خبرة لهم بإمكانية الوصول (accessibility).

<docs-tab-group>
  <docs-tab label="أساسي">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="Material">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/material/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>

  <docs-tab label="ريترو">
    <docs-code-multifile preview hideCode path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.ts">
      <docs-code header="app.ts" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.ts"/>
      <docs-code header="app.html" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.html"/>
      <docs-code header="app.css" path="adev/src/content/examples/aria/toolbar/src/basic/retro/app/app.css"/>
    </docs-code-multifile>
  </docs-tab>
</docs-tab-group>

في هذا السيناريو الواحد، يحتاج المطورون إلى مراعاة ما يلي:

- **التنقل بلوحة المفاتيح**. يحتاج المستخدمون إلى فتح الـ menu بمفتاح Enter أو Space، والتنقل بين الخيارات بمفاتيح الأسهم، والاختيار بمفتاح Enter، والإغلاق بمفتاح Escape.
- **قارئات الشاشة** تحتاج إلى الإعلان عن حالة (state) الـ menu، وعدد الخيارات، والخيار الذي عليه التركيز.
- **إدارة التركيز** تحتاج إلى نقله بشكل منطقي بين الـ trigger وعناصر القائمة.
- **اللغات المكتوبة من اليمين إلى اليسار** تتطلب القدرة على التنقل بالاتجاه المعاكس.

## ما الذي يتضمنه؟ {#whats-included}

يتضمن Angular Aria الـ directives مع توثيق شامل وأمثلة عملية ومراجع الـ API للأنماط التفاعلية الشائعة:

### البحث والاختيار {#search-and-selection}

| الـ component                                 | الوصف                                                          |
| --------------------------------------- | -------------------------------------------------------------- |
| [Autocomplete](guide/aria/autocomplete) | حقل إدخال نصي مع اقتراحات مصفّاة تظهر أثناء كتابة المستخدم     |
| [Listbox](guide/aria/listbox)           | قوائم خيارات ذات اختيار فردي أو متعدد مع التنقل بلوحة المفاتيح |
| [Select](guide/aria/select)             | نمط قائمة منسدلة ذات اختيار فردي مع التنقل بلوحة المفاتيح      |
| [Multiselect](guide/aria/multiselect)   | نمط قائمة منسدلة ذات اختيار متعدد مع عرض مدمج                  |
| [Combobox](guide/aria/combobox)         | directive أولي ينسّق بين حقل إدخال نصي وpopup                      |

### التنقل والدعوة إلى الإجراء {#navigation-and-call-to-actions}

| الـ component                       | الوصف                                                         |
| ----------------------------- | ------------------------------------------------------------- |
| [Menu](guide/aria/menu)       | menus منسدلة مع قوائم فرعية متداخلة واختصارات لوحة المفاتيح   |
| [Menubar](guide/aria/menubar) | شريط تنقل أفقي لـ menus التطبيق الدائمة                         |
| [Toolbar](guide/aria/toolbar) | مجموعات من عناصر التحكم مع تنقل منطقي بلوحة المفاتيح          |

### تنظيم المحتوى {#content-organization}

| الـ component                           | الوصف                                                        |
| --------------------------------- | ------------------------------------------------------------ |
| [Accordion](guide/aria/accordion) | لوحات محتوى قابلة للطي يمكن توسيع كل منها على حدة أو واحدة فقط في كل مرة |
| [Tabs](guide/aria/tabs)           | واجهات مقسمة إلى tabs مع أوضاع تفعيل تلقائية أو يدوية |
| [Tree](guide/aria/tree)           | قوائم هرمية مع إمكانية التوسيع والطي                         |
| [Grid](guide/aria/grid)           | عرض بيانات ثنائي الأبعاد مع التنقل بلوحة المفاتيح خلية خلية  |

## متى تستخدم Angular Aria {#when-to-use-angular-aria}

يعمل Angular Aria جيدًا عندما تحتاج إلى components تفاعلية تراعي إمكانية الوصول (accessibility) وتتوافق مع WCAG وبتنسيقات مخصصة. ومن الأمثلة على ذلك:

- **بناء نظام تصميم** - يتولى فريقك صيانة مكتبة components ذات معايير بصرية محددة تحتاج إلى تنفيذ يراعي إمكانية الوصول
- **مكتبات components للمؤسسات** - تنشئ components قابلة لإعادة الاستخدام لعدة تطبيقات داخل المؤسسة
- **متطلبات العلامة التجارية الخاصة** - تحتاج الواجهة إلى مطابقة مواصفات تصميم دقيقة يصعب على مكتبات الـ components ذات التنسيقات الجاهزة تلبيتها

## متى لا تستخدم Angular Aria {#when-not-to-use-angular-aria}

قد لا يناسب Angular Aria كل الحالات:

- **الـ components ذات التنسيقات الجاهزة** - إذا كنت تحتاج إلى components تبدو مكتملة دون تنسيقات مخصصة، فاستخدم Angular Material بدلًا منه
- **النماذج البسيطة** - توفر الـ form controls الأصلية في HTML مثل `<button>` و`<input type="radio">` إمكانية وصول مدمجة لحالات الاستخدام المباشرة
- **النمذجة الأولية السريعة** - عند التحقق من الأفكار بسرعة، تقلل مكتبات الـ components ذات التنسيقات الجاهزة وقت التطوير الأولي

## الخطوات التالية {#next-steps}

اطّلع على component من قائمة التنقل الجانبية أو من [القائمة أعلاه](#whats-included)، أو ابدأ بـ [Toolbar](guide/aria/toolbar) لترى مثالًا كاملًا على كيفية عمل الـ directives في Angular Aria!
