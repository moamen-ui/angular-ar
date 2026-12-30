# العمليات الحسابية البطيئة

في كل دورة من دورات الـ change detection، يقوم Angular بشكل متزامن (synchronous) بما يلي:

- تقييم جميع التعبيرات (expression) في الـ templates في جميع الـ components، ما لم يُحدَّد خلاف ذلك، بناءً على استراتيجية الكشف الخاصة بكل component
- تنفيذ الـ lifecycle hooks `ngDoCheck` و`ngAfterContentChecked` و`ngAfterViewChecked` و`ngOnChanges`.
  يمكن لعملية حسابية بطيئة واحدة داخل الـ template أو الـ lifecycle hook أن تبطئ عملية الـ change detection بأكملها، لأن Angular يشغّل العمليات الحسابية بالتتابع.

## تحديد العمليات الحسابية البطيئة {#identifying-slow-computations}

يمكنك تحديد العمليات الحسابية الثقيلة باستخدام محلل الأداء (profiler) في Angular DevTools. في المخطط الزمني للأداء، انقر على شريط لمعاينة دورة محددة من دورات الـ change detection. يعرض ذلك مخططًا شريطيًا يبين المدة التي قضاها إطار العمل (framework) في الـ change detection لكل component. وعند النقر على component، يمكنك معاينة المدة التي قضاها Angular في تقييم الـ template والـ lifecycle hooks الخاصة به.

<img alt="معاينة محلل الأداء في Angular DevTools تظهر عملية حسابية بطيئة" src="assets/images/best-practices/runtime-performance/slow-computations.png">

على سبيل المثال، في لقطة الشاشة السابقة، الدورة المحددة هي دورة الـ change detection المسجلة الثانية. قضى Angular أكثر من 573 ms في هذه الدورة، وكان معظم الوقت في `EmployeeListComponent`. وفي لوحة التفاصيل، يمكنك أن ترى أن Angular قضى أكثر من 297 ms في تقييم الـ template الخاص بـ `EmployeeListComponent`.

## تحسين العمليات الحسابية البطيئة {#optimizing-slow-computations}

فيما يلي عدة أساليب للتخلص من العمليات الحسابية البطيئة:

- **تحسين الخوارزمية الأساسية**. هذا هو النهج الموصى به. إذا استطعت تسريع الخوارزمية المسببة للمشكلة، فيمكنك تسريع آلية الـ change detection بأكملها.
- **التخزين في الـ cache باستخدام الـ pure pipes**. يمكنك نقل العملية الحسابية الثقيلة إلى [pure pipe](guide/templates/pipes). لا يعيد Angular تقييم الـ pure pipe إلا إذا اكتشف أن مُدخلاته قد تغيرت مقارنة بالمرة السابقة التي استدعاه فيها.
- **استخدام حفظ النتائج (memoization)**. [حفظ النتائج](https://en.wikipedia.org/wiki/Memoization) أسلوب مشابه للـ pure pipes، مع فارق أن الـ pure pipes تحتفظ بنتيجة العملية الحسابية الأخيرة فقط، بينما يمكن لحفظ النتائج تخزين نتائج متعددة.
- **تجنب إعادة الرسم وإعادة حساب التخطيط (repaints/reflows) في الـ lifecycle hooks**. تتسبب بعض [العمليات](https://web.dev/avoid-large-complex-layouts-and-layout-thrashing/) في أن يعيد المتصفح حساب تخطيط الصفحة بشكل متزامن (synchronous) أو يعيد عرضها. ولأن إعادة حساب التخطيط وإعادة الرسم بطيئتان عمومًا، فمن المستحسن تجنب تنفيذهما في كل دورة من دورات الـ change detection.

للـ pure pipes وحفظ النتائج مفاضلات مختلفة. فالـ pure pipes مفهوم مدمج في Angular، بخلاف حفظ النتائج الذي هو ممارسة عامة في هندسة البرمجيات لتخزين نتائج الدوال (function) في الـ cache. وقد يكون العبء على الذاكرة الناتج عن حفظ النتائج كبيرًا إذا استدعيت العملية الحسابية الثقيلة بشكل متكرر بوسائط (argument) مختلفة.
