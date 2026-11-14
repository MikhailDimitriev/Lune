import { HomePage } from "~/_pages/home";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: "Lune",
  description: "There you can find your dream jewelry.",
};

export default function HomePageRoute() {
  return <HomePage />;
}
