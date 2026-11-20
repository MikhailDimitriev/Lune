import { AboutPage } from "~/_pages/about";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "About — Lune",
  description: "About the brand Lune Fine Jewelry.",
};

export default function AboutPageRoute() {
  return <AboutPage />;
}
