# Continuity Log

Edition 2026-draft-1. Updated 2026-11-16. Generated from content/continuity-log.json; edit the JSON, not this document.

## Week 1

**Checklist:** Computation vs. Human Judgment: Accountability; Productive friction; Conflict vs. structure; Negative constraints

**Case domains used:** Sophocles, Antigone (philosophy seminar); Causes of the 1848 revolutions (historiography); Competing definitions of liberty in primary sources (political theory)

**Key terms:** cognitive engineering, passive reliance, intentional tool engineering, statistical token generation, algorithmic (cognitive) proportionality, interpretive narrowing, sycophancy, false coherence, negative constraints

**Closing bridge:** Why did the chatbot invent a causal link between crop failures and print culture that the student never asked for?

## Week 2

**Checklist:** Context Economy: Relevance over Volume; Position; The Probable vs. the Particular; Deliberation Matched to the Task

**Case domains used:** Factory-closure oral-history interviews; 1810s Quaker merchant letter (constructed); Hume, Enquiry, Section IV Part II

**Key terms:** token, the pull of the probable, attention, context window, position effects, context rot, training scale vs. answer-time reasoning, context budget

**Reconciles:** Week 1 Conflict vs. Structure refined: bounded in size and placement

**Closing bridge:** How could you design instructions that make a model show what it used before it answers?

## Week 3

**Checklist:** Harness Design: Separate rules from material; Examples illustrate, not define; Every schema needs an exit; Evidence before verdict

**Case domains used:** Peer essay feedback with a rubric (education, writing); Framing in legislative floor speeches on a farm bill (political science); Provenance of a 19th-century painting with a 1938-1946 gap (art history)

**Key terms:** system prompt (standing instructions), tagged sections, few-shot examples, structured output / schema, validation step, harness, schema exit value, consistent in shape vs. deterministic

**Reconciles:** Week 1 negative constraints become one component of a harness; Week 2 position effects become deliberate ordering and tagging; Corrects the syllabus phrase 'deterministic constraints'

**Closing bridge:** Where did the confidential letters go, and does a model have to run on someone else's computer?

## Week 4

**Checklist:** Deployment Fit: Data first; Host, not license; Capability where it matters; Inheritance

**Case domains used:** Code-switched community interview transcripts under a review-board protocol (anthropology); Town newspapers and donated family letters naming living descendants (local history, archives); Morphological tagging of medieval Latin charters (classics)

**Key terms:** weights, closed model, open-weights model, open weights vs. open source vs. open access, local inference, third-party hosting, quantization, distillation, gold-standard sample

**Reconciles:** Week 3 harness applies wherever the model runs; Week 2 training scale: smaller and distilled models trade breadth for fit

**Closing bridge:** What changes when a model no longer waits for a person to press enter?

## Week 5

**Checklist:** Delegation Boundaries: Read, write, send, spend; Voice; Totals, not just actions; Coverage

**Case domains used:** Campus literary magazine submissions (creative writing, editing); Thesis research trip to a state archive with grant budget (history); City council agenda monitoring for the campus newspaper (journalism, civic life)

**Key terms:** standing delegation, always-on agent, agent's own computer, connectors and plugins, memory, triggers, permission model, read / write / send / spend, mandatory approval, independent gate (Sentinel), principal and agent, apparent authority, prompt injection (named only)

**Reconciles:** Week 3 harness becomes standing instructions; Week 4 host-terms question applies to the agent's cloud computer; Distinguishes permission gates from Week 6 critics

**Closing bridge:** When should an agent fix its own work, and who checks the fix?

## Week 6

**Checklist:** Feedback Loop Design: External grounding; Proxy watch; Stop rules; Change log

**Case domains used:** Translating Montaigne's Essais (French literature, translation studies); Annotated bibliography on rural broadband and civic participation (sociology); 1880s wheat price tables from market reports (economic history)

**Key terms:** planning, tool call, execution environment, generator-critic-refiner loop, internal (intrinsic) feedback, external (grounded) feedback, compounding error, proxy optimization / Goodhart's law, reward hacking / specification gaming, circling, RLAIF, editing vs. revision

**Reconciles:** Week 3 examples-become-rubric reappears as critic-becomes-target; Week 4 inherited blind spots apply to self-critique; Week 5 gates vs. this week's critics

**Closing bridge:** Was the computation proportional to what it gained?

## Week 7

**Checklist:** Compute Proportionality: Smallest adequate tool; Count the multiplier; Trigger on change, not on the clock; Estimate and disclose

**Case domains used:** Index of 19th-century hymn titles (religious studies); Always-on monitoring of state water-policy news (political science); 1930s Soil Conservation Service field reports (environmental history)

**Key terms:** compute proportionality, Red AI / Green AI, energy per prompt, measurement boundary, reasoning multiplier, agent multiplier, Software Carbon Intensity (SCI), functional unit, embodied emissions, tiered pipeline, rebound (named only)

**Reconciles:** Week 1 cognitive proportionality extended to compute; Week 2 answer-time reasoning cost; Week 4 local-first tiering; Week 5 schedules and Week 6 loops as multipliers

**Closing bridge:** How would you show that a smaller model is good enough for your task?

## Week 8

**Checklist:** Model Selection Evaluation: Your task, your data; Leaderboards shortlist; they don't decide; Judge the judge; Decide on the whole table

**Case domains used:** Summaries of 1850s county court estate records (legal history); Summaries of suffrage pamphlets judged by a model (women's history); Classifying pottery descriptions from excavation notebooks (archaeology)

**Key terms:** task evaluation, test set, rubric, inter-rater agreement, validity, benchmark contamination, selective reporting, model-as-judge, position bias, verbosity bias, self-preference, decision table, model origin, data jurisdiction

**Reconciles:** Week 7 'smallest adequate tool' gets a method for 'adequate'; Week 4 deployment options and 'host, not license' become decision-table columns; Week 6 proxy problem applied to leaderboards; Week 3 harness keeps comparisons fair

**Closing bridge:** Each step passed its own evaluation. How do errors still travel between agents, and where should you look to find where one began?

## Week 9

**Checklist:** Trace Audit & Containment: Find the first divergence; Provenance travels with claims; Content is data, not instructions; Check across the whole run

**Case domains used:** Annual report of a community history nonprofit (public history); Disputed origin of a town's name from genealogy sources (local history); Metadata for 400 folk song recordings (ethnomusicology)

**Key terms:** execution trace, hallucination, drift, cascade, first divergence, MAST taxonomy, specification issues, inter-agent misalignment, task verification, prompt injection, provenance, containment, stratified sampling, textual criticism, circular reporting

**Reconciles:** Week 2 context explains drift; Week 5 permissions and Meta's prompt-injection acknowledgment; Week 6 compounding extended across agents

**Closing bridge:** Who is responsible when an agent acts in someone's name, and how would anyone know it was an agent?

## Week 10

**Checklist:** Agent Accountability: Identity is not permission; A human behind it is not a human deciding; Consent travels with data; Count total effects

**Case domains used:** Class trip tickets with proof-of-human limits (theater studies); Downloading a county historical society's newsletters for model training (digital humanities); AI drafting in a city housing office (sociology of work, public administration)

**Key terms:** agent identity, Web Bot Auth, proof of human, World ID / AgentKit, accountable delegation, authorization, liability positions, consent for a specific use, early-career employment effects, automation vs. augmentation, Jevons paradox, rebound effect, confound

**Reconciles:** Week 4 consent attaches to a specific use; Week 5 agency law and permissions; Week 7 energy rebound, named here as Jevons

**Closing bridge:** If you had to design the workflow, where would the human checkpoints go?

## Week 11

**Checklist:** Deliberate Workflow Rubric: Allocation with reasons; Boundaries; Evidence; Audit and disclosure

**Case domains used:** Reconstruction-era Ohio newspapers for a thesis (history); Handwritten letters from the 1918 influenza epidemic (public health history); Pennsylvania Dutch heritage-language documentation (linguistics)

**Key terms:** allocation map, workflow phase, audit rubric, over-delegation and under-delegation, learning goal, methods section as disclosure

**Reconciles:** Maps all ten prior checklists to workflow phases; Corrects 'writing is human-only' to human-led with bounded compute, per the course AI policy

**Closing bridge:** Why is your workflow proportional, and what would change your answer in five years?

## Week 12

**Checklist:** Cognitive Agency Commitments: Keep the framing; Engineer the middle; Audit what comes back; Revisit the allocation

**Case domains used:** Students' own capstone toolkits; METR time-horizon measurements; AI 2027 and AI as Normal Technology

**Key terms:** gallery defense, time horizon (50% task completion), task-suite saturation, scenario vs. forecast vs. essay, normal technology, strong AGI, cognitive agency

**Reconciles:** Returns to Week 1's oracle-or-partner question; Uses the Week 11 rubric for scoring; Final list synthesizes all checklists

**Closing bridge:** Twelve weeks ago we asked whether AI is an oracle or a partner. What is your answer now?

## Forward commitments

- Week 3: Open with the Week 2 bridge (Case 1: unseen evidence). Teach system instructions, examples, constraints and required output formats.
- Week 6: Single-agent generator-critic-refiner loops only; leave multi-agent trace auditing to Week 9.
- Week 7: Reconcile Week 1 cognitive proportionality and Week 2 answer-time reasoning cost with compute and energy proportionality.
- Week 8: Keep the geopolitics to about five minutes, framed as model origin, license and data jurisdiction as practical selection constraints, with sources from several vantage points and no editorializing.
