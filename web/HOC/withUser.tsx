import { Utilisateur } from "@/lib/api";
import useSWR from "swr";

function withUser<T>(Composant: React.ComponentType<T>) {
  return function ComposantAvecBordure(props: T) {
    const { data: utilisateur } = useSWR<Utilisateur>("/me");
    return <Composant {...props} utilisateur={utilisateur} nom={utilisateur?.nom}/>;
  };
}

export default withUser;
