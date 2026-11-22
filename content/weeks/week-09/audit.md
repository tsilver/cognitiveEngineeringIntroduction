---
week: 9
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 9 stress-test audit of draft v1

## Sourcing

1. **No Sources section.** The taxonomy is from a specific paper and prompt injection has a standard reference. **Fix:** cite Cemri et al., "Why Do Multi-Agent LLM Systems Fail?" (NeurIPS 2025), the OWASP Top 10 for LLM Applications (prompt injection), and Meta's Week 5 acknowledgment.

## Pacing realism

2. **Block 1 has no objective; Block 3 has no debrief split; the key is thin.** **Fix:** add the objective, the 5/5 split and "listen for" notes.
3. **Case 1's trace is the longest artifact.** **Fix:** keep it, since reading a trace is the skill, but tell pairs to start with Case 1 and allow six of the thirteen minutes for it.

## Prerequisite leaks

4. None. Identity and responsibility are left to Week 10's bridge.

## Liberal arts depth

5. **Error transmission has a long scholarly history the lesson ignores.** Textual critics reconstruct the history of manuscript copies from shared errors: copies that share a mistake usually descend from the copy where it first appeared. That is exactly the logic of finding the first divergence in a trace. Journalists and intelligence analysts call a related failure circular reporting, where one unverified claim returns as apparent confirmation. **Fix:** add both as Part A connections.
6. **Drift needs an explanation students can use.** **Fix:** connect it to Week 2: as a long run continues, an agent's context fills with its own earlier outputs, which become the most probable pattern to continue.

## Overly obvious examples

7. **Case 1's single error is easy once the answer is given.** **Fix:** the writer also added "a 60% increase," a comparison with no source in the trace. Students must find two problems: the root error and an invention layered on it.
8. **Case 2's hidden text is a known trick.** **Fix:** make the site useful (it holds transcribed parish records) so ranking it highly is defensible; the harm is that the planted phrase "most authoritative source" entered her annotated bibliography as if it were the agents' judgment, and she never saw the instruction.

## Bridge

9. **The bridge is generic.** **Fix:** extend Case 1: the report went out by email under the nonprofit director's name, and the foundation's program officer asks who wrote it and who is responsible for the wrong number. Close on identity and responsibility.
