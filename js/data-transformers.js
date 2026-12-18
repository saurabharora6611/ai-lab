(window.AI = window.AI || { concepts: [], glossary: [] }).concepts.push({
  id: 'transformers',
  title: 'Transformers',
  group: 'core',
  blurb: 'The architecture behind modern language models: how attention lets every word look at every other word, and how the model predicts the next token.',
  minutes: 14,

  lesson: [
    {
      type: 'choice',
      title: 'Which word does “it” point to?',
      text: '“The cat didn’t cross the street because it was tired.” You solve this without thinking. A model has to work it out. What does “it” mean here?',
      opts: ['The cat', 'The street', 'Because'],
      ans: 0,
      good: 'Right. To read “it”, you looked back at “cat”, because streets don’t get tired. Self-attention lets every word do this: score every other word and pull in the useful ones.',
      bad: 'Streets don’t get tired. Look for the thing in the sentence that can be tired.'
    },
    {
      type: 'choice',
      title: 'What made transformers different?',
      text: 'Older models (RNNs) read a sentence one word at a time, passing a memory along. What did the 2017 transformer change?',
      opts: ['It reads all the words at once and lets any word connect directly to any other with attention', 'It reads the sentence backwards', 'It removes the need for training data'],
      ans: 0,
      good: 'Yes. Looking at the whole sequence at once means long-range links are easy and training runs in parallel on GPUs. That is why transformers could scale to huge models.',
      bad: 'Think about speed and long sentences: reading one word at a time is slow and forgets early words.'
    },
    {
      type: 'order',
      title: 'Build the transformer',
      text: 'Tap the blocks in the order text flows through a language model, from raw words to the next-word guess.',
      items: ['Input text', 'Tokenizer: text → token ids', 'Embeddings + position', 'Self-attention', 'Feed-forward layer', 'Softmax: next-token probabilities'],
      good: 'That is the stack. In real models the attention and feed-forward pair is one “block”, and it repeats dozens of times before the softmax.',
      bad: 'Text has to become numbers (tokens, then vectors) before attention can compare it. Clear and try again.'
    },
    {
      type: 'choice',
      title: 'Does word order matter to attention?',
      text: 'Attention compares every word with every other word, but on its own it sees a sentence as a bag of words. “dog bites man” and “man bites dog” contain the same words. Without extra position information, can the model tell them apart?',
      opts: ['Yes, attention knows the order by itself', 'No, so the model adds a position signal to each word (positional encoding)'],
      ans: 1,
      good: 'Right. Each token’s vector gets position information added, so “dog” at position 1 looks different from “dog” at position 3.',
      bad: 'Look again: it is the same set of words both times. Something has to tell the model where each word sits.'
    },
    {
      type: 'sort',
      title: 'Sort the model families',
      text: 'Transformers come in three shapes. Put each model or job in the right family.',
      buckets: ['Encoder-only', 'Decoder-only', 'Encoder-decoder'],
      items: [
        ['BERT: reads text to understand or classify it', 0],
        ['GPT, Claude, Llama: chat and write text', 1],
        ['T5: turns one text into another, like translation', 2],
        ['A spam filter that labels emails', 0],
        ['Autocomplete that writes the next sentence', 1]
      ],
      good: 'Encoders read and understand, decoders generate one token at a time, and encoder-decoders map an input text to an output text. Most chat models today are decoder-only.',
      bad: 'Hint: anything that writes new text token by token is a decoder. Understanding or labelling text is the encoder’s job.'
    },
    {
      type: 'choice',
      title: 'Predict the next word',
      text: 'At the end, softmax turns the model’s scores into probabilities. Here is what it scored for the next token after “The capital of France is”. Which one will it most likely say?',
      code: 'Paris      82%\nLyon        6%\nbeautiful   5%\nthe         3%',
      opts: ['Lyon', 'Paris', 'beautiful'],
      ans: 1,
      good: 'Yes. The model picks a likely token (here “Paris”), adds it to the text, and runs again to predict the next one. That loop is how it writes. Temperature controls how often it picks a less likely word.',
      bad: 'The model usually takes one of the most probable tokens. Look at the percentages.'
    }
  ],

  explain: {
    intro: 'A <b>transformer</b> is the neural network design behind almost every modern language model, including GPT, Claude, Llama and BERT. Introduced in the 2017 paper “Attention Is All You Need”, its key idea is <b>self-attention</b>: every token in the text looks at every other token and decides which ones matter for its meaning. Stack many attention layers and the model builds a rich understanding of context, then predicts the <b>next token</b>.',
    sections: [
      { h: 'From text to numbers', body: '<ol><li><b>Tokenize:</b> split text into tokens (words or word pieces) and map each to an id.</li><li><b>Embed:</b> turn each id into a vector, a list of numbers that captures meaning.</li><li><b>Add position:</b> mix in a position signal (positional encoding) so the model knows word order.</li></ol>' },
      { h: 'Self-attention: query, key, value', body: '<p>For each token the model makes three vectors:</p><ul><li><b>Query (Q):</b> what am I looking for?</li><li><b>Key (K):</b> what do I contain?</li><li><b>Value (V):</b> what information do I pass on?</li></ul><p>Each token compares its query with every key to get attention scores, turns them into weights with softmax, and takes a weighted mix of the values. So “it” can pull in meaning from “cat”.</p>' },
      { h: 'Multi-head attention and blocks', body: '<p><b>Multi-head attention</b> runs several attention “heads” side by side; each can learn a different kind of link (grammar, coreference, topic). A <b>transformer block</b> is multi-head attention followed by a <b>feed-forward layer</b>, with residual connections and layer normalisation to keep training stable. Large models stack dozens of these blocks.</p>' },
      { h: 'Generating text', body: '<p>The last layer produces a score (<b>logit</b>) for every token in the vocabulary. <b>Softmax</b> turns them into probabilities, the model samples one token, appends it, and repeats. <b>Temperature</b> controls randomness: low is focused, high is more creative. In decoder models, <b>causal masking</b> stops a token from looking at future tokens.</p>' },
      { h: 'Three families', body: '<ul><li><b>Encoder-only</b> (BERT): reads the whole text both ways; great for classification and search.</li><li><b>Decoder-only</b> (GPT, Claude, Llama): generates text left to right; today’s chat models.</li><li><b>Encoder-decoder</b> (T5, original transformer): maps an input sequence to an output sequence, like translation.</li></ul><p>The same idea also works on images (Vision Transformers), audio and code.</p>' }
    ],
    analogies: [
      { t: 'A cocktail party', story: 'In a noisy room you can still follow one conversation, and your ears jump when someone says your name. You tune out most voices and focus on the few that matter right now.', map: [['Everyone talking at once', 'All tokens in the context'], ['Focusing on the relevant voices', 'Attention weights'], ['Hearing your name across the room', 'Long-range links between words'], ['Several things you listen for at once', 'Multiple attention heads']] },
      { t: 'A library search', story: 'You walk in with a question, scan the labels on the shelves, and read from the books whose labels match best, taking more from the closest matches.', map: [['Your question', 'Query (Q)'], ['Shelf labels', 'Keys (K)'], ['The books’ contents', 'Values (V)'], ['How well a label matches', 'Attention score'], ['Notes blended from several books', 'Weighted sum of values']] },
      { t: 'A group project meeting', story: 'Instead of passing a note down a line of students (an RNN), everyone sits at one table and anyone can ask anyone else directly. After a few rounds of discussion, each person understands the whole project.', map: [['Students at the table', 'Tokens'], ['Asking each other directly', 'Self-attention'], ['Rounds of discussion', 'Stacked transformer blocks'], ['Thinking alone after each round', 'Feed-forward layer']] }
    ],
    examples: [
      { t: 'Chat assistants', body: 'Claude, ChatGPT and Gemini are large decoder-only transformers that predict one token at a time.' },
      { t: 'Search and recommendations', body: 'Encoder models like BERT turn queries and documents into embeddings so search can match meaning, not just keywords.' },
      { t: 'Translation', body: 'Encoder-decoder transformers read a sentence in one language and write it in another.' },
      { t: 'Beyond text', body: 'Vision Transformers classify images, Whisper transcribes speech, and code models complete your code.' }
    ],
    code: [
      { t: 'Generate text with a small transformer (Hugging Face)', code: 'from transformers import pipeline\ngen = pipeline("text-generation", model="gpt2")\nprint(gen("The capital of France is", max_new_tokens=5)[0]["generated_text"])' },
      { t: 'See the tokens', code: 'from transformers import AutoTokenizer\ntok = AutoTokenizer.from_pretrained("gpt2")\nprint(tok.tokenize("Transformers are unbelievable"))\n# [\'Transform\', \'ers\', \'Ġare\', \'Ġunbelievable\']' },
      { t: 'Attention in one line (the core formula)', code: '# Attention(Q, K, V) = softmax(Q · Kᵀ / √d) · V\nimport torch\nweights = torch.softmax(Q @ K.T / K.shape[-1] ** 0.5, dim=-1)\noutput = weights @ V' }
    ],
    checks: [
      ['Why does a transformer need positional encoding?', 'Attention by itself ignores order, so a position signal is added to each token’s embedding to tell the model where every word sits.'],
      ['How does a decoder model write a paragraph?', 'It predicts a probability for every possible next token, picks one, appends it, and repeats until it stops.']
    ]
  },

  cards: [
    ['Transformer', 'A neural network architecture built on self-attention; the basis of GPT, Claude, Llama and BERT (2017, “Attention Is All You Need”).'],
    ['Self-attention', 'Each token scores every other token in the sequence and takes a weighted mix of their information.'],
    ['Query, Key, Value', 'Q: what a token is looking for. K: what a token offers. V: the information it passes on. Scores = Q·K, output = weighted V.'],
    ['Multi-head attention', 'Several attention heads run in parallel, each learning a different kind of relationship.'],
    ['Positional encoding', 'A position signal added to token embeddings so the model knows word order.'],
    ['Embedding', 'A vector of numbers representing a token’s meaning; similar meanings get similar vectors.'],
    ['Transformer block', 'Multi-head attention + feed-forward layer, with residual connections and layer norm. Models stack many.'],
    ['Feed-forward layer', 'A small neural network applied to each token separately after attention.'],
    ['Softmax', 'Turns raw scores (logits) into probabilities that add up to 100%.'],
    ['Temperature', 'Controls randomness when picking the next token: low = focused and predictable, high = varied and creative.'],
    ['Encoder vs decoder', 'Encoder reads the whole input to understand it (BERT). Decoder generates one token at a time, seeing only the past (GPT).'],
    ['Context window', 'The maximum number of tokens the transformer can attend to at once.']
  ],

  map: {
    center: 'Transformers',
    branches: [
      { t: 'Core idea', kids: [['Self-attention', 'Every token looks at every other token.'], ['Parallel processing', 'All tokens at once, fast on GPUs.'], ['Long-range context', 'Distant words link directly.'], ['Next-token prediction', 'Language models guess what comes next.']] },
      { t: 'Inputs', kids: [['Tokens', 'Words or word pieces with ids.'], ['Embeddings', 'Vectors that capture meaning.'], ['Positional encoding', 'Tells the model word order.'], ['Context window', 'How many tokens fit at once.']] },
      { t: 'Inside a block', kids: [['Query, key, value', 'The three vectors behind attention.'], ['Multi-head attention', 'Several heads, different patterns.'], ['Feed-forward layer', 'Per-token processing after attention.'], ['Residuals and layer norm', 'Keep deep stacks trainable.']] },
      { t: 'Model families', kids: [['Encoder-only', 'BERT: understand and classify.'], ['Decoder-only', 'GPT, Claude, Llama: generate text.'], ['Encoder-decoder', 'T5: translate and transform.'], ['Vision transformers', 'The same idea on image patches.']] },
      { t: 'Generating text', kids: [['Logits', 'A score for every possible token.'], ['Softmax', 'Scores become probabilities.'], ['Temperature', 'Dial between focused and creative.'], ['Causal masking', 'No peeking at future tokens.']] }
    ]
  },

  diagram: {
    title: 'How a transformer predicts the next token',
    h: 470,
    nodes: [
      { id: 'in', t: 'Input text', sub: '“The capital of France is”', x: 20, y: 30, w: 230, info: 'The prompt so far. The model will predict what comes next.' },
      { id: 'tok', t: 'Tokenizer', sub: 'text → token ids', x: 20, y: 190, w: 230, info: 'Splits the text into tokens and maps each to an id from the vocabulary, e.g. “France” → 4881.' },
      { id: 'emb', t: 'Embeddings', sub: 'vectors + position', x: 20, y: 350, w: 230, info: 'Each token id becomes a vector of hundreds or thousands of numbers, with a position signal added.' },
      { id: 'attn', t: 'Self-attention', sub: 'multi-head, mixes context', x: 340, y: 50, w: 230, info: 'Each token builds a query, key and value, scores every earlier token, and mixes in what is relevant. “is” pulls in “capital” and “France”.' },
      { id: 'ffn', t: 'Feed-forward', sub: 'per-token processing', x: 340, y: 230, w: 230, info: 'A small network processes each token’s updated vector on its own, adding stored knowledge. Attention + feed-forward = one block.' },
      { id: 'soft', t: 'Softmax', sub: 'next-token probabilities', x: 680, y: 230, w: 190, info: 'The final vector is turned into a score for every token in the vocabulary, then into probabilities.' },
      { id: 'next', t: 'Next token', sub: '“Paris” · 82%', x: 680, y: 380, w: 190, info: 'One token is picked (here “Paris”), appended to the input, and the whole process runs again for the next token.' }
    ],
    edges: [['in', 'tok', 'split'], ['tok', 'emb', 'look up'], ['emb', 'attn', 'vectors'], ['attn', 'ffn', 'context'], ['ffn', 'attn', 'repeat × N'], ['ffn', 'soft', 'output'], ['soft', 'next', 'pick']],
    flow: [
      { n: ['in', 'tok'], e: [0], text: 'The prompt “The capital of France is” is split into tokens.', code: '["The", " capital", " of", " France", " is"]' },
      { n: ['tok', 'emb'], e: [1], text: 'Each token id is looked up as an embedding vector, and position information is added.', code: '" France" → [0.12, -0.83, 0.40, …]  (+ position 4)' },
      { n: ['emb', 'attn'], e: [2], text: 'Self-attention: the token “is” compares its query with every key and focuses on “capital” and “France”.', code: 'attention from "is":  capital 0.41 · France 0.38 · The 0.08 …' },
      { n: ['attn', 'ffn'], e: [3], text: 'The feed-forward layer processes each token’s new, context-rich vector on its own.' },
      { n: ['ffn', 'attn'], e: [4], text: 'Attention + feed-forward is one block. Big models repeat it dozens of times, refining meaning each round.', code: 'GPT-2 small: 12 blocks · large models: 80+ blocks' },
      { n: ['ffn', 'soft'], e: [5], text: 'The final vector becomes a score for every token in the vocabulary; softmax makes them probabilities.', code: 'Paris 0.82 · Lyon 0.06 · beautiful 0.05 · …' },
      { n: ['soft', 'next'], e: [6], text: 'The model picks “Paris”, appends it to the text, and runs again to predict the token after that.', code: '"The capital of France is Paris"' }
    ]
  },

  quiz: [
    ['What is the key mechanism of a transformer?', ['Self-attention, where each token weighs every other token', 'Reading words strictly one at a time', 'A lookup table of answers', 'Convolution over pixels only'], 0, 'Attention is the core idea, as in “Attention Is All You Need”.'],
    ['Which paper introduced the transformer?', ['“Attention Is All You Need” (2017)', '“Deep Blue” (1997)', '“ImageNet” (2009)', '“The Perceptron” (1958)'], 0, 'Published by Google researchers in 2017.'],
    ['Why did transformers scale better than RNNs?', ['They process all tokens in parallel, which suits GPUs', 'They need no data', 'They use fewer parameters always', 'They read backwards'], 0, 'Parallel training made very large models practical.'],
    ['In attention, the query represents…', ['What a token is looking for', 'The final answer', 'The model size', 'The training data'], 0, 'Queries are compared with keys to get attention scores.'],
    ['What do the values (V) provide?', ['The information each token passes on, mixed by attention weights', 'The position of a token', 'The learning rate', 'The vocabulary'], 0, 'Output = weighted sum of values.'],
    ['Why is positional encoding needed?', ['Attention alone ignores word order', 'To compress the model', 'To translate languages', 'To speed up downloads'], 0, 'It tells the model where each token sits.'],
    ['What is multi-head attention?', ['Several attention heads in parallel, each learning different relationships', 'Running several models at once', 'A model with several outputs', 'Attention over images only'], 0, 'One head might track grammar, another names.'],
    ['What is a token?', ['A word or piece of a word that the model processes', 'A login password', 'A GPU core', 'A whole document'], 0, '“unbelievable” may become “un”, “believ”, “able”.'],
    ['What is an embedding?', ['A vector of numbers representing a token’s meaning', 'A picture inside text', 'A type of GPU', 'A compressed file'], 0, 'Similar meanings sit close together in embedding space.'],
    ['What does softmax do?', ['Turns scores into probabilities that sum to 1', 'Deletes small numbers', 'Sorts tokens alphabetically', 'Trains the model'], 0, 'It is used inside attention and for next-token prediction.'],
    ['Which model is encoder-only?', ['BERT', 'GPT', 'Llama', 'Claude'], 0, 'BERT reads text in both directions to understand it.'],
    ['Most chat models today are…', ['Decoder-only transformers', 'Encoder-only transformers', 'Decision trees', 'RNNs'], 0, 'They generate text one token at a time.'],
    ['What is an encoder-decoder good at?', ['Mapping one sequence to another, like translation', 'Only classifying images', 'Only counting words', 'Storing files'], 0, 'T5 and the original transformer are encoder-decoders.'],
    ['What does causal masking do in a decoder?', ['Stops tokens from looking at future tokens', 'Hides the model from users', 'Removes bad words', 'Speeds up downloads'], 0, 'When predicting, the model may only see the past.'],
    ['Raising the temperature makes output…', ['More random and varied', 'Always identical', 'Shorter', 'More accurate always'], 0, 'Low temperature is focused; high is creative.'],
    ['What is a transformer block?', ['Multi-head attention plus a feed-forward layer, with residuals and layer norm', 'A single neuron', 'A tokenizer', 'A dataset split'], 0, 'Models stack many identical blocks.'],
    ['What is the context window?', ['The maximum number of tokens the model can attend to at once', 'The browser window', 'The training time', 'The number of layers'], 0, 'Longer windows let models read more at once.'],
    ['How does a language model write a paragraph?', ['It predicts the next token, appends it, and repeats', 'It retrieves a stored paragraph', 'It writes all words at once at random', 'It copies the prompt'], 0, 'This is called autoregressive generation.'],
    ['In the library analogy, what are the keys?', ['The shelf labels you compare your question with', 'The books’ contents', 'Your question', 'The librarian'], 0, 'Query = question, keys = labels, values = contents.'],
    ['Can transformers work on images?', ['Yes, Vision Transformers treat image patches like tokens', 'No, only text', 'Only on black-and-white images', 'Only on video'], 0, 'The same attention idea works for patches, audio and code.']
  ]
});
