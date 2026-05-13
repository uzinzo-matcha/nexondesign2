---
name: mcp-availability
description: Figma MCP tools availability for figma-implementer subagent in nexondesign2 project
metadata:
  type: project
---

Figma MCP tools (`get_design_context`, `get_screenshot`, `get_metadata`) are NOT exposed to the figma-implementer subagent in this project — only Read/Write/Edit/Bash are available.

**Why:** The orchestrator pattern delegates Figma URL handoff to the subagent, but the MCP server is wired at the parent agent level, not propagated down.

**How to apply:** When invoked with a Figma URL + fileKey + nodeId, the figma-implementer cannot fetch the design directly. It must:

1. Surface this limitation in the plan-report step
2. Ask the parent orchestrator to either: (a) provide `get_design_context` output as text, (b) provide a screenshot path the subagent can Read, or (c) escalate the MCP call to the parent.
3. Proceed with planning based on existing project conventions (tokens, similar components, naming) and the session context clues (e.g., session name "gnb2" → likely GNB).
