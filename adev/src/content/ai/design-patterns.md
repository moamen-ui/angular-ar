# أنماط التصميم لحزم SDK للذكاء الاصطناعي وواجهات الإشارات

يطرح التعامل مع واجهات الذكاء الاصطناعي ونماذج اللغة الكبيرة (Large Language Model أو LLM) تحديات فريدة، مثل إدارة العمليات غير المتزامنة، والتعامل مع البيانات المتدفقة، وتصميم تجربة استخدام سريعة الاستجابة لطلبات الشبكة التي قد تكون بطيئة أو غير موثوقة. توفر [الإشارات](guide/signals) (signals) في Angular وواجهة [`resource`](guide/signals/resource) أدوات قوية لحل هذه المشكلات بأناقة.

## تشغيل الطلبات باستخدام الإشارات {#triggering-requests-with-signals}

من الأنماط الشائعة عند التعامل مع المطالبات (prompts) التي يقدمها المستخدم فصلُ إدخال المستخدم المباشر عن القيمة المرسَلة التي تشغّل استدعاء الواجهة.

1. خزّن إدخال المستخدم الخام في إشارة أثناء كتابته
2. عندما يرسل المستخدم (مثلًا بالنقر على زر)، حدّث إشارة ثانية بمحتوى الإشارة الأولى.
3. استخدم الإشارة الثانية في حقل **`params`** في `resource`.

يضمن هذا الإعداد ألا تعمل دالة **`loader`** الخاصة بالمورد إلا عندما يرسل المستخدم مطالبته صراحةً، لا مع كل ضغطة مفتاح. ويمكنك استخدام معاملات إشارات إضافية، مثل `sessionId` أو `userId` (وقد تفيد في إنشاء جلسات LLM دائمة)، داخل حقل `loader`. بهذه الطريقة، يستخدم الطلب دائمًا القيم الحالية لهذه المعاملات دون إعادة تشغيل الدالة غير المتزامنة المعرَّفة في حقل `loader`.

توفر كثير من حزم SDK للذكاء الاصطناعي دوال مساعدة لإجراء استدعاءات الواجهة. فمثلًا، تتيح مكتبة عميل Genkit دالة `runFlow` لاستدعاء تدفقات (flows) Genkit، ويمكنك استدعاؤها من `loader` الخاص بالمورد. أما للواجهات الأخرى، فيمكنك استخدام [`httpResource`](guide/signals/resource#reactive-data-fetching-with-httpresource).

يوضّح المثال التالي `resource` يجلب أجزاء من قصة أنشأها الذكاء الاصطناعي. لا يعمل `loader` إلا عند تغيّر الإشارة `storyInput`.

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

## تحضير بيانات LLM للقوالب {#preparing-llm-data-for-templates}

يمكنك ضبط واجهات LLM لتُرجع بيانات منظَّمة. ويوفر تحديد أنواع `resource` بدقة لتطابق المخرجات المتوقعة من LLM أمانَ أنواع أفضل وإكمالًا تلقائيًا في المحرر.

لإدارة الحالة المشتقة من مورد، استخدم إشارة محسوبة `computed` أو `linkedSignal`. ولأن `linkedSignal` [تتيح الوصول إلى القيم السابقة](guide/signals/linked-signal)، فيمكنها خدمة حالات استخدام متنوعة متعلقة بالذكاء الاصطناعي، منها

- بناء سجل محادثة
- الاحتفاظ بالبيانات التي تعرضها القوالب أو تخصيصها بينما تنشئ نماذج LLM المحتوى

في المثال أدناه، `storyParts` إشارة `linkedSignal` تلحق أحدث أجزاء القصة المُرجَعة من `storyResource` بمصفوفة أجزاء القصة الموجودة.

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

قد تكون واجهات LLM أبطأ وأكثر عرضة للأخطاء من الواجهات التقليدية الأكثر حتمية. ويمكنك استخدام عدة ميزات في Angular لبناء واجهة عالية الأداء وسهلة الاستخدام.

- **التحميل محدود النطاق:** ضع `resource` في المكوّن (component) الذي يستخدم البيانات مباشرة. يساعد ذلك على الحد من دورات كشف التغييرات (خصوصًا في التطبيقات بلا Zone) ويمنع تعطيل أجزاء أخرى من تطبيقك. وإذا احتاجت عدة مكوّنات إلى مشاركة البيانات، فوفّر `resource` من خدمة.
- **العرض من جهة الخادم والترطيب:** استخدم العرض من جهة الخادم (SSR) مع الترطيب (hydration) التدريجي لعرض المحتوى الأولي للصفحة بسرعة. يمكنك إظهار عنصر نائب للمحتوى الذي ينشئه الذكاء الاصطناعي وتأجيل جلب البيانات إلى أن يترطّب المكوّن في العميل.
- **حالة التحميل:** استخدم [حالة](guide/signals/resource#resource-status) `LOADING` في `resource` لإظهار مؤشر، مثل مؤشر تحميل دوّار، أثناء تنفيذ الطلب. تغطي هذه الحالة التحميل الأولي وإعادة التحميل.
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

## أنماط الذكاء الاصطناعي عمليًا: بثّ ردود المحادثة {#ai-patterns-in-action-streaming-chat-responses}

غالبًا ما تعرض الواجهات النتائج الجزئية من واجهات LLM تدريجيًا مع وصول بيانات الرد. وتتيح واجهة resource في Angular بثّ (stream) الردود لدعم هذا النمط. تقبل الخاصية `stream` في `resource` دالة غير متزامنة يمكنك استخدامها لتطبيق تحديثات على قيمة إشارة بمرور الوقت. وتمثّل الإشارة التي يجري تحديثها البيانات المتدفقة.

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

يُحدَّث العضو `characters` بشكل غير متزامن ويمكن عرضه في القالب (template).

```angular-html
@if (characters.isLoading()) {
  <p>Loading...</p>
} @else if (characters.hasValue()) {
  <p>{{ characters.value() }}</p>
} @else {
  <p>{{ characters.error() }}</p>
}
```

على جانب الخادم، في `server.ts` مثلًا، ترسل نقطة النهاية المعرَّفة البيانات المراد بثّها إلى العميل. تستخدم الشيفرة التالية Gemini مع إطار العمل Genkit، لكن هذه التقنية قابلة للتطبيق على واجهات أخرى تدعم بثّ الردود من نماذج LLM:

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
