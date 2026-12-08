import { redirect } from "next/navigation";

// Old route kept for existing links.
export default function Work() {
  redirect("/projects");
}
