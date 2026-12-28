# فهم التواصل مع خدمات الواجهة الخلفية باستخدام HTTP

تحتاج معظم تطبيقات الواجهة الأمامية إلى التواصل مع خادم عبر بروتوكول HTTP لتنزيل البيانات أو رفعها والوصول إلى خدمات خلفية أخرى. يوفّر Angular لتطبيقاته واجهة برمجية لعميل HTTP، وهو صنف الخدمة `HttpClient` في `@angular/common/http`.

## ميزات خدمة عميل HTTP {#http-client-service-features}

تقدّم خدمة عميل HTTP (HTTP client) الميزات الرئيسية التالية:

- إمكانية طلب [قيم استجابة ذات أنواع محددة](guide/http/making-requests#fetching-json-data)
- [معالجة مبسّطة للأخطاء](guide/http/making-requests#handling-request-failure)
- [اعتراض](guide/http/interceptors) الطلبات والاستجابات
- [أدوات اختبار](guide/http/testing) قوية

## ماذا بعد {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/http/setup" title="إعداد HttpClient"/>
  <docs-pill href="guide/http/making-requests" title="إرسال طلبات HTTP"/>
</docs-pill-row>
