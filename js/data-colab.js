(window.AI = window.AI || { concepts: [], glossary: [] }).concepts.push({
  id: 'colab',
  title: 'Google Colab',
  group: 'sites',
  blurb: 'Free Python notebooks in your browser, running on Google’s machines with optional GPUs. Ideal for trying AI code.',
  minutes: 10,
  link: 'https://colab.research.google.com',

  lesson: [
    {
      type: 'choice',
      title: 'What is Colab?',
      text: 'A friend says “just run it in Colab”. What are they offering you?',
      opts: ['A Python notebook in your browser that runs on Google’s cloud machines, with free GPUs available', 'An app you install that needs your own graphics card', 'Google’s chatbot'],
      ans: 0,
      good: 'Right. Colab (Colaboratory) gives you Jupyter notebooks that run on a Google virtual machine. Nothing to install, and it can use a GPU.',
      bad: 'Nothing to install, and the computing happens in the cloud, not on your laptop.'
    },
    {
      type: 'sort',
      title: 'Code cell or text cell?',
      text: 'A notebook mixes two kinds of cells. Sort these into the right kind.',
      buckets: ['Code cell', 'Text cell'],
      items: [
        ['print("Hello, Colab")', 0],
        ['## Results (a Markdown heading)', 1],
        ['!pip install transformers', 0],
        ['An explanation of why you chose this model', 1],
        ['import pandas as pd', 0]
      ],
      good: 'Code cells run Python (and shell commands starting with !). Text cells hold Markdown notes, headings and explanations.',
      bad: 'Anything Python runs, including !pip, is code. Notes and headings are text.'
    },
    {
      type: 'choice',
      title: 'Speed it up',
      text: 'Training a small neural network is crawling. What do you change in Colab?',
      opts: ['Install GPU drivers on your laptop', 'Runtime → Change runtime type → pick a GPU', 'Rename the notebook'],
      ans: 1,
      good: 'Yes. The runtime is the cloud machine. Switching it to a GPU type gives you a graphics card in the cloud. Check with !nvidia-smi.',
      bad: 'Your laptop is not doing the work. Change the machine Colab runs on.'
    },
    {
      type: 'choice',
      title: 'Where did my file go?',
      text: 'You saved model.pt into the Files panel (/content), closed your laptop, and came back the next day. Where is the file?',
      opts: ['Still in /content, waiting for you', 'Gone. The runtime was reset, so files in /content were deleted', 'Automatically moved into your Google Drive'],
      ans: 1,
      good: 'Right. A Colab runtime is temporary. Your notebook is saved in Drive, but files on the machine are not. Save outputs to a mounted Drive or download them.',
      bad: 'The notebook file is saved, but the machine it ran on is not kept. Think “temporary computer”.'
    },
    {
      type: 'order',
      title: 'Load your CSV from Drive',
      text: 'Put the steps in order to read a CSV file stored in your Google Drive.',
      items: ['from google.colab import drive', 'drive.mount("/content/drive")', 'Approve access in the pop-up', 'pd.read_csv("/content/drive/MyDrive/data.csv")'],
      mono: true,
      good: 'Perfect. Mounting makes your Drive appear as a folder at /content/drive, and anything you save there survives a reset.',
      bad: 'You have to import and mount before the Drive folder exists. Clear and try again.'
    },
    {
      type: 'choice',
      title: 'Keep your keys secret',
      text: 'You need a Hugging Face token in your notebook, and you plan to share the notebook. What is the safe way?',
      opts: ['Paste the token in a code cell: token = "hf_abc123..."', 'Add it in the Secrets panel (key icon), then read it with userdata.get("HF_TOKEN")', 'Put it in the notebook title'],
      ans: 1,
      good: 'Yes. Secrets are stored with your account, not inside the notebook, so sharing the notebook does not leak them.',
      bad: 'Anything typed into the notebook goes wherever the notebook goes. Use a place outside the notebook.'
    }
  ],

  explain: {
    intro: '<b>Google Colab</b> (Colaboratory) is a free, hosted <b>Jupyter notebook</b> service. You write and run Python in your browser, and the code runs on a <b>virtual machine in Google’s cloud</b>, with optional <b>GPUs and TPUs</b>. Notebooks save to your Google Drive and can be shared like a Google Doc.',
    sections: [
      { h: 'Notebooks, cells and runtimes', body: '<ul><li><b>Notebook:</b> an <code>.ipynb</code> file mixing code, output and notes, saved in Drive.</li><li><b>Code cell:</b> Python you run with <b>Shift + Enter</b>. Output appears right underneath.</li><li><b>Text cell:</b> Markdown notes, headings, images and maths.</li><li><b>Runtime:</b> the cloud machine with a Python kernel that runs your code. Variables live in its memory until it restarts.</li></ul>' },
      { h: 'Handy tricks', body: '<ul><li><code>!pip install package</code> runs a shell command (the <code>!</code> prefix).</li><li><code>%timeit</code>, <code>%%time</code> and other <b>magics</b> (the <code>%</code> prefix) add extra powers.</li><li><code>!nvidia-smi</code> shows which GPU you got.</li><li>The <b>Files</b> panel shows <code>/content</code>; upload or download files there.</li><li><b>File → Open notebook → GitHub</b> opens notebooks straight from a repo.</li><li>Built-in AI help (Gemini) can explain errors and write code.</li></ul>' },
      { h: 'GPUs, TPUs and limits', body: '<p>Pick hardware with <b>Runtime → Change runtime type</b>. The free tier often offers a T4 GPU, but resources are <b>not guaranteed</b> and depend on demand. Sessions disconnect when idle and have a maximum lifetime. Paid plans (Colab Pro, Pro+ and pay-as-you-go compute units) give faster GPUs and longer sessions.</p>' },
      { h: 'The one rule to remember', body: '<p>The runtime is <b>temporary</b>. When it resets, files in <code>/content</code> and everything in memory are gone. Your notebook stays. So: mount Google Drive and save important outputs there, or download them, and expect to <b>re-run cells from the top</b> after a restart (Runtime → Run all).</p>' }
    ],
    analogies: [
      { t: 'Renting a professional kitchen', story: 'Instead of buying ovens, you rent a fully equipped kitchen by the hour. You can cook something big, but when your slot ends the kitchen is cleaned, and anything you left on the counter is thrown away.', map: [['The rented kitchen', 'The runtime (cloud VM)'], ['Industrial ovens', 'GPUs and TPUs'], ['Your recipe book', 'The notebook in Drive'], ['Food left on the counter', 'Files in /content (lost at reset)'], ['Your own fridge at home', 'Google Drive (kept)']] },
      { t: 'Google Docs for code', story: 'You open a link, edit in the browser, leave comments and share with “can view” or “can edit”, exactly like a Doc. The difference is that the paragraphs can run.', map: [['Document', 'Notebook'], ['Paragraphs', 'Cells'], ['Share button', 'Share button'], ['Comments', 'Comments on cells']] },
      { t: 'A lab notebook', story: 'Scientists write the method, record each experiment and paste the results next to it. A Colab notebook does the same: the code, its output and your notes sit together.', map: [['Method notes', 'Text cells'], ['Running an experiment', 'Running a code cell'], ['Recorded results', 'Cell output and charts']] }
    ],
    examples: [
      { t: 'Try a Hugging Face model', body: 'pip install transformers, run a pipeline on a free GPU, and see results in minutes without touching your laptop’s setup.' },
      { t: 'Course homework', body: 'Many AI courses ship their exercises as Colab links, so every student has the same environment.' },
      { t: 'Fine-tune a small model', body: 'Mount Drive for checkpoints, switch to a GPU, train for an hour, save the result to Drive.' },
      { t: 'Quick data analysis', body: 'Upload a CSV, explore it with pandas and charts, share the notebook with your team.' }
    ],
    code: [
      { t: 'Check your GPU', code: '!nvidia-smi\nimport torch\nprint(torch.cuda.is_available())  # True if a GPU runtime is on' },
      { t: 'Mount Google Drive', code: 'from google.colab import drive\ndrive.mount("/content/drive")\n# Your files are now at /content/drive/MyDrive/' },
      { t: 'Read a secret safely', code: 'from google.colab import userdata\nhf_token = userdata.get("HF_TOKEN")  # added via the key icon' },
      { t: 'Run a model on the GPU', code: '!pip install -q transformers\nfrom transformers import pipeline\ngen = pipeline("text-generation", model="gpt2", device=0)\nprint(gen("Colab is", max_new_tokens=20)[0]["generated_text"])' }
    ],
    checks: [
      ['Your variables disappeared after you came back from lunch. Why?', 'The idle session disconnected and the runtime restarted, so memory was cleared. Re-run the cells from the top.'],
      ['What survives a runtime reset?', 'The notebook itself (in Drive) and anything you saved to a mounted Drive or downloaded. Files in /content do not.']
    ]
  },

  cards: [
    ['Google Colab', 'Free hosted Jupyter notebooks that run in your browser on Google cloud machines, with optional GPUs and TPUs.'],
    ['.ipynb', 'The notebook file format (Jupyter). Colab saves it in your Google Drive.'],
    ['Code cell vs text cell', 'Code cells run Python. Text cells hold Markdown notes, headings and maths.'],
    ['Runtime', 'The temporary cloud virtual machine with a Python kernel that runs your notebook.'],
    ['Shift + Enter', 'Run the current cell and move to the next one.'],
    ['! prefix', 'Runs a line as a shell command, e.g. !pip install transformers or !nvidia-smi.'],
    ['% magic commands', 'Notebook extras such as %timeit (time a line) or %%time (time a whole cell).'],
    ['Change runtime type', 'Runtime menu option to switch to a GPU or TPU machine.'],
    ['/content', 'The working folder on the runtime. Files here are deleted when the runtime resets.'],
    ['drive.mount()', 'from google.colab import drive; drive.mount("/content/drive") makes your Drive a folder so files persist.'],
    ['Colab Secrets', 'The key-icon panel for storing API keys; read them with userdata.get("NAME").'],
    ['TPU', 'Tensor Processing Unit: Google’s chip built to speed up the matrix maths in machine learning.']
  ],

  map: {
    center: 'Google Colab',
    branches: [
      { t: 'Notebook basics', kids: [['Code cells', 'Run Python with Shift + Enter.'], ['Text cells', 'Markdown notes and headings.'], ['.ipynb in Drive', 'Saved and shareable like a Doc.'], ['Run all', 'Re-run everything after a restart.']] },
      { t: 'Runtime', kids: [['Cloud VM', 'A temporary machine runs your code.'], ['GPU / TPU', 'Change runtime type to speed up ML.'], ['Restart session', 'Clears memory, keeps disk files.'], ['Disconnects', 'Idle and maximum session limits.']] },
      { t: 'Files and data', kids: [['/content', 'Temporary working folder.'], ['Mount Drive', 'Persist data and checkpoints.'], ['Upload / download', 'Move files via the Files panel.'], ['GitHub', 'Open notebooks from repos.']] },
      { t: 'Power tools', kids: [['! shell', 'pip install, nvidia-smi, ls.'], ['% magics', 'Timing and more.'], ['Secrets', 'API keys outside the notebook.'], ['Gemini help', 'Explain errors, write code.']] },
      { t: 'Plans', kids: [['Free', 'GPUs available, not guaranteed.'], ['Pro / Pro+', 'Faster GPUs, longer sessions.'], ['Pay as you go', 'Buy compute units when needed.']] }
    ]
  },

  diagram: {
    title: 'How Colab runs your code',
    h: 470,
    nodes: [
      { id: 'you', t: 'Your browser', sub: 'the notebook editor', x: 20, y: 190, w: 180, info: 'You edit cells and see output in the browser. Your laptop only shows the page; it does not run the code.' },
      { id: 'nb', t: 'Notebook .ipynb', sub: 'saved in Google Drive', x: 300, y: 40, w: 220, info: 'The notebook file holds your code, text and last outputs. It is saved to Drive automatically and survives resets.' },
      { id: 'vm', t: 'Runtime VM', sub: 'Python kernel + /content', x: 300, y: 190, w: 220, h: 80, info: 'A temporary cloud machine. The kernel keeps your variables in memory; /content is its scratch disk. Both are wiped on reset.' },
      { id: 'gpu', t: 'GPU / TPU', sub: 'optional accelerator', x: 650, y: 190, w: 190, info: 'Attached when you choose a GPU or TPU runtime type. Libraries like PyTorch use it for fast maths.' },
      { id: 'drive', t: 'Google Drive', sub: '/content/drive', x: 300, y: 360, w: 220, info: 'After drive.mount(), your Drive appears as a folder on the VM. Files saved here persist.' },
      { id: 'net', t: 'Internet', sub: 'pip, Hugging Face, GitHub', x: 650, y: 360, w: 190, info: 'The runtime can download packages, models and datasets, which is why !pip install works.' }
    ],
    edges: [['you', 'nb', 'edit'], ['you', 'vm', 'run cell'], ['vm', 'gpu', 'heavy maths'], ['vm', 'drive', 'mount'], ['vm', 'net', 'download']],
    flow: [
      { n: ['you', 'nb'], e: [0], text: 'You open a notebook. It loads from Google Drive into your browser.' },
      { n: ['you', 'vm'], e: [1], text: 'You press Shift + Enter. Colab connects a runtime: a fresh virtual machine in the cloud.' },
      { n: ['vm', 'net'], e: [4], text: '!pip install transformers downloads the library onto the VM from the internet.' },
      { n: ['vm', 'gpu'], e: [2], text: 'With a GPU runtime, your model’s maths runs on the graphics card, far faster than CPU.' },
      { n: ['vm', 'drive'], e: [3], text: 'You save checkpoints to /content/drive so they survive when the VM is reset.' },
      { n: ['vm'], e: [], text: 'Idle too long? The VM is recycled: memory and /content are wiped. Your notebook and Drive files remain.' }
    ]
  },

  quiz: [
    ['What is Google Colab?', ['Free hosted Jupyter notebooks that run in your browser on Google’s cloud machines', 'A desktop code editor', 'A database service', 'Google’s chatbot'], 0, 'Colab runs notebooks on cloud VMs, so nothing needs installing.'],
    ['Colab notebooks are saved as…', ['.ipynb files in your Google Drive', '.exe files', '.docx files', '.zip archives'], 0, '.ipynb is the Jupyter notebook format.'],
    ['Which shortcut runs the current cell?', ['Shift + Enter', 'Ctrl + S', 'Alt + F4', 'Tab'], 0, 'Shift + Enter runs the cell and moves to the next.'],
    ['How do you turn on a GPU?', ['Runtime → Change runtime type → choose a GPU', 'File → Add GPU', 'Install CUDA on your laptop', 'Settings → Theme'], 0, 'The runtime type decides which hardware your VM has.'],
    ['What does the ! in !pip install transformers do?', ['Runs the line as a shell command', 'Comments the line out', 'Makes the line bold', 'Causes an error'], 0, 'The ! prefix sends the line to the shell.'],
    ['What happens to files in /content after a runtime reset?', ['They are deleted; save them to Drive or download them', 'They are kept forever', 'They move to Drive automatically', 'They are emailed to you'], 0, 'The VM is temporary, and so is its disk.'],
    ['Which code mounts Google Drive?', ['from google.colab import drive; drive.mount("/content/drive")', 'import drive', 'open("drive")', 'pip install drive'], 0, 'After mounting, Drive is at /content/drive/MyDrive.'],
    ['On the free tier, GPUs are…', ['Often available but not guaranteed; limits depend on demand', 'Unlimited', 'Always the fastest model', 'Not offered at all'], 0, 'Free resources vary with demand.'],
    ['What is the safe way to use an API key?', ['Store it in Colab Secrets and read it with userdata.get()', 'Paste it into a text cell', 'Put it in the notebook title', 'Share it in a comment'], 0, 'Secrets stay with your account, not the notebook.'],
    ['Text cells are written in…', ['Markdown', 'SQL', 'C++', 'YAML'], 0, 'Markdown gives headings, lists, links and maths.'],
    ['What is a runtime?', ['The cloud virtual machine with a Python kernel that runs your code', 'The notebook file itself', 'Your browser', 'A countdown timer'], 0, 'The runtime is the computer doing the work.'],
    ['What does Runtime → Restart session do?', ['Clears variables in memory but keeps files on disk', 'Deletes the notebook', 'Upgrades the GPU', 'Shares the notebook'], 0, 'A restart resets the Python kernel only.'],
    ['After reopening a notebook you get “NameError: not defined”. Why?', ['The session restarted, so earlier cells must run again', 'Colab deleted your code', 'Python has a bug', 'Your Drive is full'], 0, 'Variables only exist after their cell runs in the current session.'],
    ['How do you share a notebook with a teammate?', ['Use the Share button, like Google Docs', 'Email an .exe file', 'You cannot share notebooks', 'Print it'], 0, 'You can give view, comment or edit access.'],
    ['What is a TPU?', ['Google’s chip built to speed up tensor maths in ML', 'A type of notebook', 'A text processing unit', 'A file format'], 0, 'Tensor Processing Units accelerate matrix operations.'],
    ['How can you open a notebook from GitHub?', ['File → Open notebook → GitHub tab', 'It is not possible', 'Only by uploading a zip', 'Forking it on GitHub'], 0, 'You can also use a colab.research.google.com/github/… link.'],
    ['What happens if a free session sits idle?', ['It disconnects after a while, so keep important work saved', 'It runs forever', 'It starts charging you', 'It gets faster'], 0, 'Idle runtimes are recycled for other users.'],
    ['What is %timeit?', ['A magic command that measures how long code takes', 'A comment', 'A shell command', 'A separate timer app'], 0, 'Magics start with % (line) or %% (cell).'],
    ['What paid options does Colab have?', ['Colab Pro / Pro+ and pay-as-you-go compute units', 'No paid plans', 'Only enterprise contracts', 'Only ad removal'], 0, 'Paid plans give better GPUs and longer sessions.'],
    ['Why is Colab like renting a professional kitchen?', ['You use big equipment (GPUs) without buying it, but the counter is cleared when you leave', 'It serves food', 'It is free forever with no limits', 'It is the same as Google Docs'], 0, 'Powerful but temporary: save what you want to keep.']
  ]
});
