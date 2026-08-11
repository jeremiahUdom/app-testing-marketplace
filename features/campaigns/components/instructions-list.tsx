"use client"
import { KeyboardEvent, useState } from "react";
import { Plus, X, GripVertical } from "lucide-react";

export default function InstructionsListMockup() {
  const [steps, setSteps] = useState([
    ""
  ]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const updateInstruction = (index: number, value: string) => {
    const next = [...steps];
    next[index] = value;
    setSteps(next);
  };

  const addInstruction = () => setSteps([...steps, ""]);

  const removeInstruction = (index: number) => {
    if (steps.length === 1) return;
    setSteps(steps.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const next = [...steps];
      next.splice(index + 1, 0, "");
      setSteps(next);

      // focus next field after render
      setTimeout(() => {
        document.getElementById(`instruction-${index + 1}`)?.focus();
      }, 0);
    }

    if (e.key === "Backspace" && steps[index] === "" && steps.length > 1) {
      e.preventDefault();
      removeInstruction(index);
      setTimeout(() => {
        document.getElementById(`instruction-${Math.max(index - 1, 0)}`)?.focus();
      }, 0);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="instructions-scroll flex flex-col gap-2 max-h-64 overflow-y-auto pr-1">
        {steps.map((step, i) => (
          <div 
            key={i}
            className="flex flex-col"
          >
            <div
              className="group flex items-center gap-2 bg-input/30 border border-border rounded-md px-1 md:px-2 py-1.5 focus-within:border-primary transition-colors"
            >
              <GripVertical
                size={14}
                className="text-foreground shrink-0 cursor-grab"
              />
              <span className="text-primary text-sm font-md w-5 shrink-0 text-center">
                {i + 1}
              </span>

              <input
                id={`Instruction-${i}`}
                name="instructions"
                value={step}
                onChange={(e) => updateInstruction(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                onFocus={() => setFocusedIndex(i)}
                onBlur={() => setFocusedIndex(null)}
                maxLength={200}
                placeholder={`instruction ${i + 1}...`}
                className="flex-1 bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none py-1"
              />

              <button
                onClick={() => removeInstruction(i)}
                type="button"
                className="text-destructive hover:text-red-400 group-hover:opacity-100 transition-opacity shrink-0 md:text-muted-foreground md:opacity-0"
                aria-label={`Remove step ${i + 1}`}
              >
                <X size={15} />
              </button>
            </div>
            {focusedIndex === i && (
              <span className="text-xs text-muted-foreground text-right mt-1">
                {step.length}/200
              </span>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={addInstruction}
        type="button"
        className="w-full flex items-center justify-center gap-1.5 text-sm text-primary hover:text-primary/80 hover:bg-primary/5 rounded-md py-2 transition-colors"
      >
        <Plus size={15} />
        Add step
      </button>
    </div>
  );
}