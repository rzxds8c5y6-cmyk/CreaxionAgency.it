import { tr } from "../i18n.js";
import { Button, Container } from "../components/ui.jsx";

export function NotFoundPage({ setPage }) {
  return (
    <Container className="py-32 text-center">
      <h1 className="text-4xl font-extrabold sm:text-6xl">{tr("Pagina non trovata")}</h1>
      <p className="mt-4 text-lg text-white/60">{tr("La pagina che cerchi non esiste o è stata spostata.")}</p>
      <div className="mt-8"><Button onClick={() => setPage("home")}>{tr("Torna alla home")}</Button></div>
    </Container>
  );
}
