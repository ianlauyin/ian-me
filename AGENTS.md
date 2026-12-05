# ian-me

Write all text in ASD-STE100 (Simplified Technical English).

## Spec

- When you change the code or the design, update `spec/` in the same change.
- A spec file holds only the key design decisions, the behaviour, and the requirements. Read the code for the implementation details.

## Debugging

When you fix a bug or find the cause of an error, give evidence for each claim.

## Coding style

- Performance, efficiency, and simplicity are more important than strict correctness and defensive design. Tell me when there is a trade-off.
- Write only the comments that are necessary. A comment gives the intent or a behaviour that is not obvious.
- Write simple code. Do not add encapsulation or abstraction that is not necessary.
- After a refactor, run `pnpm check`. Correct all the errors that it shows.
