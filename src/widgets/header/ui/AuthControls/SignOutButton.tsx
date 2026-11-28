"use client";

import { signOut } from "next-auth/react";

interface SignOutButtonProps {
  className?: string;
  onNavigate?: () => void;
}

export function SignOutButton({ className, onNavigate }: SignOutButtonProps) {
  const handleSignOut = async () => {
    try {
      await signOut();
      onNavigate?.();
    } catch (error) {
      console.error("Sign out failed", error);
    }
  };

  return (
    <button type="button" onClick={handleSignOut} className={className}>
      Sign Out
    </button>
  );
}
