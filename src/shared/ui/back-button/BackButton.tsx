import Link from "next/link";
import {ArrowLeft} from "lucide-react";

interface BackButtonProps {
  href: string;
  className?: string;
}

export default function BackButton({ href, className }: BackButtonProps) {
  return (
    <Link href={`/${href}`} className={`mb-2 text-dark text-sm hover:underline flex gap-1 items-center ${className}`}>
      <ArrowLeft />
      Back to {href}
    </Link>
  );
}
