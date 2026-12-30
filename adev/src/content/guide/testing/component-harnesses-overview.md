# نظرة عامة على الـ component harnesses

<strong>الـ component harness</strong> هو صنف (class) يتيح للاختبارات التفاعل مع الـ components بالطريقة التي يتفاعل بها المستخدم النهائي، وذلك عبر API مدعوم. يمكنك إنشاء test harnesses لأي component، من العناصر الصغيرة القابلة لإعادة الاستخدام إلى الصفحات الكاملة.

توفّر الـ harnesses فوائد عدة:

- تجعل الاختبارات أقل هشاشة لأنها تعزل نفسها عن تفاصيل تنفيذ الـ component، مثل بنية الـ DOM فيه
- تجعل الاختبارات أسهل قراءةً وصيانةً
- يمكن استخدامها عبر بيئات اختبار متعددة

```ts
// Example of test with a harness for a component called MyButtonComponent
it('should load button with exact text', async () => {
  const button = await loader.getHarness(MyButtonComponentHarness);
  expect(await button.getText()).toBe('Confirm');
});
```

تفيد الـ component harnesses بصفة خاصة في عناصر واجهة المستخدم المشتركة. فكثيرًا ما يكتب المطوّرون اختبارات تعتمد على تفاصيل التنفيذ الداخلية (private) لهذه العناصر، مثل بنية الـ DOM وأصناف CSS. وتجعل هذه الـ dependencies الاختبارات هشة وصعبة الصيانة. وتقدم الـ harnesses بديلًا، وهو API مدعوم يتفاعل مع العنصر بالطريقة نفسها التي يتفاعل بها المستخدم النهائي. وبذلك تصبح تغييرات تنفيذ العنصر أقل عرضة لكسر اختبارات المستخدمين. على سبيل المثال، يوفّر [Angular Material](https://material.angular.dev/components/categories) test harness لكل component في المكتبة.

تدعم الـ component harnesses بيئات اختبار متعددة. يمكنك استخدام تنفيذ الـ harness نفسه في اختبارات الوحدة (unit test) والاختبارات الشاملة (end-to-end test). فلا يحتاج كُتّاب الاختبارات إلا إلى تعلّم API واحد، ولا يضطر مؤلفو الـ components إلى صيانة تنفيذين منفصلين لاختبارات الوحدة وللاختبارات الشاملة.

يمكن تصنيف كثير من المطوّرين ضمن إحدى الفئات التالية: كُتّاب الاختبارات، ومؤلفو الـ component harnesses، ومؤلفو بيئات الـ harness. استخدم الجدول أدناه للعثور على القسم الأنسب لك في هذا الدليل بناءً على هذه الفئات:

| نوع المطوّر                  | الوصف                                                                                                                                                                                                                                                                                                    | القسم المناسب                                                                                                |
| :-------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| كُتّاب الاختبارات               | مطوّرون يستخدمون الـ component harnesses التي كتبها غيرهم لاختبار تطبيقهم. على سبيل المثال، قد يكون ذلك مطوّر تطبيقات يستخدم component من نوع menu من طرف ثالث ويحتاج إلى التفاعل مع الـ menu في اختبار وحدة.                                                                                                                      | [استخدام الـ component harnesses في الاختبارات](guide/testing/using-component-harnesses)                          |
| مؤلفو الـ component harnesses     | مطوّرون يتولّون صيانة بعض الـ components القابلة لإعادة الاستخدام في Angular ويريدون إنشاء test harness ليستخدمه مستخدموها في اختباراتهم. على سبيل المثال، مؤلف مكتبة components في Angular من طرف ثالث، أو مطوّر يصون مجموعة من الـ components المشتركة لتطبيق Angular كبير.                                             | [إنشاء harnesses للـ components](guide/testing/creating-component-harnesses)                                      |
| مؤلفو بيئات الـ harness           | مطوّرون يريدون إضافة دعم استخدام الـ component harnesses في بيئات اختبار إضافية. للاطلاع على معلومات حول بيئات الاختبار المدعومة تلقائيًا دون إعداد إضافي، راجع [بيئات الـ test harness والمحمّلات](guide/testing/using-component-harnesses#test-harness-environments-and-loaders). | [إضافة الدعم لبيئات اختبار إضافية](guide/testing/component-harnesses-testing-environments) |

للاطلاع على المرجع الكامل للـ API، راجع [صفحة مرجع الـ API للـ component harnesses في Angular CDK](/api#angular_cdk_testing).
