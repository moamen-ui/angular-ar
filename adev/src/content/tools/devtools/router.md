# فحص شجرة الموجِّه (Router)

يتيح لك تبويب **Router Tree** عرض شجرة التوجيه في تطبيقك بصريًا. يمكنك استكشاف كيفية تداخل المسارات وعرض تفاصيل مسارات معينة.

<img src="assets/images/guide/devtools/router-tree.png" alt="لقطة شاشة لتبويب 'Router Tree' في Angular DevTools تعرض شجرة من المسارات المهيأة. المسارات النشطة مبرزة بالأخضر، وغير النشطة بالأبيض.">

### عرض تفاصيل المسار {#view-route-details}

عند تحديد مسار معين في الشجرة، يعرض Angular DevTools خصائصه في الشريط الجانبي على اليمين. تشمل هذه المعلومات:

- **Path**: مسار URL للمسار (route). إذا كان المسار يستخدم مطابِق URL مخصصًا، يعرض DevTools قيمة **Matcher** بدلًا منه.
- **Component**: المكوّن (component) المعروض لهذا المسار. إذا كان المسار إعادة توجيه، يعرض DevTools هدف **Redirect to** بدلًا منه.
- **Path Match**: استراتيجية مطابقة المسار (`prefix` أو `full`)، إن كانت مهيأة.
- **Data**: البيانات الثابتة المرتبطة بالمسار، وتُعرض على شكل شجرة JSON.
- **Resolvers**: محلِّلات (resolvers) المسار، وتُعرض على شكل أزواج مفتاح وقيمة.
- **Guards**: أي حرّاس (guards) مهيّئين على المسار، مجمَّعين حسب النوع — `canActivate` و`canActivateChild` و`canDeactivate` و`canMatch`.
- **Providers**: المزوّدون على مستوى المسار، إن كانوا مهيّئين.
- **Title**: عنوان المسار، إن كان مهيأً.
- **RunGuardsAndResolvers**: استراتيجية إعادة تشغيل الحرّاس والمحلِّلات، إن كانت مهيأة.
- **Active**: ما إذا كان هذا المسار نشطًا حاليًا.
- **Auxiliary**: يشير إلى ما إذا كان المسار مسارًا مساعدًا (مثلًا في منفذ (outlet) مسمّى).
- **Lazy**: يشير إلى ما إذا كان المسار يُحمَّل تحميلًا كسولًا (lazy loading).

NOTE: لا تظهر خصائص مثل Path Match وData وResolvers وGuards وProviders وTitle وRunGuardsAndResolvers في الشريط الجانبي إلا عند تهيئتها على المسار المحدد.

### الانتقال إلى مسار معين {#navigate-to-a-specific-route}

يمكنك بسهولة بدء التنقل من DevTools مباشرةً. أثناء فحص تفاصيل مسار في الشريط الجانبي الأيمن، انقر على أيقونة **Navigate** بجوار نص المسار. فيؤدي ذلك إلى انتقال الموجِّه في Angular إلى ذلك الـ URL في تطبيقك.

<img src="assets/images/guide/devtools/router-tree-navigate.png" alt="لقطة شاشة تعرض تلميح 'Navigate to' على نص مسار URL في الشريط الجانبي 'Routes Details'.">
