(window.AI = window.AI || { concepts: [], glossary: [] }).concepts.push({
  id: 'tools',
  title: 'Tools and tool calling',
  group: 'core',
  blurb: 'How a language model asks your code to run a function, like checking the weather, and uses the result in its answer.',
  minutes: 12,

  lesson: [
    {
      type: 'choice',
      title: 'Can the model know this?',
      text: 'You ask a plain language model, with no tools: “What is the weather in Tokyo right now?” What happens?',
      opts: ['It looks out of a window in Tokyo', 'It cannot know live data, so it guesses or says it does not know', 'It always gives the exact current weather'],
      ans: 1,
      good: 'Right. A model only knows what was in its training data. For live data or actions, it needs a tool, such as a get_weather function your app can run.',
      bad: 'A model is text in, text out. It has no live connection to the world unless you give it one.'
    },
    {
      type: 'order',
      title: 'Follow one tool call',
      text: 'Put the round trip of a tool call in order.',
      items: ['App sends the question plus a list of tools to the model', 'Model replies with a tool call: get_weather {"city": "Tokyo"}', 'App runs get_weather("Tokyo")', 'App sends the result back to the model', 'Model writes the final answer for the user'],
      good: 'That is the whole trick. The model never runs anything itself: it asks, your app does, and the model uses the result.',
      bad: 'The model has to know which tools exist before it can ask for one, and it needs the result before it can answer.'
    },
    {
      type: 'choice',
      title: 'Who runs the function?',
      text: 'The model replied with get_weather {"city": "Tokyo"}. Who actually runs get_weather?',
      opts: ['The language model, inside itself', 'Your application code', 'The user, by hand'],
      ans: 1,
      good: 'Yes. The model only produces a structured request. Your code decides whether to run it, runs it, and returns the result. (Some providers also offer server-side tools, like web search, that they run for you.)',
      bad: 'The model produces text, including a structured request. Something else has to execute it.'
    },
    {
      type: 'choice',
      title: 'Write a good tool definition',
      text: 'The model only sees what you describe. Which tool definition will it use correctly?',
      opts: ['{ "name": "do_stuff" }', '{\n  "name": "get_weather",\n  "description": "Get the current weather for a city.",\n  "input_schema": {\n    "type": "object",\n    "properties": { "city": { "type": "string" } },\n    "required": ["city"]\n  }\n}', '{ "name": "weather", "description": "weather" }'],
      ans: 1,
      mono: true,
      good: 'Right. A clear name, a description that says what it does and when to use it, and a JSON Schema for the inputs. That is what the model reasons over.',
      bad: 'The model cannot read your code, only this definition. Which one tells it what the tool does and what to send?'
    },
    {
      type: 'sort',
      title: 'Tool needed?',
      text: 'Which requests need a tool, and which can the model handle alone?',
      buckets: ['Needs a tool', 'Model alone'],
      items: [
        ['What is Apple’s stock price right now?', 0],
        ['Summarise this paragraph I pasted', 1],
        ['Send this summary to my team by email', 0],
        ['Explain recursion with an example', 1],
        ['What is the status of order #1234?', 0]
      ],
      good: 'Tools are for live or private data (prices, your database) and for actions (sending email). Reasoning and writing about what is already in the chat needs no tool.',
      bad: 'Ask yourself: does it need fresh or private data, or does it change something in the world? Then it needs a tool.'
    },
    {
      type: 'choice',
      title: 'Three cities at once',
      text: 'User: “What is the weather in Paris, London and Rome?” What can a modern model do?',
      opts: ['Request three get_weather calls in one turn (parallel tool calls)', 'Answer for Paris only', 'Make up the weather for all three'],
      ans: 0,
      good: 'Yes. Parallel tool calls let the model ask for several independent calls at once. Your app runs them, sends back three results, and the model answers in one go.',
      bad: 'The calls do not depend on each other, so the model can ask for all of them together.'
    }
  ],

  explain: {
    intro: '<b>Tool calling</b> (also called <b>function calling</b>) lets a language model ask your application to run a function, such as <code>get_weather</code>, <code>search_orders</code> or <code>send_email</code>. You describe the tools; the model decides when to use one and fills in the arguments as JSON; <b>your code runs it</b> and sends back the result; the model then writes its answer.',
    sections: [
      { h: 'Why models need tools', body: '<p>On its own a model can only use what it learned in training. It cannot see today’s prices, your database or your calendar, and it cannot send anything. Tools give it <b>fresh data</b> and the ability to <b>take actions</b>.</p>' },
      { h: 'The round trip', body: '<ol><li>Your app sends the user’s message and a list of <b>tool definitions</b> (name, description, input schema).</li><li>The model replies with a <b>tool call</b>: the tool name and JSON arguments. The response signals this, for example with a stop reason of <code>tool_use</code>.</li><li>Your app <b>validates and runs</b> the function.</li><li>Your app sends the <b>tool result</b> back to the model.</li><li>The model writes the final answer, or calls another tool.</li></ol>' },
      { h: 'Defining a tool well', body: '<ul><li><b>Name:</b> clear and specific, like <code>get_weather</code>.</li><li><b>Description:</b> what it does, when to use it and what it returns. This matters most.</li><li><b>Input schema:</b> a JSON Schema listing each parameter, its type and which are required.</li></ul><p>The model never sees your function’s code, only this definition.</p>' },
      { h: 'Useful options', body: '<ul><li><b>Tool choice:</b> let the model decide (auto), force a specific tool, or force it to use some tool.</li><li><b>Parallel calls:</b> several independent calls in one turn.</li><li><b>Errors as results:</b> if a call fails, return a clear error message so the model can fix its input and retry.</li><li><b>MCP (Model Context Protocol):</b> an open standard for packaging tools and data as servers that many AI apps can plug into.</li></ul>' },
      { h: 'Tools and agents', body: '<p>An agent is essentially tool calling in a loop: call a tool, read the result, decide the next call, until the goal is done. Learn tool calling and you understand the engine inside every agent.</p>' }
    ],
    analogies: [
      { t: 'A waiter and a kitchen', story: 'A waiter cannot cook. They read the menu, write your order on a ticket in a set format, pass it to the kitchen, and bring back the dish. The model is the waiter; your code is the kitchen.', map: [['The menu', 'Tool definitions'], ['Order ticket “2 × pasta, no cheese”', 'Tool call with JSON arguments'], ['The kitchen cooking', 'Your app running the function'], ['The dish coming out', 'Tool result'], ['Serving and describing it', 'Final answer']] },
      { t: 'A manager with assistants', story: 'A manager does not look up every number. They ask “Sam, pull last month’s sales for Europe” and use the figure in their report. They need to know who can do what.', map: [['The manager', 'The model'], ['List of who does what', 'Tool descriptions'], ['A precise request', 'Tool call'], ['The number Sam sends back', 'Tool result']] },
      { t: 'A smartphone’s apps', story: 'A phone is clever, but to get a ride it opens the ride app, fills in pick-up and destination, and shows you the result. Each app is a tool with specific inputs.', map: [['Apps on the phone', 'Available tools'], ['Pick-up and destination fields', 'Input schema'], ['The app doing the booking', 'Your code executing']] }
    ],
    examples: [
      { t: 'Weather and maps', body: 'get_weather(city), find_places(query, near) give live answers.' },
      { t: 'Customer service', body: 'lookup_order(id) and create_return(id, reason) let the model help with real orders.' },
      { t: 'Calculators and code', body: 'A calculator or code-execution tool avoids arithmetic mistakes on big numbers.' },
      { t: 'Workplace apps', body: 'Through MCP servers, assistants can read docs, create tickets or check calendars.' }
    ],
    code: [
      { t: 'A tool definition (JSON Schema)', code: '{\n  "name": "get_weather",\n  "description": "Get the current weather for a city. Use when the user asks about weather now.",\n  "input_schema": {\n    "type": "object",\n    "properties": {\n      "city": { "type": "string", "description": "City name, e.g. Tokyo" },\n      "unit": { "type": "string", "enum": ["celsius", "fahrenheit"] }\n    },\n    "required": ["city"]\n  }\n}' },
      { t: 'What the model sends back', code: '{\n  "type": "tool_use",\n  "id": "call_01",\n  "name": "get_weather",\n  "input": { "city": "Tokyo", "unit": "celsius" }\n}' },
      { t: 'Your app runs it and replies', code: 'result = get_weather(**call.input)   # your real code\nmessages.append({\n  "role": "user",\n  "content": [{ "type": "tool_result",\n                "tool_use_id": "call_01",\n                "content": "18°C, light rain" }]\n})' }
    ],
    checks: [
      ['Does the model ever run your function?', 'No. It only asks, with a name and JSON arguments. Your code decides whether to run it and returns the result.'],
      ['What is the most important part of a tool definition?', 'The description: what the tool does and when to use it. The model chooses tools by reading it.']
    ]
  },

  cards: [
    ['Tool calling', 'The model asks your app to run a named function with JSON arguments, then uses the result in its answer.'],
    ['Function calling', 'Another name for tool calling, used by several model providers.'],
    ['Tool definition', 'Name + description + input schema. It is all the model sees about a tool.'],
    ['JSON Schema', 'A standard way to describe the shape of JSON: properties, types, enums and required fields.'],
    ['Tool call (tool_use)', 'The model’s structured request, e.g. { name: "get_weather", input: { city: "Tokyo" } }.'],
    ['Tool result', 'The output your app sends back to the model, linked to the call’s id.'],
    ['Who executes the tool?', 'Your application (client tools). Some providers also run server tools, like web search, for you.'],
    ['Parallel tool calls', 'Several independent tool calls requested in a single model turn.'],
    ['Tool choice', 'Setting that lets the model decide (auto), forces a specific tool, or requires some tool.'],
    ['MCP', 'Model Context Protocol: an open standard for exposing tools and data to AI apps through servers.'],
    ['Validating arguments', 'Check the model’s inputs in code before running; return a clear error so it can retry.'],
    ['Tools vs agents', 'An agent is tool calling in a loop, choosing the next call from each result.']
  ],

  map: {
    center: 'Tool calling',
    branches: [
      { t: 'Why tools', kids: [['Live data', 'Weather, prices, news.'], ['Private data', 'Your database, files, calendar.'], ['Actions', 'Send email, create tickets, book.'], ['Exact maths', 'Calculators and code.']] },
      { t: 'Defining a tool', kids: [['Name', 'Clear and specific: get_weather.'], ['Description', 'What, when, and what it returns.'], ['Input schema', 'JSON Schema of the parameters.']] },
      { t: 'The round trip', kids: [['Send tools', 'Message plus tool list.'], ['Tool call', 'Model returns name and JSON input.'], ['Execute', 'Your app runs the function.'], ['Tool result', 'Sent back with the call id.'], ['Answer', 'Model replies or calls again.']] },
      { t: 'Options', kids: [['Tool choice', 'auto, specific tool, or any.'], ['Parallel calls', 'Many at once.'], ['Server tools', 'Run by the provider, e.g. web search.']] },
      { t: 'Safety and scale', kids: [['Validate inputs', 'Never trust arguments blindly.'], ['Confirm risky actions', 'Ask a human first.'], ['MCP', 'Standard way to share tools.']] }
    ]
  },

  diagram: {
    title: 'One tool call, end to end',
    h: 470,
    nodes: [
      { id: 'user', t: 'User', sub: '“Weather in Tokyo?”', x: 20, y: 190, w: 170, info: 'The person asking. They only see the final answer, not the tool call in between.' },
      { id: 'app', t: 'Your app', sub: 'orchestrates the calls', x: 290, y: 180, w: 200, h: 80, info: 'Your code sits in the middle. It sends messages and tool definitions to the model, runs tools when asked, and returns results.' },
      { id: 'llm', t: 'Language model', sub: 'decides and writes', x: 290, y: 30, w: 200, info: 'Reads the question and the tool list. Replies either with text or with a tool call (name + JSON arguments).' },
      { id: 'defs', t: 'Tool definitions', sub: 'name, description, schema', x: 640, y: 30, w: 210, info: 'The “menu” of tools: { name: "get_weather", description, input_schema }. Sent with every request.' },
      { id: 'api', t: 'Weather API', sub: 'the real function', x: 640, y: 200, w: 210, info: 'The code that actually does the work. Here it calls a weather service and returns “18°C, light rain”.' },
      { id: 'ans', t: 'Final answer', sub: '“18°C and light rain”', x: 290, y: 370, w: 200, info: 'The model turns the tool result into a friendly reply for the user.' }
    ],
    edges: [['user', 'app', 'question'], ['app', 'llm', 'message + tools'], ['defs', 'app', 'tool list'], ['llm', 'app', 'tool_use'], ['app', 'api', 'run function'], ['app', 'ans', 'reply']],
    flow: [
      { n: ['user', 'app'], e: [0], text: 'The user asks: “What is the weather in Tokyo?”', code: '{ "role": "user", "content": "What is the weather in Tokyo?" }' },
      { n: ['defs', 'app', 'llm'], e: [2, 1], text: 'Your app sends the message plus the tool definitions to the model.', code: 'tools = [{ "name": "get_weather", "input_schema": {...} }]' },
      { n: ['llm', 'app'], e: [3], text: 'The model cannot know live weather, so it replies with a tool call instead of text.', code: '{ "type": "tool_use", "name": "get_weather",\n  "input": { "city": "Tokyo" } }' },
      { n: ['app', 'api'], e: [4], text: 'Your app validates the arguments and runs the real function.', code: 'get_weather(city="Tokyo")  →  "18°C, light rain"' },
      { n: ['app', 'llm'], e: [1], text: 'Your app sends the tool result back to the model, linked by the call id.', code: '{ "type": "tool_result", "tool_use_id": "call_01",\n  "content": "18°C, light rain" }' },
      { n: ['app', 'ans', 'user'], e: [5], text: 'The model writes the final answer, and your app shows it to the user.', code: '"It is 18°C in Tokyo with light rain. Take an umbrella!"' }
    ]
  },

  quiz: [
    ['What is tool calling?', ['The model asks your app to run a named function with arguments, then uses the result', 'The model phones someone', 'The model always runs code inside itself', 'A way of training models'], 0, 'The model requests; your app executes.'],
    ['Who runs a client-side tool?', ['Your application code', 'The language model', 'The user', 'The GPU'], 0, 'The model only produces the structured request.'],
    ['What does the model need to know about each tool?', ['Its name, description and input schema', 'Its full source code', 'Your server password', 'Nothing'], 0, 'The definition is all the model sees.'],
    ['Tool inputs are usually described with…', ['JSON Schema', 'HTML', 'CSS', 'SQL'], 0, 'JSON Schema lists properties, types and required fields.'],
    ['What does a tool call from the model contain?', ['The tool name and JSON arguments', 'Only the final answer', 'An image', 'A password'], 0, 'For example get_weather with {"city": "Tokyo"}.'],
    ['After running the tool, your app…', ['Sends the result back to the model as a tool result', 'Ends the conversation', 'Retrains the model', 'Deletes the call'], 0, 'The model needs the result to finish its answer.'],
    ['Why give models tools?', ['For live or private data and to take actions', 'To make models smaller', 'To remove the need for prompts', 'For spell checking'], 0, 'Tools reach beyond the training data.'],
    ['What makes a good tool description?', ['It says what the tool does, when to use it and what parameters mean', 'A single word', 'Leaving it empty', 'Being vague so it fits more cases'], 0, 'The model picks tools by reading descriptions.'],
    ['What are parallel tool calls?', ['Several independent calls requested in one turn', 'Two models answering at once', 'Calling the same tool by mistake', 'GPU parallelism'], 0, 'For example weather for three cities at once.'],
    ['The model passes a number where a string is expected. Best defence?', ['Validate in code and return a clear error so the model can retry', 'Trust it', 'Crash the app', 'Ignore the call'], 0, 'Errors are useful feedback for the model.'],
    ['Tool choice “auto” means…', ['The model decides whether to call a tool or answer directly', 'It must always call a tool', 'It may never call a tool', 'It picks a random tool'], 0, 'You can also force a specific tool.'],
    ['What is MCP?', ['An open standard for connecting AI apps to tools and data through servers', 'A type of GPU', 'A language model', 'A dataset'], 0, 'Model Context Protocol lets one tool server work across many apps.'],
    ['Which request needs a tool?', ['Checking a live order status in your database', 'Explaining what an API is', 'Rewriting a sentence', 'Writing a short poem'], 0, 'Private, live data needs a tool.'],
    ['How do tool calling and agents relate?', ['Agents use tool calling repeatedly inside their loop', 'They are unrelated', 'Agents replace tools', 'Tools replace agents'], 0, 'Agent = tool calling in a loop.'],
    ['A tool can delete accounts. What should you do?', ['Require confirmation and limit permissions', 'Expose it freely', 'Give it a vague name', 'Hide its description'], 0, 'Risky actions need a human check.'],
    ['Does the model see your function’s code?', ['No, only the name, description and schema you send', 'Yes, always', 'Only if it is Python', 'Only if it is short'], 0, 'Write the description as if it were the documentation.'],
    ['In the waiter analogy, who is the kitchen?', ['Your app and tools, which actually do the work', 'The customer', 'The menu', 'The bill'], 0, 'The menu is the tool list; the order ticket is the tool call.'],
    ['How do you know the model wants a tool?', ['The response contains a tool call, e.g. stop reason “tool_use”', 'It returns an empty reply', 'It throws an error', 'It apologises'], 0, 'Your code checks for tool calls in each response.'],
    ['How is structured output different from tool calling?', ['Both follow a schema, but tool calling means your app runs something and returns a result', 'They are exactly the same', 'Structured output runs code', 'They are unrelated'], 0, 'Structured output is for shaping the answer itself.'],
    ['What should a tool result look like?', ['Concise and relevant, so it fits the context window', 'The whole database', 'Always an image', 'Empty'], 0, 'Big results cost tokens and can confuse the model.']
  ]
});
