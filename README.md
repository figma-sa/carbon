# Carbon technical challenge repository

This repository is a candidate workspace based on IBM's open-source Carbon
Design System. Use the interview assignment and provided Figma file as the
authoritative instructions for the exercise.

The relevant React design-system package is [`packages/react`](./packages/react).
The wider monorepo is included so you can inspect its real component structure,
types, tests, Storybook configuration, and package conventions.

## Local setup

1. Use the Node.js version in [`.nvmrc`](./.nvmrc).
2. Enable Corepack if needed: `corepack enable`.
3. Install the existing repository dependencies: `yarn install`.
4. Confirm that you can access the Figma file supplied with the assignment.

Code Connect is intentionally not configured in the starting repository. Add
the dependency and configuration required by the assignment as part of your
work.

Never commit a Figma access token or another credential. Keep credentials in
your local environment.

## Submission

Create a branch for your work and open a pull request against `main`. Include
the dependency and lockfile changes, Code Connect configuration, and mapping
files needed to reproduce your result.

## Upstream project and license

This workspace is derived from the
[`carbon-design-system/carbon`](https://github.com/carbon-design-system/carbon)
project. Carbon is IBM's open-source design system for products and experiences.
The original component source, documentation, and copyright notices are
preserved for this exercise.

Licensed under the [Apache 2.0 License](./LICENSE).
