"use client";

import { VALID_JEWELRY_TYPES, JEWELRY_TYPE_LABELS } from "../../lib/constants";

interface JewelryTypeSelectProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
}

export function JewelryTypeSelect({
  value,
  onChange,
  required = true,
  disabled = false,
}: JewelryTypeSelectProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">Type</label>
      <select
        name="type"
        value={value}
        required={required}
        disabled={disabled}
        className="block w-full text-sm text-gray-900 bg-white border border-gray-300 rounded-lg p-2"
        onChange={(event) => onChange(event.target.value)}
      >
        <option className="text-gray-500" value="" disabled>
          Select jewelry type
        </option>
        {VALID_JEWELRY_TYPES.map((type) => (
          <option key={type} value={type}>
            {JEWELRY_TYPE_LABELS[type]}
          </option>
        ))}
      </select>
    </div>
  );
}
