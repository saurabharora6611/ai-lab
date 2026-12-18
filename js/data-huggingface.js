(window.AI = window.AI || { concepts: [], glossary: [] }).concepts.push({
  id: 'huggingface',
  title: 'Hugging Face',
  group: 'sites',
  blurb: 'The home of open AI models: what the Hub is, how to use models in a few lines, the key libraries, and Spaces.',
  minutes: 14,
  link: 'https://huggingface.co',

  lesson: [
    {
      type: 'choice',
      title: 'What is Hugging Face?',
      text: 'People call it “the GitHub of machine learning”. Which description fits best?',
      opts: ['A single chatbot app, like a rival to ChatGPT', 'A platform where people share AI models, datasets and demo apps, plus open-source libraries to use them', 'A company that only rents out GPUs'],
      ans: 1,
      good: 'Right. The Hugging Face Hub hosts models, datasets and apps (Spaces), and its libraries like transformers let you use them in a few lines of code.',
      bad: 'Think “GitHub, but for AI”: a place to share and download things.'
    },
    {
      type: 'sort',
      title: 'Explore the Hub',
      text: 'The Hub has three main kinds of repository. Put each item where it lives.',
      buckets: ['Models', 'Datasets', 'Spaces'],
      items: [
        ['bert-base-uncased (a pretrained language model)', 0],
        ['imdb: 50,000 labelled movie reviews', 1],
        ['A web demo where you upload a photo and it removes the background', 2],
        ['openai/whisper-large-v3 (speech-to-text weights)', 0],
        ['squad: questions and answers about Wikipedia articles', 1]
      ],
      good: 'Models are trained weights, datasets are data to train or test with, and Spaces are apps you can try in the browser.',
      bad: 'Weights you load are models, collections of examples are datasets, and anything you click and try is a Space.'
    },
    {
      type: 'choice',
      title: 'Fastest way to use a model',
      text: 'You want a sentiment classifier (positive or negative) running in Python, in as few lines as possible. Which line do you write?',
      opts: ['from datasets import load_dataset\nclf = load_dataset("sentiment")', 'from transformers import pipeline\nclf = pipeline("sentiment-analysis")', 'import gradio as gr\nclf = gr.Interface("sentiment")'],
      ans: 1,
      mono: true,
      good: 'Yes. pipeline() picks a default model for the task, downloads it from the Hub, and handles tokenizing and output for you. clf("I love this!") returns POSITIVE.',
      bad: 'load_dataset loads data, not a model, and Gradio builds web UIs. Which library runs models?'
    },
    {
      type: 'sort',
      title: 'Pick the right library',
      text: 'Hugging Face has a library for each job. Match each job to its library.',
      buckets: ['transformers', 'datasets', 'diffusers', 'peft'],
      items: [
        ['Load and run a pretrained text model', 0],
        ['Download and process a big dataset of reviews', 1],
        ['Generate an image from a text prompt', 2],
        ['Fine-tune a large model cheaply with LoRA', 3]
      ],
      good: 'transformers runs and trains models, datasets handles data, diffusers does image (and video, audio) generation, and peft makes fine-tuning cheap.',
      bad: 'Hint: “diffusion” models make images, and PEFT stands for parameter-efficient fine-tuning.'
    },
    {
      type: 'choice',
      title: 'Before you ship it',
      text: 'You found a great model and want to use it in a paid product. Where do you check its license, intended use and known limitations?',
      opts: ['The model card on the model’s Hub page', 'The number of likes it has', 'The size of the weight files'],
      ans: 0,
      good: 'Right. The model card is the README of a model: what it does, how it was trained, its limits, and its license.',
      bad: 'Popularity and file size say nothing about whether you are allowed to use it commercially.'
    },
    {
      type: 'order',
      title: 'Share a demo with the world',
      text: 'Put the steps for publishing a demo app on Hugging Face Spaces in order.',
      items: ['Pick or train a model', 'Write app.py with a Gradio interface', 'Create a new Space on the Hub', 'Push app.py and requirements.txt to the Space', 'Share the Space link'],
      good: 'That is it. Spaces builds and hosts the app for you, and anyone with the link can try it in the browser.',
      bad: 'You need a model and an app before there is anything to upload. Clear and try again.'
    }
  ],

  explain: {
    intro: '<b>Hugging Face</b> is a company and a community platform for open AI. Its <b>Hub</b> at huggingface.co hosts over a million models, plus datasets and demo apps, and its open-source <b>libraries</b> let you download and use them in a few lines of Python.',
    sections: [
      { h: 'The Hub: three kinds of repository', body: '<ul><li><b>Models:</b> trained weights for text, images, audio and more. Each has a <b>model card</b> explaining what it does, its training data, limits and license.</li><li><b>Datasets:</b> data to train or evaluate models, with a dataset card and a viewer to browse rows in the browser.</li><li><b>Spaces:</b> hosted demo apps, usually built with Gradio or Streamlit (or any Docker app), that anyone can try.</li></ul><p>Every repository is a git repo, so models and datasets have versions and history.</p>' },
      { h: 'The libraries you will meet', body: '<ul><li><b>transformers:</b> load, run and fine-tune pretrained models. Home of <code>pipeline()</code> and <code>AutoModel.from_pretrained()</code>.</li><li><b>datasets:</b> <code>load_dataset()</code> to download and process data efficiently.</li><li><b>tokenizers:</b> very fast text-to-token conversion.</li><li><b>diffusers:</b> diffusion models for image, video and audio generation.</li><li><b>peft:</b> cheap fine-tuning methods such as LoRA.</li><li><b>trl:</b> post-training LLMs (supervised fine-tuning, DPO, RLHF).</li><li><b>accelerate:</b> run the same training code on CPU, one GPU or many.</li><li><b>huggingface_hub:</b> log in, download and upload files from Python or the <code>hf</code> command line.</li><li><b>gradio:</b> build a web UI for a model in a few lines.</li></ul>' },
      { h: 'How you actually use it', body: '<ol><li>Browse <b>Models</b> and filter by task (for example “Text classification”).</li><li>Try the model in its page widget or Space.</li><li>Read the model card, especially the license.</li><li>Click <b>Use this model</b> to copy a code snippet, then <code>pip install transformers</code> and run it.</li><li>For gated models (like some Llama models), accept the terms on the page and log in with an access token: <code>hf auth login</code>.</li></ol><p>Models download once into a local cache (<code>~/.cache/huggingface</code>), so the next load is instant.</p>' },
      { h: 'Running models without your own GPU', body: '<p>You can call many models through <b>Inference Providers</b> from the Hub with an API token, deploy a dedicated endpoint, or run small models free in Google Colab.</p>' }
    ],
    analogies: [
      { t: 'A public library', story: 'The Hub is like a giant public library for AI. You can borrow any book for free, each one has a blurb on the back, and there are reading rooms where you can try things out.', map: [['The library building', 'The Hub'], ['Books', 'Models'], ['Reference archives', 'Datasets'], ['Back-cover blurb', 'Model card'], ['Reading rooms', 'Spaces'], ['Borrowing rules', 'Licenses and gated access']] },
      { t: 'A box of LEGO', story: 'Instead of moulding your own bricks, you buy a kit with ready-made parts and an instruction booklet. Pretrained models are the ready-made parts; you snap them together and tweak.', map: [['Ready-made bricks', 'Pretrained models'], ['Instruction booklet', 'Docs and pipeline()'], ['Building your own variant', 'Fine-tuning'], ['Showing it at a fair', 'Publishing a Space']] },
      { t: 'An app store', story: 'You search, read reviews, check permissions, then install. On the Hub you search models, read the card, check the license, then download.', map: [['Search and categories', 'Task filters'], ['App description', 'Model card'], ['Install', 'from_pretrained() download'], ['Try before you buy', 'Spaces and widgets']] }
    ],
    examples: [
      { t: 'Sentiment of customer reviews', body: 'A shop runs pipeline("sentiment-analysis") over thousands of reviews to find unhappy customers quickly.' },
      { t: 'Transcribing meetings', body: 'A team downloads a Whisper speech model and turns recordings into text on their own server.' },
      { t: 'A demo for a class project', body: 'A student fine-tunes a small model and shares a Gradio Space link so classmates can try it.' },
      { t: 'Open LLMs', body: 'Developers download open-weight models like Llama, Mistral or Qwen from the Hub to run privately.' }
    ],
    code: [
      { t: 'Use a model in 3 lines', code: 'from transformers import pipeline\nclf = pipeline("sentiment-analysis")\nprint(clf("Hugging Face makes this easy!"))\n# [{\'label\': \'POSITIVE\', \'score\': 0.999}]' },
      { t: 'Load a dataset', code: 'from datasets import load_dataset\nds = load_dataset("imdb")\nprint(ds["train"][0]["text"][:100])' },
      { t: 'Load a specific model and tokenizer', code: 'from transformers import AutoTokenizer, AutoModelForSequenceClassification\nname = "distilbert-base-uncased-finetuned-sst-2-english"\ntok = AutoTokenizer.from_pretrained(name)\nmodel = AutoModelForSequenceClassification.from_pretrained(name)' },
      { t: 'A Gradio app for a Space (app.py)', code: 'import gradio as gr\nfrom transformers import pipeline\nclf = pipeline("sentiment-analysis")\ngr.Interface(fn=lambda t: clf(t)[0], inputs="text", outputs="json").launch()' }
    ],
    checks: [
      ['What is the difference between a model and a Space?', 'A model is trained weights you load in code. A Space is a hosted app, often using a model, that people try in the browser.'],
      ['Why read the model card?', 'It tells you what the model is for, how it was trained, its limitations and its license.']
    ]
  },

  cards: [
    ['Hugging Face Hub', 'The platform at huggingface.co that hosts models, datasets and Spaces, each as a versioned git repository.'],
    ['Model card', 'The README of a model: what it does, training data, intended use, limitations and license.'],
    ['Space', 'A hosted demo app on the Hub, usually built with Gradio or Streamlit, that runs in the browser.'],
    ['pipeline()', 'transformers function that runs a task (e.g. "sentiment-analysis") with a default model, handling pre- and post-processing.'],
    ['from_pretrained()', 'Downloads (or loads from cache) a model or tokenizer by its Hub name, e.g. AutoModel.from_pretrained("bert-base-uncased").'],
    ['datasets library', 'load_dataset() downloads and processes datasets efficiently, even ones larger than memory.'],
    ['Tokenizer', 'Turns text into token ids a model understands, and back again. Each model has its matching tokenizer.'],
    ['diffusers', 'Library for diffusion models that generate images, video and audio, e.g. Stable Diffusion.'],
    ['PEFT / LoRA', 'Parameter-efficient fine-tuning: train a small set of extra weights instead of the whole model. LoRA is the most popular method.'],
    ['Gated model', 'A model you can only download after accepting its terms on the Hub and logging in with an access token.'],
    ['push_to_hub()', 'Uploads your model, tokenizer or dataset to your account on the Hub to share it.'],
    ['accelerate', 'Runs the same PyTorch training code on CPU, one GPU, many GPUs or TPUs with minimal changes.']
  ],

  map: {
    center: 'Hugging Face',
    branches: [
      { t: 'The Hub', kids: [['Models', 'Trained weights for text, vision, audio and more.'], ['Datasets', 'Data for training and evaluation, with a browser viewer.'], ['Spaces', 'Hosted demo apps built with Gradio, Streamlit or Docker.'], ['Model cards', 'Docs on purpose, training, limits and license.']] },
      { t: 'Libraries', kids: [['transformers', 'Load, run and fine-tune pretrained models.'], ['datasets', 'Load and process data at scale.'], ['tokenizers', 'Fast text-to-token conversion.'], ['diffusers', 'Image, video and audio generation.'], ['peft and trl', 'Cheap fine-tuning and LLM post-training.']] },
      { t: 'Using models', kids: [['pipeline()', 'One line to run a task with a default model.'], ['from_pretrained()', 'Load a specific model by name.'], ['Access tokens', 'Log in for gated models and uploads.'], ['Inference Providers', 'Call hosted models by API, no GPU needed.']] },
      { t: 'Sharing', kids: [['push_to_hub()', 'Upload your model or dataset.'], ['Spaces', 'Publish a demo anyone can try.'], ['Licenses', 'Say how others may use your work.']] },
      { t: 'Popular tasks', kids: [['Text generation', 'Chat and writing with open LLMs.'], ['Classification', 'Sentiment, topics, spam.'], ['Speech to text', 'Transcription with Whisper-style models.'], ['Image generation', 'Text-to-image with diffusion models.']] }
    ]
  },

  diagram: {
    title: 'What happens when you call pipeline()',
    h: 470,
    nodes: [
      { id: 'code', t: 'Your Python code', sub: 'pipeline("sentiment-analysis")', x: 20, y: 40, w: 230, info: 'You ask for a task. If you do not name a model, transformers picks a sensible default for that task.' },
      { id: 'hub', t: 'Hugging Face Hub', sub: 'models, datasets, Spaces', x: 640, y: 40, w: 220, info: 'The model repo holds the weights, a config file and the tokenizer files. They download over HTTPS.' },
      { id: 'cache', t: 'Local cache', sub: '~/.cache/huggingface', x: 640, y: 200, w: 220, info: 'Files are saved once. Next time, the model loads from disk without downloading.' },
      { id: 'tok', t: 'Tokenizer', sub: 'text → token ids', x: 20, y: 200, w: 200, info: 'Splits “I love this!” into tokens and maps each to a number the model understands.' },
      { id: 'model', t: 'Model', sub: 'weights + config', x: 330, y: 200, w: 200, info: 'The neural network runs on the token ids and produces raw scores (logits) for each label.' },
      { id: 'out', t: 'Result', sub: 'POSITIVE · 0.999', x: 330, y: 370, w: 200, info: 'The pipeline turns raw scores into a readable label and a confidence score.' }
    ],
    edges: [['code', 'hub', 'request model'], ['hub', 'cache', 'download once'], ['cache', 'model', 'load weights'], ['code', 'tok', 'your text'], ['tok', 'model', 'token ids'], ['model', 'out', 'scores → label']],
    flow: [
      { n: ['code', 'hub'], e: [0], text: 'pipeline("sentiment-analysis") looks up the default model for this task on the Hub.' },
      { n: ['hub', 'cache'], e: [1], text: 'The weights, config and tokenizer files download into your local cache, only the first time.' },
      { n: ['cache', 'model'], e: [2], text: 'transformers builds the model from the cached files.' },
      { n: ['code', 'tok'], e: [3], text: 'You call clf("I love this!"). The tokenizer turns the text into token ids.' },
      { n: ['tok', 'model'], e: [4], text: 'The model reads the token ids and outputs a score for each label.' },
      { n: ['model', 'out'], e: [5], text: 'The pipeline converts the scores into a label and confidence: POSITIVE, 0.999.' }
    ]
  },

  quiz: [
    ['Hugging Face is often called “the ___ of machine learning”.', ['GitHub', 'Netflix', 'Excel', 'Wikipedia'], 0, 'Like GitHub for code, the Hub is where people share and version AI models and data.'],
    ['What are the three main repository types on the Hub?', ['Models, Datasets, Spaces', 'Repos, Wikis, Issues', 'Images, Videos, Audio', 'Train, Test, Deploy'], 0, 'Models hold weights, datasets hold data, Spaces host apps.'],
    ['Which library gives you pipeline()?', ['transformers', 'datasets', 'gradio', 'accelerate'], 0, 'pipeline() is the simplest entry point of transformers.'],
    ['load_dataset() comes from which library?', ['datasets', 'transformers', 'tokenizers', 'peft'], 0, 'The datasets library downloads and processes data.'],
    ['What is a model card?', ['The model page’s README: purpose, training data, limits and license', 'A graphics card for the model', 'A paid API key', 'A flashcard'], 0, 'Always read it before using a model.'],
    ['What is a Space?', ['A hosted demo app on the Hub, often built with Gradio or Streamlit', 'A storage bucket only', 'An empty dataset', 'A chat room'], 0, 'Spaces let anyone try a model in the browser.'],
    ['Which library is for image generation models like Stable Diffusion?', ['diffusers', 'datasets', 'tokenizers', 'evaluate'], 0, 'diffusers handles diffusion models for images, video and audio.'],
    ['What does PEFT help with?', ['Fine-tuning big models cheaply by training a small set of extra weights', 'Faster downloads', 'Building datasets', 'Hosting demos'], 0, 'PEFT methods like LoRA cut memory and cost dramatically.'],
    ['What does a tokenizer do?', ['Turns text into token ids the model understands, and back', 'Trains the model', 'Hosts the model online', 'Encrypts the weights'], 0, 'Models work on numbers; the tokenizer does the translation.'],
    ['What does AutoModel.from_pretrained("bert-base-uncased") do?', ['Downloads or loads cached weights and config, then builds the model', 'Trains BERT from scratch', 'Uploads your model', 'Clears the cache'], 0, 'from_pretrained fetches a model by its Hub name.'],
    ['Where are downloaded models cached by default?', ['In a local cache folder, ~/.cache/huggingface', 'Nowhere, they download every time', 'In Google Drive', 'In the browser'], 0, 'Caching makes the second load fast.'],
    ['To download a gated model, you need to…', ['Accept its terms on the model page and log in with an access token', 'Always pay a fee', 'Do nothing special', 'Own a TPU'], 0, 'Gated models check that you agreed to their license.'],
    ['Which command logs you in to the Hub from a terminal?', ['hf auth login', 'pip login', 'git hf start', 'python login.py'], 0, 'The newer hf CLI uses hf auth login; older guides show huggingface-cli login.'],
    ['How do you share your fine-tuned model?', ['model.push_to_hub("my-model")', 'Email the weights', 'model.save_cloud()', 'upload_to_drive()'], 0, 'push_to_hub uploads to a repo under your account.'],
    ['What is accelerate for?', ['Running the same PyTorch code on CPU, one GPU or many with little change', 'Generating images', 'Tokenizing text', 'Building demos'], 0, 'accelerate handles devices and distributed training for you.'],
    ['Filtering models by “task” on the Hub helps you…', ['Find models for a job like translation or classification', 'Sort models by price', 'Delete models', 'Train models'], 0, 'Tasks are the main way to browse the Hub.'],
    ['Before using a model commercially, check…', ['Its license on the model card', 'Only its number of likes', 'Only its file size', 'Nothing'], 0, 'Some open models do not allow commercial use.'],
    ['What is trl used for?', ['Post-training LLMs, e.g. supervised fine-tuning and DPO', 'Translating text', 'Tokenizing', 'Logging experiments'], 0, 'TRL = Transformer Reinforcement Learning, now covering many post-training methods.'],
    ['What is Gradio?', ['A Python library to build web UIs for models in a few lines', 'A dataset', 'A model', 'A GPU type'], 0, 'Gradio is the most common way to build a Space.'],
    ['If the Hub is a library, the model card is like…', ['The back-cover blurb that says what is inside and who it is for', 'The building', 'A late fee', 'The librarian'], 0, 'It summarises the model before you “borrow” it.']
  ]
});
