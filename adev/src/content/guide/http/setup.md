# إعداد `HttpClient`

`HttpClient` متاح للحقن افتراضيًا في Angular v21 والإصدارات الأحدث.

## توفير `HttpClient` عبر حقن التبعيات {#providing-httpclient-through-dependency-injection}

يمكنك استخدام الدالة المساعدة `provideHttpClient` لإعداد مجموعة ميزات HTTP الافتراضية أو لإضافة ميزات في مصفوفة `providers` للتطبيق في `app.config.ts`.

```ts
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(/* add features here, such as withInterceptors(...) */)],
};
```

أما إذا كان تطبيقك يستخدم الإقلاع المعتمد على NgModule، فيمكنك تضمين `provideHttpClient` في مزوّدات NgModule الخاص بتطبيقك لإعداد مجموعة ميزات HTTP الافتراضية أو لإضافة ميزات:

```ts
@NgModule({
  providers: [provideHttpClient(/* add features here, such as withInterceptors(...) */)],
  // ... other application configuration
})
export class AppModule {}
```

يمكنك بعد ذلك حقن (inject) الخدمة `HttpClient` بوصفها تبعية لمكوّناتك أو خدماتك أو أصنافك الأخرى:

```ts
@Service()
export class ConfigService {
  private http = inject(HttpClient);
  // This service can now make HTTP requests via `this.http`.
}
```

## إعداد ميزات `HttpClient` {#configuring-features-of-httpclient}

تقبل `provideHttpClient` قائمة من إعدادات الميزات الاختيارية لتفعيل جوانب مختلفة من العميل أو إعدادها. يشرح هذا القسم الميزات الاختيارية وطريقة استخدامها.

### `withXhr`

```ts
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withXhr())],
};
```

افتراضيًا، يستخدم `HttpClient` واجهة [`fetch`](https://developer.mozilla.org/docs/Web/API/Fetch_API) لإرسال الطلبات. أما الميزة `withXhr` فتحوّل العميل إلى استخدام واجهة [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest) بدلًا منها.

`fetch` واجهة أحدث، وهي متاحة في بعض البيئات التي لا تدعم `XMLHttpRequest`. لكن لها بعض القيود، مثل عدم إنتاج أحداث تقدم الرفع.

<docs-callout critical title="لا تستخدم `withXhr` في بيئات العرض من جهة الخادم (SSR)">

دعم XHR على الخادم **مهمل** ومن المقرر إزالته في Angular 23. فمكتبة `xhr2` التي يقوم عليها لا تتعامل مع عمليات إعادة التوجيه بأمان: إذ يمكنها تمرير ترويسات `Authorization` عند إعادة التوجيه إلى أصل مختلف، وهي عرضة لهجمات حجب الخدمة (DoS) عبر حلقات إعادة التوجيه. في تطبيقات SSR، استخدم الواجهة الخلفية الافتراضية `fetch` بدلًا من ذلك.

</docs-callout>

### `withInterceptors(...)`

تُعِدّ `withInterceptors` مجموعة دوال المعترِضات (interceptors) التي ستعالج الطلبات المرسلة عبر `HttpClient`. لمزيد من المعلومات، راجع [دليل المعترِضات](guide/http/interceptors).

### `withInterceptorsFromDi()`

تضمّن `withInterceptorsFromDi` النمط الأقدم من المعترِضات القائمة على الأصناف في إعداد `HttpClient`. لمزيد من المعلومات، راجع [دليل المعترِضات](guide/http/interceptors).

HELPFUL: للمعترِضات الدالية (عبر `withInterceptors`) ترتيب أكثر قابلية للتوقع، ونوصي بها بدلًا من المعترِضات القائمة على حقن التبعيات (DI).

### `withRequestsMadeViaParent()`

افتراضيًا، عندما تُعِدّ `HttpClient` باستخدام `provideHttpClient` داخل حاقن (injector) معيّن، فإن هذا الإعداد يتجاوز أي إعداد لـ `HttpClient` قد يكون موجودًا في الحاقن الأب.

عندما تضيف `withRequestsMadeViaParent()`، يُعَدّ `HttpClient` ليمرر الطلبات بدلًا من ذلك إلى نسخة `HttpClient` في الحاقن الأب، بعد مرورها بأي معترِضات مُعَدّة في هذا المستوى. يفيدك هذا إذا أردت _إضافة_ معترِضات في حاقن ابن مع استمرار إرسال الطلب عبر معترِضات الحاقن الأب.

CRITICAL: يجب أن تُعِدّ نسخة من `HttpClient` في مستوى أعلى من الحاقن الحالي، وإلا فلن يكون هذا الخيار صالحًا وستحصل على خطأ وقت التشغيل عند محاولة استخدامه.

### `withJsonpSupport()`

<docs-callout critical title="JSONP مهمل">

`withJsonpSupport` و`HttpClientJsonpModule` والدالة `.jsonp()` في `HttpClient` مهملة، لأن JSONP قد يسبب ثغرات البرمجة النصية عبر المواقع (XSS). استخدم بدلًا من ذلك طلبات HTTP القياسية مع [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS).

</docs-callout>

يؤدي تضمين `withJsonpSupport` إلى تفعيل الدالة `.jsonp()` في `HttpClient`، التي ترسل طلب GET وفق [اصطلاح JSONP](https://en.wikipedia.org/wiki/JSONP) لتحميل البيانات من نطاقات أخرى.

HELPFUL: يُفضَّل استخدام [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) بدلًا من JSONP لإرسال الطلبات عبر النطاقات متى أمكن.

### `withXsrfConfiguration(...)`

يتيح تضمين هذا الخيار تخصيص وظيفة الحماية من XSRF المدمجة في `HttpClient`. لمزيد من المعلومات، راجع [دليل الأمان](best-practices/security).

### `withNoXsrfProtection()`

يؤدي تضمين هذا الخيار إلى تعطيل وظيفة الحماية من XSRF المدمجة في `HttpClient`. لمزيد من المعلومات، راجع [دليل الأمان](best-practices/security).

## الإعداد المعتمد على `HttpClientModule` {#httpclientmodule-based-configuration}

قد تُعِدّ بعض التطبيقات `HttpClient` باستخدام API الأقدم المعتمدة على وحدات NgModule.

يسرد هذا الجدول وحدات NgModule المتاحة من `@angular/common/http` وعلاقتها بدوال إعداد المزوّدات المذكورة أعلاه.

| **NgModule**                            | المكافئ في `provideHttpClient()`                         |
| --------------------------------------- | -------------------------------------------------------- |
| `HttpClientModule`                      | `provideHttpClient(withInterceptorsFromDi(), withXhr())` |
| `HttpClientJsonpModule` (مهمل)          | `withJsonpSupport()` (مهمل)                              |
| `HttpClientXsrfModule.withOptions(...)` | `withXsrfConfiguration(...)`                             |
| `HttpClientXsrfModule.disable()`        | `withNoXsrfProtection()`                                 |

NOTE: الوحدتان `HttpClientModule` و`HttpClientXsrfModule` مهملتان أيضًا. استخدم بدلًا منهما `provideHttpClient` مع الميزات المقابلة.

<docs-callout important title="توخَّ الحذر عند استخدام HttpClientModule في عدة حواقن">
عندما تكون `HttpClientModule` موجودة في عدة حواقن، يكون سلوك المعترِضات غير محدد بدقة، ويعتمد على الخيارات المستخدمة وترتيب المزوّدات والاستيرادات.

يُفضَّل استخدام `provideHttpClient` في الإعدادات متعددة الحواقن، لأن سلوكها أكثر استقرارًا. راجع ميزة `withRequestsMadeViaParent` أعلاه.
</docs-callout>
