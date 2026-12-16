import json
d = json.load(open('ai-tells.json'))
cap = lambda s: s[0].upper() + s[1:]
tables = []
for c in d['categories']:
    rows = '\n'.join(f"| {e['label']} | {cap(e['instead'])} |" for e in c['entries'])
    tables.append(f"### {c['name']}\n\n| Watch for | Try instead |\n|---|---|\n{rows}")
shapes = '\n\n'.join(
    f"**{p['name']}**\n\n> {p['example']}\n\n{p['instead']}" for p in d['patterns'])
n = sum(len(c['entries']) for c in d['categories'])

readme = f"""# AI tells

Words, phrases and sentence shapes that readers have learned to read as machine-written, with a plainer choice for each. {n} entries and {len(d['patterns'])} sentence patterns, as JSON and CSV, plus a tiny zero-dependency checker.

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
import {{ check }} from 'ai-tells';

check("Let's delve into how you can leverage your voice.");
// [
//   {{ start: 6, end: 11, match: 'delve', label: 'delve', category: 'words', instead: 'look at, dig into, examine' }},
//   {{ start: 29, end: 37, match: 'leverage', label: 'leverage', category: 'words', instead: 'use' }}
// ]
```

Where two tells overlap, the longer one wins: "in the realm of" is reported once, not again as "realm".

Or paste a draft into the [online checker](https://prose.is/tools/ai-tells). It runs in your browser and the text never leaves the page.

## How to use the list

Don't search and replace. A draft with every flagged word swapped for a synonym reads just as flat. Look at each one and ask what you meant. Often the fix is to name the specific thing, give the number, or cut the sentence.

Avoiding a list also won't give a draft a voice. That comes from the other direction: knowing how you write and holding edits to it. See the [tone of voice guide](https://prose.is/learn/tone-of-voice).

## The list

{chr(10).join(t + chr(10) for t in tables)}
### Sentence shapes

Some tells are structures. Swapping a word doesn't fix them; the sentence has to be rebuilt.

{shapes}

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
"""
open('README.md', 'w').write(readme)
