---
title: "C2Rust"
summary: "Advancing automated C-to-Rust translation toward safer and semantically faithful software migration."
order: 2
publication_group: c2rust
---

Does translating a C program into Rust necessarily make it safer? And what does it mean for a translation to be correct?

With the growing interest in migrating legacy C codebases to memory-safe languages, automated C-to-Rust translation has received considerable attention from both academia and industry. However, successful compilation and passing existing test suites offer limited assurance about the safety and correctness of the resulting programs.

In this project, we aim to develop automated translation techniques that preserve the intended functionality of C programs while leveraging Rust's safety guarantees to eliminate existing defects and avoid introducing new ones.

As a first step, we are systematically investigating the limitations of existing translation techniques, examining how defects and program behavior evolve during translation. The insights gained from this investigation will inform the design of new translation and validation techniques.

Our research explores several fundamental questions:

- What aspects of a C program's behavior should be preserved during translation, particularly in the presence of defects and undefined behavior?
- How can we identify and eliminate existing defects as part of the translation process?
- How can we leverage Rust's safety guarantees without compromising the intended semantics of the original program?
- How can we systematically establish confidence in the safety and correctness of translated programs?

If you are interested in this research, have any questions, or would like to explore potential collaborations, please feel free to contact Dr. Ali Shokri.