import { useEffect, useState } from "react";

export default function Horloge() {
  const [maintenant, setMaintenant] = useState<Date | null>(null);

  useEffect(() => {
    const minuteur = setInterval(() => setMaintenant(new Date()), 1000);
    return () => clearInterval(minuteur);
  }, []);

  return (
    <span className="horloge">
      {maintenant ? maintenant.toLocaleTimeString("fr-FR") : "--:--:--"}
    </span>
  );
}
