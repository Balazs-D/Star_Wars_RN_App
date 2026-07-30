# Semantic Commit Standards

Use the Conventional Commits format for every commit:

`<type>(<scope>): <subject>`

## Rules

- `type` is required.
- `scope` is optional but recommended (for example: `app`, `ui`, `router`, `docs`, `deps`).
- `subject` must be short, imperative, and lowercase (no trailing period).
- Keep the subject under 72 characters.
- Add a body when context is needed (what changed and why).
- Reference issues in the footer (for example: `Refs #123`).

## Allowed types

- `feat`: a new feature
- `fix`: a bug fix
- `docs`: documentation only changes
- `style`: formatting only (no logic change)
- `refactor`: code change that is not a fix or feature
- `perf`: performance improvement
- `test`: add or update tests
- `build`: build system or dependency changes
- `ci`: CI/CD pipeline changes
- `chore`: maintenance tasks
- `revert`: reverts a previous commit

## Breaking changes

Mark breaking changes in one of these ways:

- Add `!` after type or scope: `feat(api)!: remove legacy endpoint`
- Add a footer line: `BREAKING CHANGE: removed legacy endpoint`

## Examples

Good:

- `feat(home): add character search bar`
- `fix(router): handle unknown tab route`
- `docs(readme): add local setup notes`
- `refactor(ui): extract themed button component`
- `chore(deps): bump expo sdk to 57`

Bad:

- `update stuff`
- `Fixed bug`
- `feat: Added New Feature.`

