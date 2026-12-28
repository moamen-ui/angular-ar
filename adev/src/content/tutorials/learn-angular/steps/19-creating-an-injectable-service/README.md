# إنشاء خدمة قابلة للحقن

حقن التبعيات (dependency injection أو DI) في Angular من أقوى ميزات إطار العمل. انظر إلى حقن التبعيات على أنه قدرة Angular على _توفير_ الموارد التي يحتاج إليها تطبيقك في وقت التشغيل (runtime). وقد تكون التبعية (dependency) خدمة أو موارد أخرى.

NOTE: تعرّف على المزيد حول [حقن التبعيات في دليل الأساسيات](/essentials/dependency-injection).

في هذا النشاط، ستتعلم كيف تنشئ خدمة (service) `injectable`.

<hr>

من طرق استخدام الخدمة أن تكون وسيلةً للتفاعل مع البيانات والواجهات البرمجية (APIs). ولجعل الخدمة قابلة لإعادة الاستخدام، ينبغي أن تُبقي المنطق داخل الخدمة وتشاركها في أنحاء التطبيق عند الحاجة.

لجعل صنف (class) مؤهَّلًا لأن يحقنه نظام حقن التبعيات، استخدم المزخرِف (decorator) `@Service`. على سبيل المثال:

```ts {highlight:[1]}
@Service()
class UserService {
  // methods to retrieve and return data
}
```

يُعلِّم المزخرِف `@Service` الصنف على أنه خدمة، ويُبلغ نظام حقن التبعيات بأنه يمكن الوصول إلى `UserService` من أي مكان في تطبيقك. ويوفّر Angular الخدمة افتراضيًا في تطبيقك بأكمله، لذا لا تحتاج إلى كتابة أي إعدادات إضافية.

NOTE: يوفّر `@Service` الصنف افتراضيًا في الحاقن (injector) الجذر. وإذا أردت توفيره يدويًا، لحصره مثلًا في مسار أو مكوّن (component) بعينه، فاضبط `autoProvided: false`. تعرّف على المزيد في [دليل إنشاء الخدمات واستخدامها](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator).

حسنًا، جرّب بنفسك:

<docs-workflow>

<docs-step title="أضف المزخرِف `@Service` {#add-the-service-decorator}">
حدّث الشيفرة في `car.service.ts` بإضافة المزخرِف `@Service()` إلى الصنف `CarService`.

TIP: استخدم المثال أعلاه لمعرفة الصياغة الصحيحة.

</docs-step>

</docs-workflow>

أحسنت 👍 أصبحت هذه الخدمة الآن `injectable` ويمكنها الانضمام إلى العمل. والآن وقد صارت الخدمة `injectable`، لنجرّب حقنها في مكوّن 👉
