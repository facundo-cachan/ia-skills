---
Description: Standardized Team Development Workflow
---

# Development Cycle

This workflow defines the exact steps for developing a task, ensuring quality and consistency with team standards.

## Environment Preparation

**Clone repository** (if one doesn't already exist).

**Update database**:

- `git checkout develop`

- `git pull origin develop`

**Install dependencies**:

- `pnpm install`

**Initial verification build**:

- `pnpm build`

- 🔴 **IF IT FAILS**: Stop. It's a "broken merge". Notify the team immediately. DO NOT continue.

## Task Development

**Create working branch**:

- `git checkout -b feature/descriptive-task-name develop`

**Develop the task**:

- Write clean and well-documented code.

- Refer to `MEMORY[GEMINI]` for styles and patterns.

## Quality Assurance (Local QA)

**Verification Build**:

- `pnpm build` (Must pass without errors)

**Linting and Formatting**:

- `pnpm lint`

- `pnpm format` (Prettier)

**Documentation**:

- Verify JSDoc in new functions/components.

- Comment complex logic.

**Unit Tests**:

- Run tests with Jest. (Note: Configure the `test` script if missing).

**Final Verification**:

- Run `Build + Tests` again to ensure nothing broke.

## Delivery

**Push to repository**:

- `git push origin feature/descriptive-task-name`

**Create Merge Request (MR)**:

- Clear description of changes.

- Link related tickets.

**Update status**:

- Move task in Jira/Trello.

**Review**:

- Request review from the team.

**Feedback**:

- Apply requested fixes to the same branch.
