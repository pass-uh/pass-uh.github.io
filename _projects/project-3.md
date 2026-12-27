---
title: "Specification Mining"
summary: "Leveraging large language models to extract accurate, complete, and implementation-independent specifications from source code."
order: 3
publication_group: specification-mining
---

Can a large language model recover the specification of an algorithm from its implementation? Would it extract the same specification if the algorithm were implemented differently or in another programming language?

Software specifications play a fundamental role in program comprehension, testing, verification, and maintenance. Yet, in practice, they are often incomplete, outdated, or entirely missing. Recent advances in large language models (LLMs) present new opportunities for automatically recovering specifications from existing software.

In this project, we investigate the capabilities and limitations of LLMs in extracting higher-level specifications from source code. Our goal is to develop techniques that enable these models to capture the essential behavior, assumptions, and constraints of a program while abstracting away implementation-specific details.

Our research explores several fundamental questions:

- How accurate and complete are the specifications extracted by existing LLMs?
- How sensitive are these specifications to changes in implementation that preserve program behavior?
- Can we leverage multiple implementations of the same algorithm to improve specification extraction?
- How can we automatically validate extracted specifications and assess their ability to distinguish correct implementations from faulty ones?

If you are interested in this research, have any questions, or would like to explore potential collaborations, please feel free to contact Dr. Ali Shokri.