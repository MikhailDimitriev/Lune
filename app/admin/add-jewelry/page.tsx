import { AddJewelryPage } from "~/_pages/admin/add-jewelry";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Add Jewelry — Lune",
  description: "Add a new jewelry item.",
};

export default function AddJewelryPageRoute() {
  return <AddJewelryPage />;
}
