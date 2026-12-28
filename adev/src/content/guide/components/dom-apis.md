# استخدام واجهات DOM البرمجية

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يتولى Angular عنك معظم عمليات إنشاء DOM وتحديثه وإزالته. لكنك قد تحتاج في حالات نادرة إلى
التعامل مباشرةً مع DOM الخاص بمكوّن (component). يمكن للمكوّنات حقن ElementRef للحصول على مرجع إلى
العنصر المضيف (host element) للمكوّن:

```ts
@Component(/* ... */)
export class ProfilePhoto {
  constructor() {
    const elementRef = inject(ElementRef);
    console.log(elementRef.nativeElement);
  }
}
```

تشير الخاصية `nativeElement` إلى
نسخة (instance) [Element](https://developer.mozilla.org/docs/Web/API/Element) الخاصة بالعنصر المضيف.

يمكنك استخدام دالتي Angular `afterEveryRender` و`afterNextRender` لتسجيل **دالة رد نداء (callback) خاصة
بالعرض** تُنفَّذ عندما ينتهي Angular من عرض (render) الصفحة.

```ts
@Component(/* ... */)
export class ProfilePhoto {
  constructor() {
    const elementRef = inject(ElementRef);
    afterEveryRender(() => {
      // Focus the first input element in this component.
      elementRef.nativeElement.querySelector('input')?.focus();
    });
  }
}
```

يجب استدعاء `afterEveryRender` و`afterNextRender` في _سياق حقن_، وهو عادةً
دالة البناء (constructor) الخاصة بالمكوّن.

**تجنب التلاعب المباشر بـ DOM كلما أمكن.** فضّل دائمًا التعبير عن بنية DOM
في قوالب (templates) المكوّنات وتحديثها عبر الربط (binding).

**لا تُنفَّذ دوال رد النداء الخاصة بالعرض أبدًا أثناء العرض من جهة الخادم (SSR) أو العرض المسبق في وقت البناء.**

**لا تتلاعب أبدًا بـ DOM مباشرةً داخل خطّافات دورة الحياة (lifecycle hooks) الأخرى في Angular**. لا يضمن
Angular أن يكون DOM المكوّن معروضًا بالكامل في أي مرحلة غير دوال رد النداء الخاصة بالعرض.
علاوة على ذلك، قد تؤثر قراءة DOM أو تعديله أثناء خطّافات دورة الحياة الأخرى سلبًا في أداء
الصفحة لأنها
تسبب [اضطراب التخطيط (layout thrashing)](https://web.dev/avoid-large-complex-layouts-and-layout-thrashing).

## استخدام العارض (renderer) الخاص بالمكوّن {#using-a-components-renderer}

يمكن للمكوّنات حقن نسخة من `Renderer2` لإجراء بعض عمليات التلاعب بـ DOM المرتبطة
بميزات أخرى في Angular.

تشارك أي عناصر DOM ينشئها `Renderer2` الخاص بمكوّن ما في
[تغليف الأنماط](guide/components/styling#style-scoping) لذلك المكوّن.

ترتبط بعض واجهات `Renderer2` البرمجية أيضًا بنظام الحركات في Angular. يمكنك استخدام الدالة `setProperty`
لتحديث خصائص الحركة الاصطناعية، والدالة `listen` لإضافة مستمعي الأحداث (event listeners)
لأحداث الحركة الاصطناعية. راجع دليل [الحركات](guide/animations) للتفاصيل.

وفيما عدا هاتين الحالتين الضيقتين، لا يوجد فرق بين استخدام `Renderer2` وواجهات DOM
الأصلية. كلاهما يعمل في العرض من جهة الخادم والعرض المسبق في وقت البناء، لكن DOM في الخادم يفتقر إلى
الواجهات البرمجية الخاصة بالمتصفح فقط، مثل قياس التخطيط والمراقِبات (observers).

## متى تستخدم واجهات DOM البرمجية {#when-to-use-dom-apis}

مع أن Angular يتولى معظم أمور العرض، فقد تتطلب بعض السلوكيات استخدام واجهات DOM البرمجية. ومن
حالات الاستخدام الشائعة:

- إدارة تركيز العناصر
- قياس أبعاد العناصر، مثلًا باستخدام `getBoundingClientRect`
- قراءة المحتوى النصي لعنصر
- إعداد المراقِبات الأصلية مثل
  [`MutationObserver`](https://developer.mozilla.org/docs/Web/API/MutationObserver)
  أو [`ResizeObserver`](https://developer.mozilla.org/docs/Web/API/ResizeObserver) أو
  [`IntersectionObserver`](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API).

تجنب إدراج عناصر DOM وإزالتها وتعديلها. وبشكل خاص، **لا تضبط أبدًا الخاصية
`innerHTML` لعنصر ما مباشرةً**، إذ قد يجعل ذلك تطبيقك عرضة
[لهجمات البرمجة النصية عبر المواقع (XSS)](https://developer.mozilla.org/docs/Glossary/Cross-site_scripting).
يتضمن ربط قوالب Angular، بما فيه ربط `innerHTML`، إجراءات حماية تساعد على
الوقاية من هجمات XSS. راجع [دليل الأمان](best-practices/security) للتفاصيل.
