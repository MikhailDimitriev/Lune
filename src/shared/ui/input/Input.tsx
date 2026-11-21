"use client";

import React, { useId, useState } from "react";
import { Eye, EyeClosed } from "lucide-react";

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "children"> & {
  label?: string;
  enablePasswordToggle?: boolean;
};

export default function Input({
  label,
  className = "",
  id,
  enablePasswordToggle = false,
  type,
  disabled,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const hasPasswordToggle = enablePasswordToggle && type === "password";
  const inputType = hasPasswordToggle && isPasswordVisible ? "text" : type;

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
      <div className="relative">
        <input
          id={inputId}
          type={inputType}
          disabled={disabled}
          className={`px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-dark transition-all w-full font-sans ${hasPasswordToggle ? "pr-12" : ""} ${className}`}
          {...props}
        />
        {hasPasswordToggle && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible((visible) => !visible)}
            disabled={disabled}
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            aria-pressed={isPasswordVisible}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 transition-colors hover:text-dark disabled:pointer-events-none disabled:opacity-50"
          >
            {isPasswordVisible ? (
              <EyeClosed size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Eye size={18} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
