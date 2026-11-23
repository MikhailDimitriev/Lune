"use client";

interface JewelryTypeSelectProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
}

export function JewelryTypeSelect({
  options,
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
        onChange={(event) => onChange(event.target.value)}
        required={required}
        disabled={disabled}
        className="block w-full text-sm text-gray-900 bg-white border border-gray-300 rounded-lg p-2"
      >
        <option className="text-gray-500" value="" disabled>
          Select jewelry type
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
