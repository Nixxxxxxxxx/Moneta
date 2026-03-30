# Project Rules

## 1. Goal

We are building a fast black-and-white prototype of a website.
This is a structural prototype, not a final visual design.

The prototype must:

- look clean and intentional;
- have strong, production-quality layout;
- help validate content structure quickly;
- be ready for instant deployment on Vercel.

## 2. Core Product Principle

The prototype solves two tasks at once:

1. show a believable website structure fast;
2. improve how content is portioned and consumed.

If a block looks "empty", we do not decorate it with visuals.
We improve the content architecture first.

## 3. Visual Direction

- monochrome only: black, white, grays;
- no illustrative visuals unless they communicate structure;
- no decorative gradients, fake 3D, or marketing fluff;
- typography, spacing, rhythm, borders, and contrast do the work;
- every section should feel intentional even without imagery.

## 4. Content Structuring Rules

Content must be split into digestible portions.
Each section should answer one clear user question.

Preferred section logic:

- Hero: what this is, who it is for, what action to take.
- Trust/Proof: why this deserves attention.
- Problem: what pain or context exists.
- Solution: what is offered and how it helps.
- Benefits: why it is better or clearer.
- Process: how it works step by step.
- Cases/Examples: what this looks like in practice.
- FAQ/Objections: what usually blocks a decision.
- CTA: what to do next.

Rules for chunking:

- one section = one message;
- avoid giant text walls;
- long text is split into cards, steps, quotes, lists, or short paragraphs;
- each screen should have a visible focal point;
- CTA blocks should repeat naturally, not aggressively.

## 5. Layout Rules

- responsive first: desktop and mobile are both required;
- generous whitespace is part of the structure;
- strong grid and consistent spacing are mandatory;
- max content width should remain readable;
- hierarchy must be obvious from heading, spacing, and grouping alone.

Default spacing rhythm:

- 8 / 16 / 24 / 32 / 48 / 64 / 96

Default structural preferences:

- sections with clear top and bottom spacing;
- reusable container;
- reusable heading pattern;
- reusable card/list/timeline blocks;
- CTA sections that can scale without redesign.

## 6. Frontend Rules

Recommended stack:

- Next.js
- TypeScript
- Tailwind CSS

Implementation rules:

- semantic HTML first;
- minimal dependencies;
- components should be reusable and boring to maintain;
- content must be easy to swap without rewriting layout;
- no overengineering for the first prototype;
- code should be clean enough to evolve into a real landing page.

## 7. Vercel Rules

- the app should run with zero custom server setup;
- deploy target is Vercel from the first commit;
- project structure must work with default Vercel settings;
- environment variables should be avoided unless truly needed;
- build and preview flow should stay simple.

## 8. What We Improve By Default

Even if the source content is raw, we improve it by:

- breaking dense copy into smaller narrative blocks;
- surfacing key claims earlier;
- turning abstract text into structured modules;
- reducing repeated ideas;
- creating a clean reading sequence;
- making the page scannable in under 20 seconds.

## 9. Definition Of Done For Each Prototype

The prototype is considered ready when:

- it is responsive;
- the layout feels deliberate in black and white;
- the content is easy to scan;
- the hierarchy is clear without extra visuals;
- main sections are reusable;
- the project can be deployed to Vercel immediately.

## 10. What The User Needs To Provide

To start fast, the user should provide:

- project or brand name;
- what the site is about in 2-5 sentences;
- target audience;
- desired action on the site;
- raw content, notes, or even messy bullet points;
- references to 2-3 websites if there is a preferred tone;
- logo/text mark if it already exists;
- GitHub repository link when created.

## 11. Collaboration Rule

If source materials are incomplete, we do not stop.
We assemble the first strong prototype from the available inputs,
mark assumptions clearly, and keep moving.
