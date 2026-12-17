import Catalogue from "@/components/Catalogue";
import ErrorBoundary from "@/components/ErrorBoundary";

export default function Accueil() {
  return (
    <ErrorBoundary message="Le catalogue a rencontré une erreur.">
      <Catalogue />
    </ErrorBoundary>
  );
}
