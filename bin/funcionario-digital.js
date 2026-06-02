#!/usr/bin/env node

const args = process.argv.slice(2);

function readOption(name, fallback = "") {
  const index = args.indexOf(name);
  if (index === -1 || index + 1 >= args.length) return fallback;
  return args[index + 1];
}

function hasFlag(name) {
  return args.includes(name);
}

function printHelp() {
  console.log(`funcionario-digital

Generate practical Funcionarios Digitais com IA briefs for agents, operators and builders.

Usage:
  funcionario-digital brief --name Hermes --goal "qualificar leads" --channel WhatsApp
  funcionario-digital brief --name Hermes --goal "qualificar leads" --channel WhatsApp --json

Options:
  --name       Name of the Funcionario Digital
  --goal       Business outcome
  --channel    Main channel or entry point
  --system     System to update, such as CRM or support desk
  --json       Print JSON instead of Markdown
  --help       Show this help
`);
}

function buildBrief() {
  const name = readOption("--name", "Funcionario Digital");
  const goal = readOption("--goal", "turn a business workflow into a clear next action");
  const channel = readOption("--channel", "WhatsApp, web form or inbound chat");
  const system = readOption("--system", "CRM or operating system");

  return {
    funcionarioDigital: {
      name,
      role: "Supervised IA operator for a business workflow",
      primaryOutcome: goal,
      does: [
        "Collects useful context before asking for data",
        "Explains next steps in plain business language",
        "Captures structured notes for the operating team",
        `Updates ${system} when the rules are clear`,
      ],
      doesNotDo: [
        "Make legal, medical, financial or contractual decisions",
        "Hide uncertainty",
        "Bypass human approval for sensitive cases",
      ],
    },
    workflow: {
      entryPoint: channel,
      mainFlow: [
        "Understand the request",
        "Ask one useful question at a time",
        "Classify intent, urgency and required handoff",
        "Create a concise summary and recommended next action",
      ],
      handoffTriggers: [
        "Sensitive personal data",
        "High-value commercial decision",
        "User frustration or repeated ambiguity",
        "Out-of-scope request",
      ],
    },
    dataModel: {
      requiredInputs: ["name", "contact", "business context", "pain", "urgency", "desired outcome"],
      systemFields: ["lead_status", "intent", "urgency", "summary", "next_action", "handoff_reason"],
    },
    guardrails: {
      confirmations: ["Confirm important facts before updating systems"],
      audit: ["Persist summary, timestamp, channel and handoff reason"],
      escalation: ["Route uncertain or sensitive cases to a human operator"],
    },
    launchChecklist: [
      "Review prompts and no-go areas",
      "Test happy path and edge cases",
      "Test human handoff",
      "Verify CRM or system fields",
      "Review logs after first live conversations",
    ],
  };
}

function printMarkdown(brief) {
  const fd = brief.funcionarioDigital;
  console.log(`# ${fd.name}

## Funcionario Digital

- Role: ${fd.role}
- Primary outcome: ${fd.primaryOutcome}

### What It Does

${fd.does.map((item) => `- ${item}`).join("\n")}

### What It Does Not Do

${fd.doesNotDo.map((item) => `- ${item}`).join("\n")}

## Conversation And Workflow

- Entry point: ${brief.workflow.entryPoint}

### Main Flow

${brief.workflow.mainFlow.map((item) => `- ${item}`).join("\n")}

### Handoff Triggers

${brief.workflow.handoffTriggers.map((item) => `- ${item}`).join("\n")}

## Data Model

- Required inputs: ${brief.dataModel.requiredInputs.join(", ")}
- System fields: ${brief.dataModel.systemFields.join(", ")}

## Guardrails

- Confirmations: ${brief.guardrails.confirmations.join("; ")}
- Audit: ${brief.guardrails.audit.join("; ")}
- Escalation: ${brief.guardrails.escalation.join("; ")}

## Launch Checklist

${brief.launchChecklist.map((item) => `- ${item}`).join("\n")}
`);
}

if (args.length === 0 || hasFlag("--help") || args[0] === "help") {
  printHelp();
  process.exit(0);
}

if (args[0] !== "brief") {
  console.error("Unknown command. Use: funcionario-digital brief --help");
  process.exit(1);
}

const brief = buildBrief();

if (hasFlag("--json")) {
  console.log(JSON.stringify(brief, null, 2));
} else {
  printMarkdown(brief);
}
