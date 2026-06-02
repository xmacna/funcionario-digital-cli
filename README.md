# Funcionario Digital CLI

CLI for generating practical Funcionarios Digitais com IA briefs in Markdown or JSON.

This is a small public utility from XMACNA for agents, operators and builders who need a structured starting point for designing supervised IA workflows.

## Install

Run directly from GitHub:

```bash
npx github:xmacna/funcionario-digital-cli brief --name Hermes --goal "qualificar leads" --channel WhatsApp
```

JSON output for agents:

```bash
npx github:xmacna/funcionario-digital-cli brief --name Hermes --goal "qualificar leads" --channel WhatsApp --json
```

## What It Generates

- Funcionario Digital role and scope.
- Main workflow.
- Handoff triggers.
- CRM or system fields.
- Guardrails.
- Launch checklist.

## Why It Exists

Funcionarios Digitais com IA should be designed as supervised business operators, not generic chatbot prompts. This CLI helps create a concise brief that can be reviewed by a business owner, operator or implementation team.

## Links

- XMACNA: https://xmacna.ai
- Funcionarios Digitais: https://xmacna.ai/funcionarios-digitais
- SDR com IA: https://xmacna.ai/sdr-com-ia
- Automacao com IA: https://xmacna.ai/automacao-de-processos

## License

MIT
