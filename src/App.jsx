import { useState } from "react"
import PromptInput from "./components/core/PromptInput"
import DynamicCanvas from "./components/core/DynamicCanvas"
import EmptyState from "./components/core/EmptyState"

export default function App() {
  const [prompt, setPrompt] = useState("");

  return (
    <div className="app">
      <div className="app-title">
        <div className="app-name">IntentTrace</div>
        <div className="app-tagline">Intent-driven API debugging</div>
      </div>

      <PromptInput onSubmit={setPrompt} />

      {prompt ? (
        <DynamicCanvas prompt={prompt} />
      ) : (
        <EmptyState />
      )}
    </div>
  );
}

