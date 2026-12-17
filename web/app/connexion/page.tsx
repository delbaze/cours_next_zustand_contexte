"use client";

import { useRouter } from "next/navigation";

export default function PageConnexion() {
  const router = useRouter();

  const seConnecter = () => {
    document.cookie = "comptoir_session=demo; path=/";
    router.push("/panier");
  };

  return (
    <section>
      <h1>Connexion</h1>
      <p>Le panier est réservé aux personnes connectées.</p>
      <button onClick={seConnecter}>Se connecter</button>
    </section>
  );
}
