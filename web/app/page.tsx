import Catalogue from "@/components/Catalogue";
import DerniersConsultes from "@/components/DerniersConsultes";
import ErrorBoundary from "@/components/ErrorBoundary";
import IdsPanierBoucle from "@/components/IdsPanierBoucle";

export default function Accueil() {
  return (
    <ErrorBoundary message="Le catalogue a rencontré une erreur.">
      <IdsPanierBoucle />
      <DerniersConsultes />
      <Catalogue />
    </ErrorBoundary>
  );
}
