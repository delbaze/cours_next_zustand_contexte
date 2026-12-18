import withBorder from "@/HOC/withBorder";
import withUser from "@/HOC/withUser";

function Nom({ nom }: { nom?: string }) {
  return <p>{nom}</p>;
}

export const NomAvecBordure = withBorder(Nom);
export const NomAvecUtilisateur = withUser(withBorder(Nom));

export default Nom;
