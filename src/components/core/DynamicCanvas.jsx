import { useTambo } from "@tambo-ai/react";
import { useEffect, useRef } from "react";

export default function DynamicCanvas({ prompt }) {
  const { sendThreadMessage, thread } = useTambo();
  const hasSentRef = useRef(false);
  const currentPromptRef = useRef(prompt);

  useEffect(() => {
    // Only send if the prompt has changed
    if (prompt && prompt !== currentPromptRef.current) {
      hasSentRef.current = false;
      currentPromptRef.current = prompt;
    }

    if (prompt && !hasSentRef.current) {
      hasSentRef.current = true;
      sendThreadMessage(prompt);
    }
  }, [prompt, sendThreadMessage]);

  const assistantMessages =
    thread?.messages?.filter((m) => m.role === "assistant") || [];
  const latestAssistantMessage =
    assistantMessages[assistantMessages.length - 1];

  return (
    <div className="canvas">
      {console.log("DynamicCanvas render:", {
        thread,
        assistantMessages,
        latestAssistantMessage,
        renderedComponent: latestAssistantMessage?.renderedComponent,
      })}
      {latestAssistantMessage?.renderedComponent || (
        <div className="loading">
          Generating UI...
          {latestAssistantMessage?.content && (
            <div style={{ fontSize: "0.8em", marginTop: "10px", opacity: 0.7 }}>
              Raw response received: {latestAssistantMessage.content.substring(0, 50)}...
            </div>
          )}
        </div>
      )}
    </div>
  );
}
