import Link from "next/link";
import { Settings } from "lucide-react";

interface EditLinkProps {
  id: number;
  isAdmin: boolean;
}

export function EditLink({ id, isAdmin }: EditLinkProps) {
  if (!isAdmin) {
    return null;
  }

  return (
    <Link
      href={`/admin/edit-jewelry/${id}`}
      className="px-3 py-2 rounded border border-gray-300 bg-white text-dark text-sm font-medium hover:bg-gray-50 transition flex items-center gap-1"
    >
      <Settings size={14} strokeWidth={1.5} />
      Edit
    </Link>
  );
}
