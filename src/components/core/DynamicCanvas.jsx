import { useTambo } from "@tambo-ai/react";
import { useEffect, useRef } from "react";

export default function DynamicCanvas({ prompt }) {
  const { sendThreadMessage, thread } = useTambo();
  const hasSentRef = useRef(false);
  const currentPromptRef = useRef(prompt);

  useEffect(() => {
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


  const renderedComponents = assistantMessages
    .map((m) => m.renderedComponent)
    .filter(Boolean);

  return (
    <div className="canvas">
      {renderedComponents.length > 0 ? (
        renderedComponents.map((Component, index) => (
          <div key={index}>{Component}</div>
        ))
      ) : (
        <div className="loading">
          Generating relevant debugging tools…
        </div>
      )}
    </div>
  );
}
