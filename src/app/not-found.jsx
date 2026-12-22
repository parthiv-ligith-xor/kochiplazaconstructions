import Link from "next/link";

export const metadata = {
  title: "Page not found | KochiPlaza Constructions",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main>
      <h1>Page not found</h1>
      <p>The page you requested could not be found.</p>
      <p>
        <Link href="/">Return to the KochiPlaza Constructions homepage</Link>
      </p>
      <p>
        <a href="tel:+919895169005">Call KochiPlaza Constructions</a>
      </p>
    </main>
  );
}
