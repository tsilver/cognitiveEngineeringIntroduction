---
week: 2
compiled: 2026-11-16
purpose: Sources retrieved before drafting Week 2. Each claim used in the lesson traces to an entry here and in content/sources.json.
---

# Week 2 research notes

## Position effects in long contexts ("lost in the middle")

Liu, N. F., Lin, K., Hewitt, J., Paranjape, A., Bevilacqua, M., Petroni, F., and Liang, P. "Lost in the Middle: How Language Models Use Long Contexts." *Transactions of the Association for Computational Linguistics* 12 (2024): 157–173. arXiv:2307.03172.

- Tested multi-document question answering and key-value retrieval.
- Performance was often highest when the relevant information sat at the beginning or end of the input, and dropped when it sat in the middle, including for models built for long contexts.
- Performance also fell as the total context grew longer.
- Secondary write-ups note the parallel with the primacy and recency effects in human serial-recall research. Useful as an analogy in class, with the caveat that the mechanisms differ.

## Context rot

Hong, K., Troynikov, A., and Huber, J. "Context Rot: How Increasing Input Tokens Impacts LLM Performance." Chroma technical report, July 2025. https://research.trychroma.com/context-rot

- Evaluated 18 models, including GPT-4.1, Claude 4, Gemini 2.5 and Qwen3.
- Reliability declined non-uniformly as input length grew, even on simple tasks (needle-in-a-haystack variants, repeated-word copying, long conversation QA).
- Lower semantic similarity between the question and the answer-bearing passage, and the presence of distractors, made degradation worse.
- The report documents the pattern but does not settle the mechanism.

## Test-time compute and pretraining scale

Roberts, N., et al. "Test-Time Scaling Makes Overtraining Compute-Optimal." arXiv:2604.01411, April 2026; accepted to COLM 2026.

- Pretraining scaling laws (Kaplan et al. 2020; Hoffmann et al. 2022, "Chinchilla") say how to split a training budget between model size and data; test-time scaling work (Snell et al. 2024; Brown et al. 2025) says how to spend compute at answer time, for example by sampling several attempts.
- The paper argues the two are coupled: when inference cost is counted, the best choice shifts toward smaller models trained on far more data.
- For this course the point is conceptual: answer-time reasoning is a separate budget from what training put into the model, and the two trade off.

## Used only as instructor background (not stated as fact to students)

- Rule of thumb that one English token is roughly three-quarters of a word; rarer words, names, archaic spellings and many non-English scripts split into more tokens. Presented as approximate and tokenizer-dependent.
