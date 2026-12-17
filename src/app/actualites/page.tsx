import { redirect } from "next/navigation";

/** Aucun article publié pour l'instant. À rétablir avec le premier. */
export default function NewsPage() {
  redirect("/");
}
