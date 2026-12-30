# إعداد `HttpClient`

`HttpClient` متاح للحقن افتراضيًا في Angular v21 والإصدارات الأحدث.

## توفير `HttpClient` عبر الـ dependency injection {#providing-httpclient-through-dependency-injection}

يمكنك استخدام الدالة المساعدة `provideHttpClient` لإعداد مجموعة ميزات HTTP الافتراضية أو لإضافة ميزات في مصفوفة `providers` للتطبيق في `app.config.ts`.

```ts
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(/* add features here, such as withInterceptors(...) */)],
};
```

أما إذا كان تطبيقك يستخدم الـ bootstrap المعتمد على NgModule، فيمكنك تضمين `provideHttpClient` في الـ providers الخاصة بـ NgModule الخاص بتطبيقك لإعداد مجموعة ميزات HTTP الافتراضية أو لإضافة ميزات:

```ts
@NgModule({
  providers: [provideHttpClient(/* add features here, such as withInterceptors(...) */)],
  // ... other application configuration
})
export class AppModule {}
```

يمكنك بعد ذلك حقن (inject) الـ service `HttpClient` بوصفه dependency للـ components أو الـ services أو الأصناف (class) الأخرى:

```ts
@Service()
export class ConfigService {
  private http = inject(HttpClient);
  // This service can now make HTTP requests via `this.http`.
}
```

## إعداد ميزات `HttpClient` {#configuring-features-of-httpclient}

تقبل `provideHttpClient` قائمة من إعدادات الميزات الاختيارية لتفعيل جوانب مختلفة من العميل (client) أو إعدادها. يشرح هذا القسم الميزات الاختيارية وطريقة استخدامها.

### `withXhr`

```ts
export const appConfig: ApplicationConfig = {
  providers: [provideHttpClient(withXhr())],
};
```

افتراضيًا، يستخدم `HttpClient` الـ API [`fetch`](https://developer.mozilla.org/docs/Web/API/Fetch_API) لإرسال الطلبات (request). أما الميزة `withXhr` فتحوّل العميل (client) إلى استخدام الـ API [`XMLHttpRequest`](https://developer.mozilla.org/docs/Web/API/XMLHttpRequest) بدلًا منه.

الـ API `fetch` أحدث، وهو متاح في بعض البيئات التي لا تدعم `XMLHttpRequest`. لكن له بعض القيود، مثل عدم إنتاج أحداث (event) تقدم الرفع.

<docs-callout critical title="لا تستخدم `withXhr` في بيئات الـ server-side rendering (SSR)">

دعم XHR على الخادم (server) **مهمل (deprecated)** ومن المقرر إزالته في Angular 23. فمكتبة `xhr2` التي يقوم عليها لا تتعامل مع عمليات إعادة التوجيه بأمان: إذ يمكنها تمرير ترويسات `Authorization` عند إعادة التوجيه إلى أصل مختلف، وهي عرضة لهجمات حجب الخدمة (DoS) عبر حلقات إعادة التوجيه. في تطبيقات SSR، استخدم الـ backend الافتراضي `fetch` بدلًا من ذلك.

</docs-callout>

### `withInterceptors(...)`

تُعِدّ `withInterceptors` مجموعة دوال (function) الـ interceptors التي ستعالج الطلبات (request) المرسلة عبر `HttpClient`. لمزيد من المعلومات، راجع [دليل الـ interceptors](guide/http/interceptors).

### `withInterceptorsFromDi()`

تضمّن `withInterceptorsFromDi` النمط الأقدم من الـ interceptors القائمة على الأصناف (class) في إعداد `HttpClient`. لمزيد من المعلومات، راجع [دليل الـ interceptors](guide/http/interceptors).

HELPFUL: للـ interceptors الدالية (عبر `withInterceptors`) ترتيب أكثر قابلية للتوقع، ونوصي بها بدلًا من الـ interceptors القائمة على الـ dependency injection (DI).

### `withRequestsMadeViaParent()`

افتراضيًا، عندما تُعِدّ `HttpClient` باستخدام `provideHttpClient` داخل injector معيّن، فإن هذا الإعداد يتجاوز أي إعداد لـ `HttpClient` قد يكون موجودًا في الـ injector الأب (parent).

عندما تضيف `withRequestsMadeViaParent()`، يُعَدّ `HttpClient` ليمرر الطلبات (request) بدلًا من ذلك إلى نسخة `HttpClient` في الـ injector الأب، بعد مرورها بأي interceptors مُعَدّة في هذا المستوى. يفيدك هذا إذا أردت _إضافة_ interceptors في injector ابن (child) مع استمرار إرسال الطلب عبر interceptors الـ injector الأب.

CRITICAL: يجب أن تُعِدّ نسخة من `HttpClient` في مستوى أعلى من الـ injector الحالي، وإلا فلن يكون هذا الخيار صالحًا وستحصل على خطأ وقت التشغيل (runtime) عند محاولة استخدامه.

### `withJsonpSupport()`

<docs-callout critical title="JSONP مهمل">

`withJsonpSupport` و`HttpClientJsonpModule` والدالة `.jsonp()` في `HttpClient` مهملة (deprecated)، لأن JSONP قد يسبب ثغرات البرمجة النصية عبر المواقع (XSS). استخدم بدلًا من ذلك طلبات (request) HTTP القياسية مع [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS).

</docs-callout>

يؤدي تضمين `withJsonpSupport` إلى تفعيل الدالة `.jsonp()` في `HttpClient`، التي ترسل طلب GET وفق [اصطلاح JSONP](https://en.wikipedia.org/wiki/JSONP) لتحميل البيانات من نطاقات أخرى.

HELPFUL: يُفضَّل استخدام [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) بدلًا من JSONP لإرسال الطلبات عبر النطاقات متى أمكن.

### `withXsrfConfiguration(...)`

يتيح تضمين هذا الخيار تخصيص وظيفة الحماية من XSRF المدمجة في `HttpClient`. لمزيد من المعلومات، راجع [دليل الأمان](best-practices/security).

### `withNoXsrfProtection()`

يؤدي تضمين هذا الخيار إلى تعطيل وظيفة الحماية من XSRF المدمجة في `HttpClient`. لمزيد من المعلومات، راجع [دليل الأمان](best-practices/security).

## الإعداد المعتمد على `HttpClientModule` {#httpclientmodule-based-configuration}

قد تُعِدّ بعض التطبيقات `HttpClient` باستخدام الـ API الأقدم المعتمد على الـ NgModules.

يسرد هذا الجدول الـ NgModules المتاحة من `@angular/common/http` وعلاقتها بدوال (function) إعداد الـ providers المذكورة أعلاه.

| **NgModule**                            | المكافئ في `provideHttpClient()`                         |
| --------------------------------------- | -------------------------------------------------------- |
| `HttpClientModule`                      | `provideHttpClient(withInterceptorsFromDi(), withXhr())` |
| `HttpClientJsonpModule` (مهمل)          | `withJsonpSupport()` (مهمل)                              |
| `HttpClientXsrfModule.withOptions(...)` | `withXsrfConfiguration(...)`                             |
| `HttpClientXsrfModule.disable()`        | `withNoXsrfProtection()`                                 |

NOTE: الوحدتان `HttpClientModule` و`HttpClientXsrfModule` مهملتان (deprecated) أيضًا. استخدم بدلًا منهما `provideHttpClient` مع الميزات المقابلة.

<docs-callout important title="توخَّ الحذر عند استخدام HttpClientModule في عدة injectors">
عندما تكون `HttpClientModule` موجودة في عدة injectors، يكون سلوك الـ interceptors غير محدد بدقة، ويعتمد على الخيارات المستخدمة وترتيب الـ providers والاستيرادات.

يُفضَّل استخدام `provideHttpClient` في الإعدادات التي تضم عدة injectors، لأن سلوكها أكثر استقرارًا. راجع ميزة `withRequestsMadeViaParent` أعلاه.
</docs-callout>
