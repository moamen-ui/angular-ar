<docs-decorative-header title="الـ routing في Angular" imgSrc="adev/src/assets/images/routing.svg"> <!-- markdownlint-disable-line -->
يساعدك الـ routing على تغيير ما يراه المستخدم في تطبيق الصفحة الواحدة.
</docs-decorative-header>

الـ router في Angular (`@angular/router`) هو المكتبة الرسمية لإدارة التنقل في تطبيقات Angular، وهو جزء أساسي من إطار العمل (framework). ويُضمَّن افتراضيًا في جميع المشاريع التي ينشئها Angular CLI.

## لماذا يلزم الـ routing في تطبيق الصفحة الواحدة؟ {#why-is-routing-necessary-in-a-spa}

عندما تنتقل إلى عنوان URL في متصفح الويب، يرسل المتصفح عادةً طلبًا (request) عبر الشبكة إلى خادم (server) ويب ويعرض صفحة HTML التي يُرجعها. وعندما تنتقل إلى عنوان URL مختلف، كأن تنقر على رابط، يرسل المتصفح طلبًا آخر عبر الشبكة ويستبدل الصفحة كلها بصفحة جديدة.

يختلف تطبيق الصفحة الواحدة (SPA) في أن المتصفح لا يرسل طلبًا إلى خادم الويب إلا للصفحة الأولى، وهي `index.html`. وبعد ذلك يتولى الأمر router من جهة العميل (client)، فيتحكم في المحتوى المعروض بحسب عنوان URL. وعندما ينتقل المستخدم إلى عنوان URL مختلف، يحدّث الـ router محتوى الصفحة في مكانه دون أن يتسبب في إعادة تحميل الصفحة كاملة.

## كيف يدير Angular الـ routing {#how-angular-manages-routing}

يتكون الـ routing في Angular من ثلاثة أجزاء رئيسية:

1. **الـ routes** تحدد الـ component الذي يُعرض عندما يزور المستخدم عنوان URL معينًا.
2. **الـ outlets** عناصر نائبة في الـ templates تحمّل الـ components وتعرضها ديناميكيًا بناءً على الـ route النشط.
3. **الروابط** توفر للمستخدمين طريقة للتنقل بين الـ routes المختلفة في تطبيقك دون التسبب في إعادة تحميل الصفحة كاملة.

بالإضافة إلى ذلك، تقدم مكتبة الـ routing في Angular وظائف إضافية مثل:

- الـ routes المتداخلة
- التنقل البرمجي
- الـ route parameters والـ query parameters ومحارف البدل
- معلومات الـ route المفعَّل عبر `ActivatedRoute`
- جلب البيانات باستخدام الـ resources والـ resolvers الخاصة بالـ routes
- تأثيرات الـ view transitions
- الـ guards الخاصة بالتنقل

## الخطوات التالية {#next-steps}

تعرّف على كيفية [تعريف الـ routes باستخدام الـ router في Angular](/guide/routing/define-routes).
