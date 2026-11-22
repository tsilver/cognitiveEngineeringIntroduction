---
week: 5
turn: 2
prompt: prompts/02-audit-prompt.md
reviewed: versions/v1-draft.md
produced: lesson.md (v2)
date: 2026-11-16
---

# Week 5 stress-test audit of draft v1

## Sourcing and accuracy

1. **No Sources section.** Every product claim in Part B needs a dated source. **Fix:** add sources, preferring the companies' own announcements (Meta newsroom, openai.com, x.ai), with press coverage only where the primary page does not cover a claim.
2. **The Grok Bot row omits the syllabus's "learns by watching" claim and does not mark which claims are secondhand.** That feature is described in third-party explainers, not in the xAI announcement pages retrieved. **Fix:** include it, attributed as reported, and flag it for re-checking.
3. **Muse's eligibility and Dots' defaults are missing.** Muse launched in the US for adults; Dots use read-only tools for background research and keep some actions (such as changing a password) with the user. These details are the permission story. **Fix:** add them.

## Prerequisite leaks

4. **Prompt injection is introduced and dropped.** It is a failure mode the course treats in Week 9. **Fix:** mention it only as Meta's own acknowledgment, and say Week 9 returns to it.
5. **"Independent review by a separate system" could be confused with Week 6's critic loops.** **Fix:** state the distinction: Sentinel is a permission gate that approves or blocks actions; Week 6's critics revise the work itself.

## Pacing realism

6. **Part B's table has five rows and four columns to absorb in six minutes.** **Fix:** move launch dates into a caption line, and tell the instructor to walk the "Permission model" row aloud and let students read the rest.
7. **Block 1 does not connect to Weeks 3 and 4.** **Fix:** add one line: a harness becomes the agent's standing instructions, and Week 4's question (whose computer, whose terms) applies to the agent's own cloud computer.

## Liberal arts depth

8. **The law and philosophy of agency are absent.** The word "agent" has a long history in law: an agent acts with authority granted by a principal, and third parties may reasonably rely on an agent's "apparent authority." Case 1 is an apparent-authority problem. **Fix:** add this framing to Part C and the key.
9. **Case 3's journalism ethics are implicit.** **Fix:** note in the key that the "no contact with officials" rule protects sourcing and verification norms, not only privacy.

## Overly obvious examples

10. Cases 1 and 2 are subtle: each agent followed its rule. Case 3 already has a gap. No change.

## Bridge

11. **The bridge is a single line.** **Fix:** develop Case 2's second order into the closing question: the agent noticed its own mistake and corrected it, and the correction compounded the cost. When should an agent fix its own work, and who checks the fix?
