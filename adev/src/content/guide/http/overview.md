# فهم التواصل مع خدمات الـ backend باستخدام HTTP

تحتاج معظم تطبيقات الواجهة الأمامية إلى التواصل مع خادم (server) عبر بروتوكول HTTP لتنزيل البيانات أو رفعها والوصول إلى خدمات backend أخرى. يوفّر Angular لتطبيقاته الـ API الخاص بالـ HTTP client، وهو صنف (class) الـ service `HttpClient` في `@angular/common/http`.

## ميزات الـ HTTP client service {#http-client-service-features}

يقدّم الـ HTTP client service الميزات الرئيسية التالية:

- إمكانية طلب [قيم استجابة (response) ذات أنواع محددة](guide/http/making-requests#fetching-json-data)
- [معالجة مبسّطة للأخطاء](guide/http/making-requests#handling-request-failure)
- [اعتراض](guide/http/interceptors) الطلبات (request) والاستجابات
- [أدوات اختبار](guide/http/testing) قوية

## ماذا بعد {#whats-next}

<docs-pill-row>
  <docs-pill href="guide/http/setup" title="إعداد HttpClient"/>
  <docs-pill href="guide/http/making-requests" title="إرسال طلبات HTTP"/>
</docs-pill-row>
