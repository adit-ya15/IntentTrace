import { useState } from "react"
import PromptInput from "./components/core/PromptInput"
import DynamicCanvas from "./components/core/DynamicCanvas"
import EmptyState from "./components/core/EmptyState"

function App() {
  const [prompt, setPrompt] = useState("");

  return (
    <>
      <div className="app">
        <PromptInput onSubmit={setPrompt} />

        {prompt ? (
          <DynamicCanvas prompt={prompt} />
        ) : (
          <EmptyState />
        )}
      </div>
    </>
  )
}

export default App
