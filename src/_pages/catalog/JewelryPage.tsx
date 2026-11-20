import { Jewelry as PrismaJewelry } from "@/lib/generated/prisma/client";

import { JewelryDetail } from "~/features/jewelry/ui/JewelryDetail";

interface JewelryPageProps {
  jewelry: PrismaJewelry | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export default function JewelryPage({
  jewelry,
  isLoggedIn,
  isAdmin,
}: JewelryPageProps) {
  return (
    <JewelryDetail
      jewelry={jewelry}
      isLoggedIn={isLoggedIn}
      isAdmin={isAdmin}
    />
  );
}
