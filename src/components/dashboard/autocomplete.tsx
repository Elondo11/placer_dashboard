"use client";

import { cn } from "@/lib/utils";
import type { AutocompleteSuggestion } from "@/ai/flows/autocomplete";

type AutocompleteProps = {
  suggestions: AutocompleteSuggestion[];
  onSelect: (suggestion: string) => void;
  isOpen: boolean;
};

export function Autocomplete({ suggestions, onSelect, isOpen }: AutocompleteProps) {
  if (!isOpen || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="absolute top-full mt-1 w-full rounded-md border bg-card shadow-lg z-10">
      <ul className="py-1">
        {suggestions.map((item, index) => (
          <li
            key={index}
            className="cursor-pointer px-3 py-2 text-sm hover:bg-accent flex justify-between items-center"
            onClick={() => onSelect(item.suggestion)}
            onMouseDown={(e) => e.preventDefault()} // Prevents input blur on click
          >
            <span>{item.suggestion}</span>
            <span className="text-xs text-muted-foreground">{item.category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
