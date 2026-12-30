# إنشاء service قابل للحقن

الـ dependency injection (DI) في Angular من أقوى ميزات إطار العمل (framework). انظر إلى الـ dependency injection على أنه قدرة Angular على _توفير_ الموارد التي يحتاج إليها تطبيقك في وقت التشغيل (runtime). وقد يكون الـ dependency هو service أو موارد أخرى.

NOTE: تعرّف على المزيد حول [الـ dependency injection في دليل الأساسيات](/essentials/dependency-injection).

في هذا النشاط، ستتعلم كيف تنشئ service `injectable`.

<hr>

من طرق استخدام الـ service أن يكون وسيلةً للتفاعل مع البيانات والـ APIs. ولجعل الـ service قابلًا لإعادة الاستخدام، ينبغي أن تُبقي المنطق داخل الـ service وتشاركه في أنحاء التطبيق عند الحاجة.

لجعل صنف (class) مؤهَّلًا لأن يحقنه نظام الـ DI، استخدم الـ decorator `@Service`. على سبيل المثال:

```ts {highlight:[1]}
@Service()
class UserService {
  // methods to retrieve and return data
}
```

يُعلِّم الـ decorator `@Service` الصنف على أنه service، ويُبلغ نظام الـ DI بأنه يمكن الوصول إلى `UserService` من أي مكان في تطبيقك. ويوفّر Angular الـ service افتراضيًا في تطبيقك بأكمله، لذا لا تحتاج إلى كتابة أي إعدادات إضافية.

NOTE: يوفّر `@Service` الصنف افتراضيًا في الـ root injector. وإذا أردت توفيره يدويًا، لحصره مثلًا في route أو component بعينه، فاضبط `autoProvided: false`. تعرّف على المزيد في [دليل إنشاء الـ services واستخدامها](guide/di/creating-and-using-services#using-the-service-vs-injectable-decorator).

حسنًا، جرّب بنفسك:

<docs-workflow>

<docs-step title="أضف الـ decorator `@Service` {#add-the-service-decorator}">
حدّث الشيفرة في `car.service.ts` بإضافة الـ decorator `@Service()` إلى الصنف `CarService`.

TIP: استخدم المثال أعلاه لمعرفة الصياغة (syntax) الصحيحة.

</docs-step>

</docs-workflow>

أحسنت 👍 أصبح هذا الـ service الآن `injectable` ويمكنه الانضمام إلى العمل. والآن وقد صار الـ service `injectable`، لنجرّب حقنه في الـ component 👉
