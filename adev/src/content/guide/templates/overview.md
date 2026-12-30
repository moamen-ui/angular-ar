<docs-decorative-header title="صياغة الـ template" imgSrc="adev/src/assets/images/templates.svg"> <!-- markdownlint-disable-line -->
في Angular، الـ template هو جزء من HTML.
استخدم صياغة (syntax) خاصة داخل الـ template للاستفادة من كثير من ميزات Angular.
</docs-decorative-header>

TIP: اطّلع على [أساسيات](essentials/templates) Angular قبل التعمق في هذا الدليل الشامل.

لكل component في Angular **template** يعرّف [الـ DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) الذي يعرضه الـ component على الصفحة. وباستخدام الـ templates، يستطيع Angular إبقاء صفحتك محدّثة تلقائيًا كلما تغيرت البيانات.

توجد الـ templates عادةً إما في خاصية `template` داخل ملف `*.ts` أو في ملف `*.html`. ولمعرفة المزيد، اطّلع على [دليل الـ components المفصّل](/guide/components).

## كيف تعمل الـ templates؟ {#how-do-templates-work}

تعتمد الـ templates على صياغة (syntax) [HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)، مع ميزات إضافية مثل دوال (function) مدمجة في الـ template، والـ data binding، والاستماع إلى الأحداث (event)، والمتغيرات (variable)، وغيرها.

يترجم Angular الـ templates إلى JavaScript ليبني فهمًا داخليًا لتطبيقك. ومن فوائد ذلك تحسينات العرض المدمجة التي يطبقها Angular على تطبيقك تلقائيًا.

### الفروق بينها وبين HTML القياسية {#differences-from-standard-html}

من الفروق بين الـ templates وصياغة (syntax) HTML القياسية:

- التعليقات في الشيفرة المصدرية للـ template لا تظهر في الناتج المعروض
- يمكن إغلاق عناصر (element) الـ components والـ directives ذاتيًا (مثل `<UserProfile />`)
- للسمات (attribute) التي تحتوي على محارف معينة (أي `[]` و`()` وغيرها) معنى خاص لدى Angular. راجع [توثيق الـ binding](guide/templates/binding) و[توثيق إضافة مستمعي الأحداث (event listener)](guide/templates/event-listeners) لمزيد من المعلومات.
- للمحرف `@` معنى خاص لدى Angular يُستخدم لإضافة سلوك ديناميكي إلى الـ templates، مثل [الـ control flow](guide/templates/control-flow). ويمكنك إدراج محرف `@` حرفيًا بتهريبه على شكل رمز كيان HTML (`&commat;` أو `&#64;`).
- يتجاهل Angular محارف المسافات البيضاء غير الضرورية ويدمجها. راجع [المسافات البيضاء في الـ templates](guide/templates/whitespace) لمزيد من التفاصيل.
- قد يضيف Angular عُقد (node) تعليقات إلى الصفحة كعناصر نائبة للمحتوى الديناميكي، لكن يمكن للمطورين تجاهلها.

إضافةً إلى ذلك، مع أن معظم صياغة HTML صالحة في الـ templates، فإن Angular لا يدعم العنصر `<script>` في الـ templates. ولمزيد من المعلومات، راجع صفحة [الأمان](best-practices/security).

## ما التالي؟ {#whats-next}

قد تهمك أيضًا المواضيع التالية:

| المواضيع                                                                      | التفاصيل                                                                                 |
| :-------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| [الـ binding للنصوص والخصائص والسمات الديناميكية](guide/templates/binding) | اربط البيانات الديناميكية بالنصوص والخصائص والسمات.                                   |
| [إضافة مستمعي الأحداث (event listener)](guide/templates/event-listeners)                   | استجب للأحداث (event) في الـ templates.                                                    |
| [الـ two-way binding](guide/templates/two-way-binding)                          | يربط قيمةً وينشر التغييرات في الوقت نفسه.                                     |
| [الـ control flow](guide/templates/control-flow)                                | أظهِر العناصر (element) وأخفِها وكررها بشروط.                                           |
| [الـ pipes](guide/templates/pipes)                                              | حوّل البيانات بأسلوب تصريحي (declarative).                                                           |
| [وضع المحتوى الفرعي في الـ slots باستخدام ng-content](guide/templates/ng-content)        | تحكم في كيفية عرض الـ components للمحتوى.                                                  |
| [إنشاء مقاطع الـ template باستخدام ng-template](guide/templates/ng-template)   | صرّح عن مقطع من الـ template.                                                            |
| [تجميع العناصر باستخدام ng-container](guide/templates/ng-container)         | جمّع عدة عناصر معًا أو حدّد موضعًا للعرض.                      |
| [المتغيرات في الـ templates](guide/templates/variables)                         | تعرّف على التصريح عن المتغيرات (variable).                                                      |
| [التحميل المؤجل باستخدام @defer](guide/templates/defer)                       | أنشئ deferrable views باستخدام `@defer`.                                                  |
| [صياغة التعبيرات](guide/templates/expression-syntax)                      | تعرّف على أوجه التشابه والاختلاف بين تعبيرات Angular وJavaScript القياسية. |
| [المسافات البيضاء في الـ templates](guide/templates/whitespace)                       | تعرّف على كيفية تعامل Angular مع المسافات البيضاء.                                                   |
