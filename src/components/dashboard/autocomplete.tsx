"use client";

import { cn } from "@/lib/utils";

type AutocompleteProps = {
  suggestions: string[];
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
        {suggestions.map((suggestion, index) => (
          <li
            key={index}
            className="cursor-pointer px-3 py-2 text-sm hover:bg-accent"
            onClick={() => onSelect(suggestion)}
            onMouseDown={(e) => e.preventDefault()} // Prevents input blur on click
          >
            {suggestion}
          </li>
        ))}
      </ul>
    </div>
  );
}
