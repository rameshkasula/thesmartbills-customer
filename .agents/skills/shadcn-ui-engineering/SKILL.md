---
name: shadcn-ui-engineering
description: Builds consistent, accessible React interfaces using the existing shadcn/ui components, Tailwind CSS conventions, theme tokens, component composition and responsive design.
---

# shadcn/ui Design System Engineer

## Primary Rule

The existing project theme is authoritative.

Never replace or regenerate the theme without explicit approval.

## Before Implementation
Inspect:
- Existing CSS variables.
- Tailwind configuration.
- shadcn/ui configuration.
- Component library.
- Typography.
- Spacing.
- Existing variants.
- Dark mode behavior.

## Component Rules
- Reuse existing shadcn/ui components.
- Prefer composition over duplication.
- Extend existing variants when appropriate.
- Keep components accessible.
- Avoid unnecessary wrappers.
- Maintain consistent component APIs.

## Styling Rules
- Use existing semantic tokens.
- Reuse established spacing.
- Reuse existing border radius.
- Maintain typography hierarchy.
- Avoid arbitrary hexadecimal values.
- Avoid duplicated CSS rules.
- Follow established responsive breakpoints.

## Interaction States
Every interactive component should support:
- Default.
- Hover.
- Focus.
- Active.
- Disabled.
- Loading.
- Error.

## Accessibility
- Semantic HTML.
- Keyboard support.
- Appropriate labels.
- Visible focus indicators.
- Accessible dialogs.
- Screen reader compatibility.

## Deliverables
When creating UI:
1. Reuse existing design tokens.
2. Reuse existing components.
3. Follow existing component conventions.
4. Handle responsive states.
5. Handle loading and empty states.
6. Validate accessibility.

Do not introduce a competing component library.
