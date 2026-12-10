import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[80svh] items-center bg-navy pt-24">
      <div className="mx-auto max-w-2xl px-5 text-center">
        <p className="text-gold text-7xl font-bold sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-bold text-white">Página no encontrada</h1>
        <p className="mt-4 text-white/70">
          La página que busca no existe o fue trasladada. Le invitamos a volver al inicio.
        </p>
        <Link href="/" className="btn btn-gold mt-10 px-7 py-4">
          Volver al inicio <ArrowIcon className="btn-arrow size-5" />
        </Link>
      </div>
    </section>
  );
}
