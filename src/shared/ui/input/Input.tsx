"use client";

import { PropsWithChildren } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export default function Input({ label, className = "", ...props }: PropsWithChildren<InputProps>) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-900 font-sans">
          {label}
        </label>
      )}
      <input
        className={`px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-dark transition-all w-full font-sans ${className}`}
        {...props}
      />
    </div>
  );
}
