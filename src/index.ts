/**
 * Pi Notifications Extension
 *
 * Sends desktop notifications via iTerm2 OSC escape sequences when pi
 * completes a response and is waiting for input.
 *
 * Uses OSC 9 (iTerm2's proprietary notification escape code):
 *   ESC ] 9 ; [message] BEL
 *
 * See: https://iterm2.com/documentation-escape-codes.html
 */

import type { AgentEndEvent, ExtensionAPI } from "@mariozechner/pi-coding-agent";
import type { AgentMessage } from "@mariozechner/pi-agent-core";
import type { AssistantMessage, TextContent } from "@mariozechner/pi-ai";

const ESC = "\x1b";
const BEL = "\x07";

/**
 * Post a notification using iTerm2's OSC 9 escape sequence.
 * This triggers a native macOS notification from iTerm2.
 */
function postNotification(message: string): void {
  process.stdout.write(`${ESC}]9;${message}${BEL}`);
}

const MAX_PREVIEW_LENGTH = 80;

function isAssistantMessage(msg: AgentMessage): msg is AssistantMessage {
  return msg.role === "assistant";
}

function isTextContent(part: AssistantMessage["content"][number]): part is TextContent {
  return part.type === "text";
}

/**
 * Extract a brief text preview from the last assistant message in the agent's
 * response. Returns undefined if no text content is found.
 */
function extractResponsePreview(messages: AgentMessage[]): string | undefined {
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (!isAssistantMessage(msg)) continue;

    for (const part of msg.content) {
      if (!isTextContent(part)) continue;

      const text = part.text.trim().replace(/\s+/g, " ");
      if (text.length === 0) continue;
      if (text.length <= MAX_PREVIEW_LENGTH) return text;
      return text.slice(0, MAX_PREVIEW_LENGTH) + "…";
    }
  }
  return undefined;
}

export default function (pi: ExtensionAPI) {
  pi.on("agent_end", async (event: AgentEndEvent) => {
    const preview = extractResponsePreview(event.messages);
    postNotification(preview ?? "Ready for input");
  });
}
