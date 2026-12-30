import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="wrap min-h-screen flex flex-col justify-center">
      <small>404</small>
      <h1 className="display">Page not found.</h1>
      <Link href="/" className="pill primary">
        Return home
      </Link>
    </main>
  );
}
