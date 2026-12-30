# مسار بناء مخصّص

عند بناء تطبيق Angular، نوصيك بشدة باستخدام Angular CLI للاستفادة من ميزة التحديث المعتمدة على البنية ومن تجريد نظام البناء. بهذه الطريقة تستفيد مشاريعك من أحدث تحسينات الأمان والأداء والـ API، ومن تحسينات البناء التي لا تتطلب منك أي تدخل.

تستعرض هذه الصفحة **حالات الاستخدام النادرة** التي تحتاج فيها إلى مسار بناء (build pipeline) مخصّص لا يستخدم Angular CLI. جميع الأدوات المذكورة أدناه plugins للبناء مفتوحة المصدر يشرف على صيانتها أعضاء من مجتمع Angular. لمعرفة المزيد عن نموذج الدعم وحالة الصيانة لديها، اطّلع على توثيقها وروابط مستودعاتها على GitHub.

## متى ينبغي استخدام مسار بناء مخصّص؟ {#when-should-you-use-a-custom-build-pipeline}

توجد بعض حالات الاستخدام المحدودة التي قد ترغب فيها في المحافظة على مسار بناء مخصّص. على سبيل المثال:

- لديك تطبيق قائم يستخدم سلسلة أدوات مختلفة وتريد إضافة Angular إليه
- مشروعك مرتبط ارتباطًا وثيقًا بـ [module federation](https://module-federation.io/) ولا يمكنك اعتماد [native federation](https://www.npmjs.com/package/@angular-architects/native-federation) المستقلة عن الـ bundler
- تريد إنشاء تجربة قصيرة العمر باستخدام أداة البناء المفضلة لديك

## ما الخيارات المتاحة؟ {#what-are-the-options}

توجد حاليًا أداتان مجتمعيتان مدعومتان جيدًا تتيحان لك إنشاء مسار بناء مخصّص باستخدام [Vite plugin](https://www.npmjs.com/package/@analogjs/vite-plugin-angular) و[Rspack plugin](https://www.npmjs.com/package/@nx/angular-rspack). تستخدم كلتاهما التجريدات الأساسية التي يقوم عليها Angular CLI. وتتيحان لك إنشاء مسار بناء مرن، لكنهما تتطلبان صيانة يدوية ولا توفران تجربة تحديث آلية.

### Rspack

Rspack هو bundler مبني بلغة Rust يهدف إلى توفير التوافق مع منظومة الـ plugins الخاصة بـ webpack.

إذا كان مشروعك مرتبطًا ارتباطًا وثيقًا بمنظومة webpack، ويعتمد اعتمادًا كبيرًا على إعدادات webpack مخصّصة، فيمكنك الاستفادة من Rspack لتحسين أوقات البناء.

يمكنك معرفة المزيد عن Angular Rspack في [موقع توثيق](https://nx.dev/recipes/angular/rspack/introduction) المشروع.

### Vite

Vite أداة بناء للواجهات الأمامية تهدف إلى توفير تجربة تطوير أسرع وأخف لمشاريع الويب الحديثة. كما أن Vite قابلة للتوسيع عبر نظام الـ plugins الخاص بها، الذي يتيح للمنظومات المختلفة بناء تكاملات مع Vite، مثل Vitest لاختبار الوحدات والاختبار في المتصفح، وStorybook لتأليف الـ components بمعزل عن غيرها، وغير ذلك. ويستخدم Angular CLI أيضًا Vite خادمَ تطوير (development server) له.

يتيح [Vite plugin الذي يوفّره AnalogJS لـ Angular](https://www.npmjs.com/package/@analogjs/vite-plugin-angular) اعتماد Angular مع مشروع أو إطار عمل (framework) يستخدم Vite أو مبنيٍّ عليها. وقد يشمل ذلك تطوير مشروع Angular وبناءه باستخدام Vite مباشرة، أو إضافة Angular إلى مشروع أو مسار بناء قائم. ومن أمثلة ذلك دمج components لواجهة المستخدم من Angular في موقع توثيق باستخدام [Astro وStarlight](https://analogjs.org/docs/packages/astro-angular/overview).

يمكنك معرفة المزيد عن AnalogJS وكيفية استخدام الـ plugin من [صفحة التوثيق](https://analogjs.org/docs/packages/vite-plugin-angular/overview) الخاصة بها.
