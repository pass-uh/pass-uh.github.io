---
title: "Type Recovery"
summary: "Recovering lost type information from low-level program representations through program analysis and large language models."
order: 5
publication_group: type-recovery
---

Can we reconstruct the original types of a program when much of its type information is no longer available?

During compilation, valuable information about a program's original structure and types is often lost. Recovering this information is essential for a wide range of applications, including reverse engineering, binary analysis, vulnerability detection, and automated program translation.

In this project, we investigate how large language models (LLMs), combined with program analysis and verification techniques, can recover missing type information from low-level program representations. Our current focus is on recovering explicit pointer types from LLVM intermediate representation (IR) containing opaque pointers, including IR lifted from stripped binaries.

Our research explores several fundamental questions:

- How accurately can LLMs infer missing type information from the way data is accessed and manipulated?
- How can we recover complex and nested data structures from low-level program representations?
- How can we leverage program analysis and verification to guide and validate type recovery?
- To what extent can we establish that the recovered types are consistent with the original program's semantics?

This project is being conducted with undergraduate researchers in the PaSS Lab.

If you are interested in this research, have any questions, or would like to explore potential collaborations, please feel free to contact Dr. Ali Shokri.