"use client";

import { useId } from "react";

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "children"> & {
  label?: string;
};

export default function Input({
  label,
  className = "",
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="space-y-1">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-900 font-sans"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-dark transition-all w-full font-sans ${className}`}
        {...props}
      />
    </div>
  );
}
