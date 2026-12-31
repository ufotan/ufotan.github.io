import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="frame message">
      <p className="eyebrow">404 · Shin Tan</p>
      <h1>Page not found</h1>
      <p>There’s no public page at this address.</p>
      <Link href="/" className="pill primary"><ArrowLeft size={17} /> Back home</Link>
    </main>
  );
}
