# استخدام الـ DOM APIs

TIP: يفترض هذا الدليل أنك قرأت [دليل الأساسيات](essentials). اقرأه أولًا إن كنت جديدًا على Angular.

يتولى Angular عنك معظم عمليات إنشاء الـ DOM وتحديثه وإزالته. لكنك قد تحتاج في حالات نادرة إلى
التعامل مباشرةً مع الـ DOM الخاص بـ component. يمكن للـ components حقن ElementRef للحصول على مرجع إلى
الـ host element الخاص بالـ component:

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
نسخة [Element](https://developer.mozilla.org/docs/Web/API/Element) الخاصة بالـ host element.

يمكنك استخدام دالتي Angular `afterEveryRender` و`afterNextRender` لتسجيل **الـ render callback**
يُنفَّذ عندما ينتهي Angular من عرض الصفحة.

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

يجب استدعاء `afterEveryRender` و`afterNextRender` في _الـ injection context_، وهو عادةً
الـ constructor الخاص بالـ component.

**تجنب التلاعب المباشر بالـ DOM كلما أمكن.** فضّل دائمًا التعبير عن بنية الـ DOM
في الـ templates الخاصة بالـ components وتحديثها عبر الـ bindings.

**لا تُنفَّذ الـ render callbacks أبدًا أثناء الـ SSR أو الـ prerendering في وقت البناء (build time).**

**لا تتلاعب أبدًا بالـ DOM مباشرةً داخل الـ lifecycle hooks الأخرى في Angular**. لا يضمن
Angular أن يكون الـ DOM الخاص بالـ component معروضًا بالكامل في أي مرحلة غير الـ render callbacks.
علاوة على ذلك، قد تؤثر قراءة الـ DOM أو تعديله أثناء الـ lifecycle hooks الأخرى سلبًا في أداء
الصفحة لأنها
تسبب [اضطراب التخطيط (layout thrashing)](https://web.dev/avoid-large-complex-layouts-and-layout-thrashing).

## استخدام الـ renderer الخاص بالـ component {#using-a-components-renderer}

يمكن للـ components حقن نسخة من `Renderer2` لإجراء بعض عمليات التلاعب بالـ DOM المرتبطة
بميزات أخرى في Angular.

تشارك أي عناصر (element) DOM ينشئها `Renderer2` الخاص بـ component ما في
[تغليف الأنماط](guide/components/styling#style-scoping) لذلك الـ component.

ترتبط بعض الـ APIs الخاصة بـ `Renderer2` أيضًا بنظام الرسوم المتحركة في Angular. يمكنك استخدام الدالة `setProperty`
لتحديث خصائص (property) الرسوم المتحركة الاصطناعية، والدالة `listen` لإضافة مستمعي الأحداث (event listener)
لأحداث الرسوم المتحركة الاصطناعية. راجع دليل [الرسوم المتحركة](guide/animations) للتفاصيل.

وفيما عدا هاتين الحالتين الضيقتين، لا يوجد فرق بين استخدام `Renderer2` والـ DOM APIs
الأصلية. كلاهما يعمل في الـ SSR والـ prerendering في وقت البناء، لكن الـ DOM في الخادم يفتقر إلى
الـ APIs الخاصة بالمتصفح فقط، مثل قياس التخطيط والمراقِبات (observers).

## متى تستخدم الـ DOM APIs {#when-to-use-dom-apis}

مع أن Angular يتولى معظم أمور العرض، فقد تتطلب بعض السلوكيات استخدام الـ DOM APIs. ومن
حالات الاستخدام الشائعة:

- إدارة تركيز العناصر (element)
- قياس أبعاد العناصر، مثلًا باستخدام `getBoundingClientRect`
- قراءة المحتوى النصي لعنصر
- إعداد المراقِبات (observers) الأصلية مثل
  [`MutationObserver`](https://developer.mozilla.org/docs/Web/API/MutationObserver)
  أو [`ResizeObserver`](https://developer.mozilla.org/docs/Web/API/ResizeObserver) أو
  [`IntersectionObserver`](https://developer.mozilla.org/docs/Web/API/Intersection_Observer_API).

تجنب إدراج عناصر DOM وإزالتها وتعديلها. وبشكل خاص، **لا تضبط أبدًا الخاصية
`innerHTML` لعنصر ما مباشرةً**، إذ قد يجعل ذلك تطبيقك عرضة
[لهجمات البرمجة النصية عبر المواقع (XSS)](https://developer.mozilla.org/docs/Glossary/Cross-site_scripting).
تتضمن الـ bindings في الـ templates الخاصة بـ Angular، بما فيها الـ bindings الخاصة بـ `innerHTML`، إجراءات حماية تساعد على
الوقاية من هجمات XSS. راجع [دليل الأمان](best-practices/security) للتفاصيل.
