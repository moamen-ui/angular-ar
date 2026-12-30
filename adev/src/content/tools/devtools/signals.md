# تصحيح أخطاء الرسم البياني للـ signals

يمكن لتبويب **Components** عرض الرسم البياني الحيّ للـ signals الخاص بالـ component أو الـ directive المحدد.
يوضّح الرسم البياني كيف تعتمد الـ signals والـ computed signals والـ effects والعقد (nodes) التفاعلية (reactive) الأخرى في ذلك الـ component بعضها على بعض، مما يسهّل فهم تدفقات البيانات التفاعلية وتصحيح أخطائها.

<img src="assets/images/guide/devtools/signal-graph.png" alt="لقطة شاشة لتبويب 'Components' في Angular DevTools مع فتح الرسم البياني للـ signals للـ component المحدد. يعرض الرسم البياني عقدة signal متصلة بحواف إلى ثلاث عقد computed يقرؤها الـ template الخاص بالـ component، وخصائص (properties) الـ component مسرودة في شريط جانبي على اليمين.">

## فتح الرسم البياني للـ signals {#open-the-signal-graph}

في تبويب **Components**، حدد component أو directive.
في ترويسة لوحة الخصائص (properties)، انقر على **Show Signal Graph**.
يُفتح الرسم البياني للـ signals بجوار شجرة الـ components.

يمكنك أيضًا الانتقال مباشرةً إلى signal معين: في عرض الخصائص، انقر على زر الرسم البياني للـ signals بجوار الخاصية، أو إذا كان للخاصية أكثر من إجراء، فافتح قائمة إجراءاتها واختر **Show in signal graph**.

يظهر زر **Show Signal Graph** تلقائيًا عندما يدعم التطبيق الذي تفحصه الـ signal graph API — ولا يوجد إعداد لتفعيله.

## قراءة الرسم البياني {#read-the-graph}

تمثل العقد (nodes) في الرسم البياني العقد التفاعلية (reactive) المشاركة في الـ component المحدد:

- **Signal**: signal قابل للكتابة أُنشئ باستخدام `signal()`.
- **Computed**: قيمة مشتقة أُنشئت باستخدام `computed()`.
- **Effect**: side effect أُنشئ باستخدام `effect()` أو `afterRenderEffect()`.
- **Linked signal**: signal قابل للكتابة أُنشئ باستخدام `linkedSignal()`.
- **Template**: الـ template الخاص بالـ component، وهو يقرأ الـ signals عند عرضه.
- **Resource**: تُجمَّع الـ signals التابعة لـ `resource()` أو `rxResource()` في مجموعة قابلة للطي. انقر على **Expand** في عقدة المجموعة لرؤية العقد الفردية بداخلها.

تعرض الخطوط الـ dependencies التفاعلية بين العقد: كل عقدة متصلة بالـ producers التي تقرأ منها (upstream) وبالعقد التابعة التي تقرؤها (downstream).

TIP: تُسمّى العقد بقيمة `debugName` الخاصة بعقدتها التفاعلية. إعطاء الـ signals والـ computeds، وبخاصة الـ effects — التي لا تُسنَد عادةً إلى عضو في الصنف (class) — قيمة `debugName` يجعل قراءة الرسم البياني أسهل بكثير:

```ts
effect(
  () => {
    // ...
  },
  {debugName: 'name in graph'},
);
```

## البحث في الرسم البياني {#search-the-graph}

انقر على أيقونة البحث في شريط أدوات الرسم البياني للعثور على عقدة (node) باسمها.
يبرز Angular DevTools كل التطابقات ويتيح لك التنقل بينها.

## فحص عقدة {#inspect-a-node}

انقر على عقدة (node) لفتح لوحة تفاصيلها، وهي تعرض القيمة الحالية للعقدة على شكل شجرة (tree) قابلة للتوسيع، وتتيح الإجراءات التالية:

- **View source**: الانتقال إلى تعريف العقدة في تبويب Sources (Chrome) أو تبويب Debugger (Firefox). يكون هذا الإجراء معطَّلًا عندما لا يتوفر موقع المصدر.
- **Set breakpoint**: إيقاف التنفيذ مؤقتًا عند تحديث الـ signal. نقاط التوقف متاحة فقط في المتصفحات المبنية على Chromium.
- **Watch signal**: تسجيل تحديثات الـ signal وإبطالاتها في وحدة التحكم (console) الخاصة بالمتصفح. انقر على الإجراء مرة أخرى لإيقاف المراقبة.
- **Highlight upstream / downstream**: تتبّع مسارات الـ dependencies الخاصة بالعقدة أو العقد التابعة لها.

إذا كان الـ component لا يستخدم أي signals، يعرض Angular DevTools رسالة "No signals in this component" بدلًا من الرسم البياني.

## دعم الإصدارات {#version-support}

يتطلب الرسم البياني للـ signals تطبيقًا مبنيًا بـ Angular 19 أو أحدث ويعمل في وضع التطوير.
