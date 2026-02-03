import { useState } from "react";

export default function PromptInput({ onSubmit }) {
    const [value, setValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!value.trim()) return;
        onSubmit(value);
    };

    return (
        <form className="prompt-input" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Describe your API issue…"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <div className="input-hint">Press Enter to analyze</div>
        </form>
    );
}
