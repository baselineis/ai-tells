# AI tells

Words, phrases and sentence shapes that readers have learned to read as machine-written, with a plainer choice for each. 93 entries and 5 sentence patterns, as JSON and CSV, plus a tiny zero-dependency checker.

It's the list behind [AI words and phrases to avoid](https://prose.is/learn/ai-words) and the free [AI tells checker](https://prose.is/tools/ai-tells) from [Prose](https://prose.is).

## Why these words

None of these words is wrong. People used all of them before language models existed. The trouble is frequency: models reach for them far more often than most writers do, so readers have started to treat them as a signature.

Once a reader suspects nobody wrote a sentence, they stop reading it closely. So the test for each word is simple: is it doing work here, or is it filling space? If a plainer word says the same thing, use the plainer word.

This is a style check, not an AI detector. A person can write every one of these, and plenty did.

## Use it

**The data.** Take [`ai-tells.json`](ai-tells.json) or [`ai-tells.csv`](ai-tells.csv) as they are. Each entry has:

- `find`: the text to look for, lower case. Match it case-insensitively on word boundaries. A trailing `*` matches any ending, so `delv*` finds delve, delves, delved and delving.
- `label`: how to show it to a reader.
- `instead`: what to write instead.

`patterns` are sentence shapes rather than words. Each `pattern` is a JavaScript regular expression source; run it with the `gi` flags.

**In a system prompt.** Paste the words in as a list of things to avoid. It cuts most of them from model output, though not all, so check the result too.

**The checker (Node 20.10+ or any bundler).**

```sh
npm install github:baselineis/ai-tells
```

```js
import { check } from 'ai-tells';

check("Let's delve into how you can leverage your voice.");
// [
//   { start: 6, end: 11, match: 'delve', label: 'delve', category: 'words', instead: 'look at, dig into, examine' },
//   { start: 29, end: 37, match: 'leverage', label: 'leverage', category: 'words', instead: 'use' }
// ]
```

Where two tells overlap, the longer one wins: "in the realm of" is reported once, not again as "realm".

Or paste a draft into the [online checker](https://prose.is/tools/ai-tells). It runs in your browser and the text never leaves the page.

## How to use the list

Don't search and replace. A draft with every flagged word swapped for a synonym reads just as flat. Look at each one and ask what you meant. Often the fix is to name the specific thing, give the number, or cut the sentence.

Avoiding a list also won't give a draft a voice. That comes from the other direction: knowing how you write and holding edits to it. See the [tone of voice guide](https://prose.is/learn/tone-of-voice).

## The list

### Stock vocabulary

| Watch for | Try instead |
|---|---|
| delve | Look at, dig into, examine |
| tapestry | Mix, range, or name the actual things |
| leverage | Use |
| robust | Strong, reliable, or say what makes it so |
| seamless | Smooth, easy, or describe what happens |
| unlock | Get, open up, make possible |
| realm | Field, area, world |
| journey | Process, path, or just the steps |
| myriad | Many, or give the number |
| landscape | Market, field, or name it |
| testament | Proof, sign, or show the evidence |
| pivotal | Important, or say why it matters |
| crucial | Important, needed, or say what breaks without it |
| foster | Encourage, build, help |
| underscore | Show, stress |
| showcase | Show |
| intricate | Detailed, complicated |
| vibrant | Lively, busy, or describe it |
| elevate | Improve, raise |
| embark | Start, begin |
| harness | Use |
| multifaceted | Varied, or list the facets |
| comprehensive | Full, complete, or say what it covers |
| nuanced | Subtle, or state the nuance |
| game-changer | Say what changed |
| cutting-edge | New, or say what is new about it |
| ever-evolving | Changing, or cut it |
| fast-paced | Busy, or cut it |
| groundbreaking | New, first, or say what it did first |
| transformative | Say what it changes |
| meticulous | Careful, thorough |
| bustling | Busy |
| beacon | Example, guide |
| supercharge | Speed up, improve |
| streamline | Simplify, shorten |
| empower | Let, help, give |
| holistic | Whole, complete, or name the parts |
| synergy | Say what works better together, and how |
| paramount | Most important |
| plethora | Many, a lot of |
| additionally | Also, or just start the sentence |
| boasts | Has |
| bolster | Support, strengthen |
| garner | Get, win, earn |
| interplay | Say how one thing affects the other |
| enduring | Lasting, or say how long |
| enhance | Improve, or say how |
| highlight | Show, point out, or just say it |
| emphasise | Stress, or just say it |
| align with | Fit, match, agree with |
| renowned | Known, famous, or say who knows it |
| exemplify | Show, be an example of |
| nestled | Is in, sits in |
| valuable insights | Say what you learned |

### Puffed-up phrases

| Watch for | Try instead |
|---|---|
| serves as | Is |
| stands as | Is |
| in the heart of | In, or name the place |
| deep dive | A close look, or just look |
| deeply rooted | Old, long-standing, or say since when |
| indelible mark | Say what changed, and for how long |
| setting the stage for | Led to, made possible |
| focal point | Centre, focus |
| diverse array | Range, or list them |

### Throat-clearing openers

| Watch for | Try instead |
|---|---|
| it's worth noting that | Delete it and start with the point |
| it is worth noting that | Delete it and start with the point |
| it's important to note | Delete it and start with the point |
| it is important to note | Delete it and start with the point |
| in today's | Say what is true now, without the wind-up |
| in the world of | Name the subject and go |
| in the realm of | Name the subject and go |
| when it comes to | Start with the subject |
| let's dive in | Delete it |
| dive into | Look at, read, start |
| at its core | Delete it, or say the core thing |
| that being said | But, still |
| needless to say | Then don't, or just say it |
| whether you're a | Pick the reader you mean |
| imagine a world | Describe the real one |
| great question | Delete it and answer |
| you're absolutely right | Say what was wrong and fix it |
| certainly! | Delete it |
| here's the thing | Delete it and say the thing |

### Announced endings

| Watch for | Try instead |
|---|---|
| in conclusion | End on your last real point |
| in summary | End on your last real point |
| to sum up | End on your last real point |
| at the end of the day | Delete it |
| i hope this helps | Delete it |
| the bottom line | Say it without the label |
| only time will tell | Say what you expect, or stop a sentence earlier |
| despite these challenges | Say what happens next, or stop |
| let me know if | Delete it |
| feel free to | Delete it, or say what to do |
| is there anything else | Delete it |

### Sentence shapes

Some tells are structures. Swapping a word doesn't fix them; the sentence has to be rebuilt.

**Em dashes**

> The tool is fast — really fast — and simple.

Use a comma, a full stop, or brackets. One or two in a long piece is ordinary; one per paragraph is a tic.

**“It's not X, it's Y”**

> It's not just a tool, it's a partner.

Say the second half on its own. If the contrast is real, name who believes the first half.

**The question that answers itself**

> The result? A team that ships faster.

Make it one plain sentence: “The team ships faster.”

**“No X. No Y. Just Z.”**

> No setup. No learning curve. Just results.

Say what the reader gets, once.

**“Not only X, but also Y”**

> It's not only faster but also cheaper.

Use “and”, or lead with the half that matters.

## Sources

Entries come from editing AI drafts and from research on which words language models overuse:

- Wikipedia, [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), the field guide kept by WikiProject AI Cleanup.
- Kobak et al., [Delving into LLM-assisted writing in biomedical publications through excess vocabulary](https://www.science.org/doi/10.1126/sciadv.adt3813), Science Advances, 2025.
- Juzek and Ward, [Why does ChatGPT "delve" so much?](https://aclanthology.org/2025.coling-main.426.pdf), COLING 2025.
- Reinhart et al., [Do LLMs write like humans?](https://pnas.org/doi/10.1073/pnas.2422455122), PNAS, 2025.

Which words give a model away changes as models change. "Delve" peaked in 2023 and has mostly faded; "highlight", "enhance" and "showcase" took over. The list will move with them.

## Contributing

Spotted a tell that belongs here? Open an issue or a pull request with the word, a plainer choice, and an example of it in the wild. Entries need to be things models overuse, not just words someone dislikes.

## Licence

The list (`ai-tells.json`, `ai-tells.csv` and the tables above) is [CC BY 4.0](LICENSE-DATA): use it anywhere, including commercially, with credit to [Prose](https://prose.is/learn/ai-words). The code is [MIT](LICENSE).

---

[Prose](https://prose.is) is a writing app for Mac that edits in your own voice. It gives its AI this list as writing rules, so edits come back without the stock phrases.
