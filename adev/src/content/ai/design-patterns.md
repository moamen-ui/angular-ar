# أنماط التصميم لحزم SDK للذكاء الاصطناعي وللـ APIs الخاصة بالـ signals

يطرح التعامل مع الـ APIs الخاصة بالذكاء الاصطناعي ونماذج اللغة الكبيرة (Large Language Model أو LLM) تحديات فريدة، مثل إدارة العمليات غير المتزامنة (asynchronous)، والتعامل مع بيانات الـ streaming، وتصميم تجربة استخدام سريعة الاستجابة لطلبات (request) الشبكة التي قد تكون بطيئة أو غير موثوقة. توفر الـ [signals](guide/signals) في Angular والـ API [`resource`](guide/signals/resource) أدوات قوية لحل هذه المشكلات بأناقة.

## تشغيل الطلبات باستخدام الـ signals {#triggering-requests-with-signals}

من الأنماط الشائعة عند التعامل مع المطالبات (prompts) التي يقدمها المستخدم فصلُ إدخال المستخدم المباشر عن القيمة المرسَلة التي تُطلق استدعاء الـ API.

1. خزّن إدخال المستخدم الخام في signal أثناء كتابته
2. عندما يرسل المستخدم (مثلًا بالنقر على زر)، حدّث signal ثانيًا بمحتوى الـ signal الأول.
3. استخدم الـ signal الثاني في حقل **`params`** في `resource`.

يضمن هذا الإعداد ألا تعمل دالة **`loader`** الخاصة بالـ resource إلا عندما يرسل المستخدم مطالبته صراحةً، لا مع كل ضغطة مفتاح. ويمكنك استخدام signals إضافية كمعاملات (parameter)، مثل `sessionId` أو `userId` (وقد تفيد في إنشاء جلسات LLM دائمة)، داخل حقل `loader`. بهذه الطريقة، يستخدم الطلب (request) دائمًا القيم الحالية لهذه المعاملات دون إعادة تشغيل الدالة (function) غير المتزامنة (asynchronous) المعرَّفة في حقل `loader`.

توفر كثير من حزم SDK للذكاء الاصطناعي دوال مساعدة لإجراء استدعاءات الـ API. فمثلًا، تتيح مكتبة عميل (client) Genkit دالة `runFlow` لاستدعاء تدفقات (flows) Genkit، ويمكنك استدعاؤها من `loader` الخاص بالـ resource. أما للـ APIs الأخرى، فيمكنك استخدام [`httpResource`](guide/signals/resource#reactive-data-fetching-with-httpresource).

يوضّح المثال التالي `resource` يجلب أجزاء من قصة أنشأها الذكاء الاصطناعي. لا يعمل `loader` إلا عند تغيّر الـ signal `storyInput`.

```ts
// A resource that fetches three parts of an AI generated story
storyResource = resource({
  // The default value to use before the first request or on error
  defaultValue: DEFAULT_STORY,
  // The loader is re-triggered when this signal changes
  params: () => this.storyInput(),
  // The async function to fetch data
  loader: ({params}): Promise<StoryData> => {
    // The params value is the current value of the storyInput signal
    const url = this.endpoint();
    return runFlow({
      url,
      input: {
        userInput: params,
        sessionId: this.storyService.sessionId(), // Read from another signal
      },
    });
  },
});
```

## تحضير بيانات LLM للـ templates {#preparing-llm-data-for-templates}

يمكنك ضبط الـ APIs الخاصة بـ LLM لتُرجع بيانات منظَّمة. ويوفر تحديد أنواع `resource` بدقة (strongly typed) لتطابق المخرجات المتوقعة من LLM أمانَ الأنواع (type safety) أفضل وإكمالًا تلقائيًا في المحرر.

لإدارة الحالة (state) المشتقة من الـ resource، استخدم `computed` signal أو `linkedSignal`. ولأن `linkedSignal` [يتيح الوصول إلى القيم السابقة](guide/signals/linked-signal)، فيمكنه خدمة حالات استخدام متنوعة متعلقة بالذكاء الاصطناعي، منها

- بناء سجل محادثة
- الاحتفاظ بالبيانات التي تعرضها الـ templates أو تخصيصها بينما تنشئ نماذج LLM المحتوى

في المثال أدناه، `storyParts` هو `linkedSignal` يلحق أحدث أجزاء القصة المُرجَعة من `storyResource` بمصفوفة (array) أجزاء القصة الموجودة.

```ts
storyParts = linkedSignal<string[], string[]>({
  // The source signal that triggers the computation
  source: () => this.storyResource.value().storyParts,
  // The computation function
  computation: (newStoryParts, previous) => {
    // Get the previous value of this linkedSignal, or an empty array
    const existingStoryParts = previous?.value || [];
    // Return a new array with the old and new parts
    return [...existingStoryParts, ...newStoryParts];
  },
});
```

## الأداء وتجربة المستخدم {#performance-and-user-experience}

قد تكون الـ APIs الخاصة بـ LLM أبطأ وأكثر عرضة للأخطاء من الـ APIs التقليدية الأكثر حتمية. ويمكنك استخدام عدة ميزات في Angular لبناء واجهة عالية الأداء وسهلة الاستخدام.

- **التحميل محدود النطاق:** ضع `resource` في الـ component الذي يستخدم البيانات مباشرة. يساعد ذلك على الحد من دورات الـ change detection (خصوصًا في التطبيقات من نوع zoneless) ويمنع تعطيل أجزاء أخرى من تطبيقك. وإذا احتاجت عدة components إلى مشاركة البيانات، فوفّر `resource` من service.
- **الـ SSR والـ hydration:** استخدم تقنية server-side rendering (SSR) مع الـ incremental hydration لعرض المحتوى الأولي للصفحة بسرعة. يمكنك إظهار placeholder للمحتوى الذي ينشئه الذكاء الاصطناعي وتأجيل جلب البيانات إلى أن يعمل Angular hydrate للـ component في العميل (client).
- **حالة (state) التحميل:** استخدم [حالة](guide/signals/resource#resource-status) `LOADING` في `resource` لإظهار مؤشر، مثل مؤشر تحميل دوّار، أثناء تنفيذ الطلب (request). تغطي هذه الحالة التحميل الأولي وإعادة التحميل.
- **معالجة الأخطاء وإعادة المحاولة:** استخدم دالة [**`reload()`**](guide/signals/resource#reloading) في `resource` لتوفير طريقة بسيطة يعيد بها المستخدمون محاولة الطلبات الفاشلة، وقد تزداد الحاجة إليها عند الاعتماد على محتوى ينشئه الذكاء الاصطناعي.

يوضّح المثال التالي كيف تنشئ واجهة مستخدم سريعة الاستجابة تعرض ديناميكيًا صورة أنشأها الذكاء الاصطناعي، مع إمكانية التحميل وإعادة المحاولة.

```angular-html
<!-- Display a loading spinner while the LLM generates the image -->
@if (imgResource.isLoading()) {
  <div class="img-placeholder">
    <mat-spinner [diameter]="50" />
  </div>
  <!-- Dynamically populates the src attribute with the generated image URL -->
} @else if (imgResource.hasValue()) {
  <img [src]="imgResource.value()" />
  <!-- Provides a retry option if the request fails  -->
} @else {
  <div class="img-placeholder" (click)="imgResource.reload()">
    <mat-icon fontIcon="refresh" />
    <p>Failed to load image. Click to retry.</p>
  </div>
}
```

## أنماط الذكاء الاصطناعي عمليًا: الـ streaming لردود المحادثة {#ai-patterns-in-action-streaming-chat-responses}

غالبًا ما تعرض الواجهات النتائج الجزئية من الـ APIs الخاصة بـ LLM تدريجيًا مع وصول بيانات الرد. ويتيح الـ resource API في Angular عمل stream للردود لدعم هذا النمط. تقبل الخاصية `stream` في `resource` دالة (function) غير متزامنة (asynchronous) يمكنك استخدامها لتطبيق تحديثات على قيمة signal بمرور الوقت. ويمثّل الـ signal الذي يجري تحديثه البيانات المتدفقة.

```ts
characters = resource({
  stream: async () => {
    const data = signal<ResourceStreamItem<string>>({value: ''});
    // Calls a Genkit streaming flow using the streamFlow method
    // exposed by the Genkit client SDK
    const response = streamFlow({
      url: '/streamCharacters',
      input: 10,
    });

    (async () => {
      for await (const chunk of response.stream) {
        data.update((prev) => {
          if ('value' in prev) {
            return {value: `${prev.value} ${chunk}`};
          } else {
            return {error: chunk as unknown as Error};
          }
        });
      }
    })();

    return data;
  },
});
```

يُحدَّث العضو `characters` بشكل غير متزامن ويمكن عرضه في الـ template.

```angular-html
@if (characters.isLoading()) {
  <p>Loading...</p>
} @else if (characters.hasValue()) {
  <p>{{ characters.value() }}</p>
} @else {
  <p>{{ characters.error() }}</p>
}
```

على جانب الخادم (server)، في `server.ts` مثلًا، ترسل نقطة النهاية المعرَّفة البيانات المراد عمل stream لها إلى العميل (client). تستخدم الشيفرة التالية Gemini مع إطار العمل (framework) Genkit، لكن هذه التقنية قابلة للتطبيق على APIs أخرى تدعم عمل stream للردود من نماذج LLM:

```ts
import {startFlowServer} from '@genkit-ai/express';
import {genkit} from 'genkit/beta';
import {googleAI, gemini20Flash} from '@genkit-ai/googleai';

const ai = genkit({plugins: [googleAI()]});

export const streamCharacters = ai.defineFlow(
  {
    name: 'streamCharacters',
    inputSchema: z.number(),
    outputSchema: z.string(),
    streamSchema: z.string(),
  },
  async (count, {sendChunk}) => {
    const {response, stream} = ai.generateStream({
      model: gemini20Flash,
      config: {
        temperature: 1,
      },
      prompt: `Generate ${count} different RPG game characters.`,
    });

    (async () => {
      for await (const chunk of stream) {
        sendChunk(chunk.content[0].text!);
      }
    })();

    return (await response).text;
  },
);

startFlowServer({
  flows: [streamCharacters],
});
```
