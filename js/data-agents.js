(window.AI = window.AI || { concepts: [], glossary: [] }).concepts.push({
  id: 'agents',
  title: 'AI agents',
  group: 'core',
  blurb: 'How an AI can take a goal, plan its own steps, use tools and keep going until the job is done.',
  minutes: 12,

  lesson: [
    {
      type: 'choice',
      title: 'Which one is an agent?',
      text: 'Three AI systems get a request. Only one of them behaves like an agent. Tap it.',
      opts: [
        'You ask “What is the capital of Japan?” and it replies “Tokyo.”',
        'You say “Book me the cheapest flight to Rome next Friday.” It searches three airline sites, compares prices, books a seat and emails you the ticket.',
        'It underlines a misspelled word while you type.'
      ],
      ans: 1,
      good: 'Right. An agent is given a goal, not a single question. It decides its own steps, uses tools (search, booking, email) and keeps going until the goal is met.',
      bad: 'That one answers once and stops. Look for the system that decides its own steps and uses tools.'
    },
    {
      type: 'order',
      title: 'Build the agent loop',
      text: 'Every agent runs the same loop. Tap the steps in the order they happen.',
      items: ['Receive the goal', 'Think: plan the next step', 'Act: call a tool', 'Observe the result', 'Repeat, or finish with an answer'],
      good: 'That is the loop: think, act, observe, repeat. The agent keeps cycling until the goal is reached or a limit stops it.',
      bad: 'An agent has to know the goal first, and it can only observe a result after it has acted. Clear and try again.'
    },
    {
      type: 'choice',
      title: 'What should the agent do next?',
      text: 'Goal: “Should I pack an umbrella for Paris tomorrow?” The agent already called the weather tool. Here is what it observed:',
      code: 'get_weather("Paris", "tomorrow")\n→ { "rain_chance": 80, "temp_c": 14 }',
      opts: ['Call the weather tool again to be sure', 'Answer: “Yes, pack an umbrella. There is an 80% chance of rain.”', 'Search for umbrella shops in Paris'],
      ans: 1,
      good: 'Exactly. The observation answers the goal, so the agent stops and replies. Knowing when to stop matters as much as knowing what to do.',
      bad: 'The agent already has what it needs. Extra steps cost time and money. Which option finishes the goal?'
    },
    {
      type: 'sort',
      title: 'Name the parts of an agent',
      text: 'A travel agent bot has these pieces. Put each one in the right box.',
      buckets: ['Brain', 'Tools', 'Memory', 'Instructions'],
      items: [
        ['The language model that decides what to do', 0],
        ['A flight search API', 1],
        ['Notes on what it has already tried', 2],
        ['“You are a helpful travel assistant. Never book without asking.”', 3],
        ['An email-sending function', 1]
      ],
      good: 'The model is the brain, tools are its hands, memory holds what happened so far, and instructions (the system prompt) set the rules.',
      bad: 'Hint: anything the agent can call to do something is a tool. The rules it is given are instructions.'
    },
    {
      type: 'choice',
      title: 'Keep a human in the loop',
      text: 'A support agent decides a customer deserves a $500 refund. What is the safest design?',
      opts: ['Let the agent issue any refund it decides on', 'Let the agent prepare the refund, and ask a person to approve anything over $100', 'Remove all tools so it can only chat'],
      ans: 1,
      good: 'Yes. Human-in-the-loop keeps the speed of an agent while a person signs off on high-impact actions. This is a common guardrail.',
      bad: 'Full freedom is risky, and no tools makes the agent useless. Look for the middle ground.'
    },
    {
      type: 'choice',
      title: 'Agent or workflow?',
      text: 'Every invoice goes through the same steps: read the PDF, pull out the total and date, save them to a database. What fits best?',
      opts: ['A fixed workflow: the same steps in code every time', 'An autonomous agent that decides its own steps'],
      ans: 0,
      good: 'Right. When the steps are known in advance, a fixed workflow is cheaper and more predictable. Use an agent when the path cannot be planned ahead.',
      bad: 'The steps never change here. An agent adds cost and unpredictability you do not need.'
    }
  ],

  explain: {
    intro: 'An <b>AI agent</b> is a system where a language model is given a <b>goal</b> and some <b>tools</b>, and then decides for itself which steps to take, in a loop, until the goal is done. A chatbot answers. An agent <b>acts</b>.',
    sections: [
      { h: 'The loop at the heart of every agent', body: '<p>Agents repeat a simple cycle: <b>think</b> about the next step, <b>act</b> by calling a tool, <b>observe</b> what came back, and <b>repeat</b>. The loop ends when the goal is met, or when a limit (max steps, time, budget) is hit.</p><p>This pattern is often called <b>ReAct</b>, short for Reasoning + Acting: the model writes a short thought, takes an action, reads the result, and thinks again.</p>' },
      { h: 'The four parts', body: '<ul><li><b>Brain:</b> the language model that reasons and picks the next action.</li><li><b>Tools:</b> functions it can call, like web search, a calculator, a code runner, a database or email.</li><li><b>Memory:</b> short-term (the conversation so far, in the context window) and long-term (notes or a vector database it can look things up in later).</li><li><b>Instructions:</b> the system prompt that sets its role, rules and limits.</li></ul>' },
      { h: 'Agent or workflow?', body: '<p>A <b>workflow</b> follows steps you wrote in code. An <b>agent</b> chooses its own steps. Workflows are cheaper and more predictable; agents are better when the path is unknown, like “find and fix the bug that makes this test fail”. Many real systems mix both.</p>' },
      { h: 'Common patterns', body: '<ul><li><b>Plan and execute:</b> write a plan of sub-tasks first, then work through it.</li><li><b>Reflection:</b> review its own draft and improve it before answering.</li><li><b>Multi-agent:</b> an orchestrator splits the work and hands parts to specialised sub-agents, then combines the results.</li></ul>' },
      { h: 'What can go wrong', body: '<ul><li><b>Endless loops:</b> set a maximum number of steps.</li><li><b>Wrong tool inputs:</b> validate arguments and return clear errors so it can retry.</li><li><b>Cost:</b> every loop step is another model call.</li><li><b>Unsafe actions:</b> limit permissions and ask a human to approve risky steps.</li></ul>' }
    ],
    analogies: [
      { t: 'A travel agent', story: 'You say “a week in Italy in May, under $2,000”. A good travel agent does not ask you for every step. They call hotels, check flights, compare prices, note what they found and come back with a plan.', map: [['Your request', 'The goal'], ['Phone, booking sites, email', 'Tools'], ['Their notepad', 'Memory'], ['Agency rules (“confirm before paying”)', 'Instructions and guardrails'], ['Call, check, adjust, call again', 'The agent loop']] },
      { t: 'A chef with a full fridge', story: 'Asked to “make dinner from what is in the fridge”, a chef opens the fridge, picks a recipe, cooks, tastes, adds salt, tastes again, and serves when it is right.', map: [['Opening the fridge', 'Observe'], ['Choosing a recipe', 'Think / plan'], ['Chopping and cooking', 'Act'], ['Tasting and adjusting', 'Observe and repeat'], ['Serving the dish', 'Final answer']] },
      { t: 'A GPS that reroutes', story: 'Your map app plans a route, watches traffic as you drive, and changes the plan when a road is closed. It keeps one goal (get you there) while the steps change.', map: [['Destination', 'Goal'], ['Live traffic feed', 'Tool results'], ['Recalculating', 'Re-planning in the loop'], ['Arrived', 'Stopping condition']] }
    ],
    examples: [
      { t: 'Coding agents', body: 'Read the files in a project, edit code, run the tests, read the errors and try again until the tests pass.' },
      { t: 'Research agents', body: 'Search the web, open sources, take notes and write a report with citations.' },
      { t: 'Customer support', body: 'Look up an order, check the return policy, prepare a refund and ask a human to approve it.' },
      { t: 'Data analysis', body: 'Load a spreadsheet, write and run code to chart it, notice an odd value and investigate.' }
    ],
    code: [
      { t: 'An agent loop in a few lines (pseudo-Python)', code: 'messages = [goal]\nfor step in range(10):              # max steps = a guardrail\n    reply = llm(messages, tools=TOOLS)   # think\n    if reply.tool_call:                   # act\n        result = run_tool(reply.tool_call)\n        messages.append(result)           # observe\n    else:\n        print(reply.text)                 # goal met: finish\n        break' }
    ],
    checks: [
      ['What turns a chatbot into an agent?', 'Giving it a goal, tools it can call, and a loop so it can decide and take several steps on its own.'],
      ['Why give an agent a maximum number of steps?', 'So it cannot loop forever or run up a big bill if it gets stuck.']
    ]
  },

  cards: [
    ['What is an AI agent?', 'A system where a language model decides its own steps and uses tools in a loop to reach a goal.'],
    ['The agent loop', 'Think → Act (call a tool) → Observe the result → Repeat, until the goal is met or a limit is reached.'],
    ['ReAct', 'Reasoning + Acting. The model alternates short reasoning with tool actions and reads each result before the next step.'],
    ['Tool (for an agent)', 'A function or API the agent can call: web search, calculator, code runner, database, email.'],
    ['Short-term memory', 'What is in the context window right now: the conversation, tool results and notes from this task.'],
    ['Long-term memory', 'Information stored outside the model, like files or a vector database, that the agent can look up later.'],
    ['Workflow vs agent', 'Workflow: steps fixed in code. Agent: the model chooses the steps. Use agents when the path is not known in advance.'],
    ['Orchestrator', 'In a multi-agent system, the agent that splits the task, delegates to sub-agents and combines their results.'],
    ['Human-in-the-loop', 'A person reviews or approves important actions, like payments or deleting data, before the agent does them.'],
    ['Guardrails', 'Limits and checks on an agent: allowed tools, permissions, input validation, approvals and step or cost limits.'],
    ['Stopping condition', 'What ends the loop: goal reached, max steps, time or budget limit, or an error that needs a human.'],
    ['Reflection', 'The agent critiques its own draft or result and improves it before finishing.']
  ],

  map: {
    center: 'AI agents',
    branches: [
      { t: 'Core parts', kids: [['Brain (LLM)', 'The language model that reasons and chooses the next action.'], ['Tools', 'Functions it can call: search, code, APIs, email.'], ['Memory', 'Context window for now, files or vector databases for later.'], ['Instructions', 'The system prompt: role, rules and limits.']] },
      { t: 'The loop', kids: [['Think', 'Decide the next step from the goal and what is known so far.'], ['Act', 'Call a tool with specific inputs.'], ['Observe', 'Read the tool result and update what it knows.'], ['Stop', 'Finish when the goal is met or a limit is reached.']] },
      { t: 'Patterns', kids: [['ReAct', 'Interleave reasoning and actions, one step at a time.'], ['Plan and execute', 'Write a plan of sub-tasks first, then carry it out.'], ['Reflection', 'Review its own output and fix it.'], ['Multi-agent', 'An orchestrator hands sub-tasks to specialised agents.']] },
      { t: 'Real uses', kids: [['Coding', 'Edit files, run tests, fix errors until they pass.'], ['Research', 'Search, read sources, write a cited summary.'], ['Support', 'Look up orders, apply policy, prepare refunds for approval.'], ['Data analysis', 'Load data, run code, chart and explain results.']] },
      { t: 'Risks and guardrails', kids: [['Endless loops', 'Fix: a maximum number of steps.'], ['Bad tool inputs', 'Fix: validate arguments and return clear errors.'], ['Cost', 'Fix: budgets, smaller models for easy steps.'], ['Unsafe actions', 'Fix: least permissions and human approval.']] }
    ]
  },

  diagram: {
    title: 'Inside an agent run',
    h: 470,
    nodes: [
      { id: 'user', t: 'You', sub: 'give a goal', x: 30, y: 190, w: 140, info: 'You set the goal, for example “Find the 3 best-rated cafés near me that are open now.” You can also be asked to approve risky actions.' },
      { id: 'agent', t: 'Agent (LLM)', sub: 'thinks and decides', x: 300, y: 180, w: 190, h: 80, info: 'The language model reads the goal, its instructions and memory, then decides: call a tool, or give the final answer.' },
      { id: 'mem', t: 'Memory', sub: 'notes and history', x: 310, y: 30, w: 170, info: 'Short-term: the messages and tool results so far. Long-term: saved notes or a vector database it can search.' },
      { id: 'search', t: 'Web search', sub: 'tool', x: 660, y: 40, w: 170, info: 'A tool the agent can call with a query. It returns a list of results the agent then reads.' },
      { id: 'maps', t: 'Maps API', sub: 'tool', x: 660, y: 195, w: 170, info: 'A tool that returns places, opening hours and ratings for a location.' },
      { id: 'code', t: 'Code runner', sub: 'tool', x: 660, y: 350, w: 170, info: 'A tool that runs code, for example to sort or filter results.' },
      { id: 'out', t: 'Final answer', sub: 'goal met', x: 305, y: 370, w: 180, info: 'When the agent judges that the goal is met, it stops the loop and replies.' }
    ],
    edges: [['user', 'agent', 'goal'], ['agent', 'mem', 'read / write'], ['agent', 'search', 'call'], ['agent', 'maps', 'call'], ['agent', 'code', 'call'], ['agent', 'out', 'finish']],
    flow: [
      { n: ['user', 'agent'], e: [0], text: 'You give the goal: “3 best-rated cafés near me that are open now.”' },
      { n: ['agent', 'mem'], e: [1], text: 'The agent checks memory: it knows your location from earlier in the chat.' },
      { n: ['agent', 'maps'], e: [3], text: 'Think → Act: it calls the Maps API for cafés near you. Observe: 12 cafés come back with ratings and hours.' },
      { n: ['agent', 'code'], e: [4], text: 'It calls the code runner to keep only cafés open now and sort by rating.' },
      { n: ['agent', 'search'], e: [2], text: 'One café has no reviews, so it searches the web to check it. Each step is another trip round the loop.' },
      { n: ['agent', 'mem'], e: [1], text: 'It writes a note of what it found, so it does not repeat work.' },
      { n: ['agent', 'out'], e: [5], text: 'Goal met: it stops and replies with the top 3. No more tool calls needed.' }
    ]
  },

  quiz: [
    ['What best describes an AI agent?', ['A language model that decides its own steps and uses tools in a loop to reach a goal', 'A model that answers one question and stops', 'A database of saved prompts', 'A chatbot with a nicer design'], 0, 'Autonomy over the steps, plus tools and a loop, is what makes it an agent.'],
    ['What is the basic agent loop?', ['Think → Act → Observe → repeat', 'Act → Stop → Think', 'Observe → Train → Deploy', 'Plan → Train → Act'], 0, 'The agent thinks, acts with a tool, observes the result, and repeats until done.'],
    ['In “ReAct”, what does “Re” stand for?', ['Reasoning', 'Retrieval', 'Reinforcement', 'Recursion'], 0, 'ReAct = Reasoning + Acting, interleaved step by step.'],
    ['What is a “tool” for an agent?', ['A function or API it can call, like search or a calculator', 'The GPU it runs on', 'A prompt template', 'A training dataset'], 0, 'Tools let the model reach outside itself to get information or take actions.'],
    ['Which is short-term memory?', ['The current conversation in the context window', 'A vector database', 'The model weights', 'A backup drive'], 0, 'Short-term memory is what the model can see right now in its context.'],
    ['Where does long-term memory usually live?', ['Outside the model, in files or a vector database it can search', 'Inside the weights, updated every chat', 'In the GPU cache', 'Nowhere, agents have none'], 0, 'Long-term memory is stored externally and pulled back in when relevant.'],
    ['When is a fixed workflow better than an agent?', ['When the steps are known and always the same', 'When the task is open-ended', 'When you need creative exploration', 'Never'], 0, 'Fixed steps are cheaper and more predictable when the path is known.'],
    ['Why set a maximum number of steps?', ['To prevent endless loops and runaway cost', 'To make the model smarter', 'Because the law requires it', 'To add memory'], 0, 'A step limit is a simple guardrail against an agent getting stuck.'],
    ['What does human-in-the-loop mean?', ['A person approves or reviews important actions', 'Humans write every step of the plan', 'The model is trained live by people', 'The user types faster'], 0, 'People sign off on high-impact steps like payments or deletions.'],
    ['What does an orchestrator do in a multi-agent system?', ['Splits the work, hands sub-tasks to other agents and combines results', 'Stores long-term memory', 'Schedules GPU jobs', 'Only runs tests'], 0, 'The orchestrator is the manager; sub-agents are the specialists.'],
    ['A tool returns “city not found”. What should a good agent do?', ['Read the error, fix the input or ask the user, then try again', 'Invent an answer anyway', 'Stop forever', 'Repeat the same call 100 times'], 0, 'Errors are observations too. Good agents adapt to them.'],
    ['In the loop, what is an “observation”?', ['The result that comes back after an action', 'The user’s first message', 'The system prompt', 'The model’s weights'], 0, 'The agent observes tool results and uses them to decide what to do next.'],
    ['Which task benefits most from an agent?', ['Research three laptops, compare reviews and prices, and recommend one', 'Translate one sentence', 'Add 2 + 2', 'Check the spelling of one word'], 0, 'It needs several steps, several tools and judgement along the way.'],
    ['Which tools does a coding agent usually have?', ['Read files, edit files and run commands or tests', 'Only image generation', 'Only a calendar', 'None at all'], 0, 'Coding agents work in a loop: edit, run, read errors, fix.'],
    ['What is the reflection pattern?', ['The agent reviews its own output and improves it before finishing', 'The agent copies the user’s tone', 'The agent copies another agent', 'The agent saves screenshots'], 0, 'Self-critique catches mistakes before the user sees them.'],
    ['What is plan-and-execute?', ['Write a plan of sub-tasks first, then carry them out step by step', 'Act randomly and hope', 'Plan but never act', 'Train a new model'], 0, 'Planning first helps with long, multi-part tasks.'],
    ['What is the main risk of broad permissions?', ['The agent might take harmful or costly actions by mistake', 'It gets worse at maths', 'It forgets its name', 'There is no risk'], 0, 'Give agents the least permissions they need.'],
    ['What are guardrails?', ['Limits and checks on what an agent can do', 'Faster GPUs', 'A list of model sizes', 'Data labels'], 0, 'Allowed tools, validation, approvals and budgets keep agents safe.'],
    ['In the travel-agent analogy, what are the “tools”?', ['The phone, booking sites and email', 'Your holiday goal', 'The notepad of what is done', 'The final itinerary'], 0, 'Tools are what the agent uses to act in the world.'],
    ['Why do agents usually cost more than one prompt?', ['Each loop step is another model call, so tokens add up', 'They need special hardware', 'Every tool charges a fee', 'They do not cost more'], 0, 'Ten steps means roughly ten model calls, each reading the growing history.']
  ]
});
