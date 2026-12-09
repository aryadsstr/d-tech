import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl md:text-5xl">Lost in space.</h1>
      <p className="mt-4 text-light/60">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="mt-8 rounded-lg border border-primary px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-dark">
        Back to home
      </Link>
    </section>
  );
}
