# Shadcn Component Governance Policy

Whenever adding or modifying UI components in `web/src/components/ui/` or `mobile/components/ui/`:

1. **Mandatory Runbook Reference**:
   Follow [`.agents/skills/shadcn-destyle-and-restyle/SKILL.md`](../skills/shadcn-destyle-and-restyle/SKILL.md).

2. **Core Policy**:
   - Never commit raw, default-styled Shadcn components.
   - Always strip generic neutral zincs and template styles down to functional behavior.
   - Restyle exclusively using Cake Planet tokens (`primary`, `surface`, `secondary`, `tertiary`, `outline-variant`).
   - Use `rounded-full` for interactive triggers/chips and `rounded-2xl`/`rounded-3xl` for cards/dialogs.
