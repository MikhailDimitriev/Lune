import Link from "next/link";
import {ArrowLeft} from "lucide-react";

interface BackButtonProps {
  href: string;
}

export default function BackButton({ href }: BackButtonProps) {
  return (
    <Link href={`/${href}`} className="text-dark text-sm hover:underline flex gap-1 items-center">
      <ArrowLeft />
      Back to {href}
    </Link>
  );
}
