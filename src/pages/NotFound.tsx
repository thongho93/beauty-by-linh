import { Link } from "react-router-dom";
import { notFoundPage } from "@/data/seo";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta(notFoundPage);

  return (
    <section className="mx-auto flex min-h-[60svh] max-w-3xl flex-col justify-center gap-4 px-5 py-14">
      <h1 className="heading">Siden finnes ikke</h1>
      <p className="text-mist">Adressen kan være skrevet feil, eller siden er flyttet.</p>
      <div className="flex flex-wrap gap-x-6">
        <Link to="/" className="text-link">
          Til forsiden
        </Link>
        <Link to="/priser" className="text-link">
          Se prisene
        </Link>
      </div>
    </section>
  );
}
