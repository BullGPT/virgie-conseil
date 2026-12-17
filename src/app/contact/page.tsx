import { redirect } from "next/navigation";

/** Ancienne page : le contact se fait par le formulaire de chaque profil. */
export default function ContactPage() {
  redirect("/a-propos#contact");
}
