# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Static HTML, CSS and vanilla JS, no build step (recommended in session and not objected to). Its own repository, separate from the app, published as static files on Cloudflare (Pages or Workers static assets). The "Go to the app" button points to `/ai`, which `_redirects` sends to the app's subdomain (domain still to be provided).

## Users
- Students, secondary school and university, anywhere in the world, who use AI for assignments and want to understand what they hand in.
- Teachers and schools that want students to use AI without delegating the thinking. The teacher panel (spec 014) is a first-class audience, not an afterthought.
- Visitors arrive from any country: the page is written in English, Spanish and Portuguese, chosen automatically from the browser language (English when the browser asks for anything else). No language selector (user decision, 2026-11-26).

## Product Purpose
MIND FIRST is an AI agent that makes the student think an assignment through before solving it. It guides them through seven stages (Assignment, Plan, Plan review, Questions, Solution, Revision, Closing), reviews their plan against four elements (problem, goal, constraint, success criterion), asks questions, and only then builds a draft that literally quotes the student's own words, marking what is theirs and what the AI added. Success: the student authored the thinking, not the AI.

## Positioning
Other assistants optimise for less effort; MIND FIRST optimises for more and better thinking, and measures it. Mechanisms a neighbouring product cannot truthfully claim: the draft marks authorship (yours / added by the AI); the agent never solves before the Solution stage and never offers to close; progress is measured only against the student's own sessions; teachers see numbers, never the chat.

## Operating Context
- Student: writes the assignment, writes a plan, answers the agent's questions, reviews a draft, sees "My progress" (participation index, own ideas, learning curve).
- Teacher (school mode): classes created by the institution; publishes tasks with a fixed assignment and due date; tunes five bounded agent settings per class or task (own-idea answers 1–4, minimum questions 3–5, answer cap 6–12, attachments on/off, question guidance); follows each task in a table of numbers (status, stage, participation, own ideas, closing, last activity, attempts) with objective support alerts in alphabetical order; exports CSV. "The participation index is not a grade." No ranking, no comparison between students, no AI-use flags. Each look at a student's detail is audited.
- Student transparency: "What my teacher sees" lists exactly what is shared and what never is.
- Conversations are deleted after 10 days without use. Works in the browser and installs as an app (PWA). Attachments: photos, PDF, Word. The agent does not search the internet.

## Capabilities and Constraints
- The app UI exists in Spanish, English and Portuguese (spec 015, branch `dev`), language from the browser only.
- English app terminology to reuse: Assignment, Plan, Plan review, Questions, Solution, Revision, Closing; My progress; Participation index; Own ideas; What my teacher sees; Who might need support.
- Known app translation issues found while capturing screenshots (to report to the team): stage E3 shows "Review log" instead of "Plan review"; the teacher table column shows "Your own ideas" instead of "Own ideas"; the teacher setting shows "Answers with your own ideas" instead of "Answers with their own ideas".
- Price: not mentioned anywhere (user decision).
- Also never mentioned on the landing (user decision, 2026-11-26): that a published task's assignment can't be changed, and that conversations are deleted after 10 days without use.
- Open: production domain; contact e-mail for schools.

## Brand Commitments
- Name: MIND FIRST. Tagline: "Think first." / "Pensá primero." / "Pense primeiro."
- Company mention, exactly once and only as: "A product of SORS Intelligence" (ES "Un producto de SORS Intelligence", PT "Um produto da SORS Intelligence"). No company section.
- Logo files from the app (`logo_dark.png`, `logo_light.png`). App visual system "Estudio de noche": dark indigo ground, cornflower blue = what is yours, muted violet = what the AI added; Bricolage Grotesque + Inter.
- User preferences: muted blue/violet palette; rejected yellow, mint and bright cyan. Composition must be centred and conventional enough for a global audience; the previous off-axis editorial layout was rejected.
- Voice: clear, friendly, educational; demanding in substance, never hostile.
- Spanish on the landing is rioplatense Spanish with voseo (vos, tenés, escribí), like the app (user decision, 2026-11-29; replaces the earlier neutral-Spanish decision). Portuguese is Brazilian.

## Evidence on Hand
- Real product screenshots in English captured from the app with synthetic demo data (no real people): home, My progress, teacher task-progress table, "Who might need support", "What my teacher sees".
- No testimonials, customers, statistics or press. None may be invented.
