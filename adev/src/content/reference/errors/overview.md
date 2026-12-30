# موسوعة الأخطاء

## أخطاء وقت التشغيل {#runtime-errors}

| الرمز     | الاسم                                                                                |
| :-------- | :----------------------------------------------------------------------------------- |
| `NG0100`  | [تغيّر التعبير (expression) بعد التحقق منه](errors/NG0100)                           |
| `NG0200`  | [الـ dependency الدائري في الـ dependency injection](errors/NG0200)                        |
| `NG0201`  | [لم يُعثر على provider](errors/NG0201)                                               |
| `NG0203`  | [يجب استدعاء `inject()` من الـ injection context](errors/NG0203)                         |
| `NG0204`  | [الـ injection token غير صالح](errors/NG0204)                                            |
| `NG0205`  | [دُمِّر الـ injector بالفعل](errors/NG0205)                                          |
| `NG0207`  | [استخدام EnvironmentProviders في سياق خاطئ](errors/NG0207)                           |
| `NG0209`  | [الـ multi provider غير صالح](errors/NG0209)                                             |
| `NG0300`  | [تعارض الـ selectors](errors/NG0300)                                                 |
| `NG0301`  | [لم يُعثر على التصدير](errors/NG0301)                                                |
| `NG0302`  | [لم يُعثر على الـ pipe](errors/NG0302)                                               |
| `NG0318`  | [قيمة غير صالحة في الـ style property binding](errors/NG0318)                     |
| `NG0401`  | [المنصة مفقودة](errors/NG0401)                                                       |
| `NG0403`  | [الـ NgModule المستخدم في الـ bootstrap لا يحدد الـ component الذي يجب تهيئته](errors/NG0403) |
| `NG0500`  | [عدم تطابق العقد (node) أثناء الـ hydration](errors/NG0500)                          |
| `NG0501`  | [عقد شقيقة مفقودة أثناء الـ hydration](errors/NG0501)                                |
| `NG0502`  | [عقدة مفقودة أثناء الـ hydration](errors/NG0502)                                     |
| `NG0503`  | [إسقاط غير مدعوم لعقد DOM أثناء الـ hydration](errors/NG0503)                        |
| `NG0504`  | [خيار تخطي الـ hydration مطبَّق على عقدة غير صالحة](errors/NG0504)                   |
| `NG0505`  | [لا توجد معلومات hydration في استجابة (response) الخادم (server)](errors/NG0505)    |
| `NG0506`  | [يظل NgZone غير مستقر](errors/NG0506)                                                |
| `NG0507`  | [تغيّر محتوى HTML بعد SSR](errors/NG0507)                                            |
| `NG0509`  | [عقدة مفقودة على المسار أثناء الـ hydration](errors/NG0509)                          |
| `NG0512`  | [نص مفقود أثناء الـ hydration](errors/NG0512)                                        |
| `NG0600`  | [كتابة في الـ signal ضمن سياق غير مسموح](errors/NG0600)                              |
| `NG0602`  | [استدعاء دالة (function) غير مسموح به داخل سياق تفاعلي (reactive context)](errors/NG0602) |
| `NG0750`  | [فشل تحميل الـ dependencies لـ @defer](errors/NG0750)                         |
| `NG0751`  | [سلوك @defer عند تفعيل HMR](errors/NG0751)                                           |
| `NG0904`  | [استخدام قيمة غير آمنة في سياق عنوان مورد](errors/NG0904)                            |
| `NG0910`  | [الـ bindings غير الآمنة على عنصر](errors/NG0910)                                  |
| `NG0912`  | [تعارض في توليد معرّف الـ component](errors/NG0912)                                  |
| `NG0913`  | [تحذيرات أداء وقت التشغيل (runtime)](errors/NG0913)                                  |
| `NG0919`  | [اكتُشف dependency دائري](errors/NG0919)                                             |
| `NG0950`  | [قراءة input مطلوب قبل تعيين قيمة له](errors/NG0950)                                 |
| `NG0951`  | [نتيجة child query مطلوبة لكن لا توجد قيمة متاحة](errors/NG0951)                     |
| `NG0955`  | [أنتج تعبير التتبّع مفاتيح مكررة في مجموعة (collection) معينة](errors/NG0955)        |
| `NG0956`  | [تسبب تعبير التتبّع في إعادة إنشاء بنية DOM](errors/NG0956)                          |
| `NG0957`  | [المجموعة المستخدمة في @for غير قابلة للتكرار](errors/NG0957)                        |
| `NG0991`  | [اكتمل الـ resource قبل إنتاج قيمة](errors/NG0991)                                   |
| `NG01002` | [قيمة الـ control مفقودة](errors/NG01002)                                            |
| `NG01055` | [الـ control الخاص بـ `formControlName` مفقود](errors/NG01055)                       |
| `NG01101` | [نوع (type) إرجاع خاطئ لـ validator غير متزامن (asynchronous)](errors/NG01101)       |
| `NG01203` | [الـ value accessor مفقود](errors/NG01203)                                           |
| `NG01354` | [لا يستطيع NgModel في الـ component الابن (child) الوصول إلى نموذج الأب (parent)](errors/NG01354) |
| `NG01902` | [حقل يتيم في الـ signal forms](errors/NG01902)                                       |
| `NG01904` | [حقل مصفوفة (array) يتيم في الـ signal forms](errors/NG01904)                        |
| `NG02200` | [مُقارِن القوائم القابلة للتكرار (iterable differ) مفقود](errors/NG02200)            |
| `NG02800` | [دعم JSONP في إعداد HttpClient](errors/NG02800)                                      |
| `NG02802` | [ترويسات لم ينقلها HttpTransferCache](errors/NG02802)                                |
| `NG02825` | [جسم استجابة Fetch يتجاوز الحد المهيأ](errors/NG02825)                              |
| `NG05000` | [الـ hydration مع نسخة Zone.js غير مدعومة.](errors/NG05000)                          |
| `NG05101` | [لم يُعثر على plugin لمدير الأحداث (event) يخص الحدث](errors/NG05101)                |
| `NG05102` | [هدف حدث غير مدعوم](errors/NG05102)                                                  |
| `NG05104` | [لم يُعثر على العنصر الجذر.](errors/NG05104)                                         |
| `NG05106` | [لم يُعثر على العقدة المرجعية للإدراج](errors/NG05106)                               |
| `NG05201` | [تمرير عنوان مورد غير آمن إلى DomSanitizer](errors/NG05201)                          |
| `NG05703` | [تغيير مريب في أصل العنوان أثناء SSR](errors/NG05703)                                |

## أخطاء المصرِّف {#compiler-errors}

| الرمز    | الاسم                                                       |
| :------- | :---------------------------------------------------------- |
| `NG1001` | [الوسيط (argument) ليس قيمة حرفية](errors/NG1001)           |
| `NG2003` | [الـ token مفقود](errors/NG2003)                            |
| `NG2009` | [الـ selector الخاص بـ Shadow DOM غير صالح](errors/NG2009)  |
| `NG3003` | [اكتُشفت حلقة استيراد](errors/NG3003)                       |
| `NG6100` | [النمط الخاطئ: ضبط NgModule.id على module.id](errors/NG6100)|
| `NG8001` | [عنصر (element) غير صالح](errors/NG8001)                    |
| `NG8002` | [سمة (attribute) غير صالحة](errors/NG8002)                  |
| `NG8003` | [هدف المرجع مفقود](errors/NG8003)                           |
| `NG8011` | [الـ control flow يمنع الـ content projection](errors/NG8011) |
| `NG8022` | [استخدام binding غير مدعوم على حقل نموذج](errors/NG8022)    |
| `NG8023` | [عدة components تطابق العنصر نفسه](errors/NG8023)           |
| `NG8024` | [تعارض في الـ binding الخاص بالـ host directive](errors/NG8024) |
