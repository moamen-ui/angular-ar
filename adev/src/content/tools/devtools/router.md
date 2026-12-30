# فحص شجرة الـ router

يتيح لك تبويب **Router Tree** عرض شجرة الـ routing في تطبيقك بصريًا. يمكنك استكشاف كيفية تداخل الـ routes وعرض تفاصيل routes معينة.

<img src="assets/images/guide/devtools/router-tree.png" alt="لقطة شاشة لتبويب 'Router Tree' في Angular DevTools تعرض شجرة من الـ routes المهيأة. الـ routes النشطة مبرزة بالأخضر، وغير النشطة بالأبيض.">

### عرض تفاصيل الـ route {#view-route-details}

عند تحديد route معين في الشجرة، يعرض Angular DevTools خصائصه (property) في الشريط الجانبي على اليمين. تشمل هذه المعلومات:

- **Path**: مسار URL للـ route. إذا كان الـ route يستخدم مطابِق URL مخصصًا، يعرض DevTools قيمة **Matcher** بدلًا منه.
- **Component**: الـ component المعروض لهذا الـ route. إذا كان الـ route من نوع redirect، يعرض DevTools هدف **Redirect to** بدلًا منه.
- **Path Match**: استراتيجية مطابقة المسار (`prefix` أو `full`)، إن كانت مهيأة.
- **Data**: البيانات الثابتة المرتبطة بالـ route، وتُعرض على شكل شجرة JSON.
- **Resolvers**: الـ resolvers الخاصة بالـ route، وتُعرض على شكل أزواج مفتاح وقيمة.
- **Guards**: أي guards مهيأة على الـ route، مجمَّعة حسب النوع — `canActivate` و`canActivateChild` و`canDeactivate` و`canMatch`.
- **Providers**: الـ providers على مستوى الـ route، إن كانت مهيأة.
- **Title**: عنوان الـ route، إن كان مهيأً.
- **RunGuardsAndResolvers**: استراتيجية إعادة تشغيل الـ guards والـ resolvers، إن كانت مهيأة.
- **Active**: ما إذا كان هذا الـ route نشطًا حاليًا.
- **Auxiliary**: يشير إلى ما إذا كان الـ route مساعدًا (مثلًا في outlet مسمّى).
- **Lazy**: يشير إلى ما إذا كان الـ route يُحمَّل بأسلوب lazy.

NOTE: لا تظهر خصائص مثل Path Match وData وResolvers وGuards وProviders وTitle وRunGuardsAndResolvers في الشريط الجانبي إلا عند تهيئتها على الـ route المحدد.

### الانتقال إلى route معين {#navigate-to-a-specific-route}

يمكنك بسهولة بدء التنقل من DevTools مباشرةً. أثناء فحص تفاصيل route في الشريط الجانبي الأيمن، انقر على أيقونة **Navigate** بجوار نص المسار. فيؤدي ذلك إلى انتقال الـ router في Angular إلى ذلك الـ URL في تطبيقك.

<img src="assets/images/guide/devtools/router-tree-navigate.png" alt="لقطة شاشة تعرض تلميح 'Navigate to' على نص مسار URL في الشريط الجانبي 'Routes Details'.">
