import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { profile } from "./profile";

export default function NotFound() {
  return (
    <main className="frame message">
      <p className="eyebrow">404 · {profile.name}</p>
      <h1>Page not found</h1>
      <p>There’s no public page at this address.</p>
      <Link href="/" className="pill primary"><ArrowLeft size={17} /> Back home</Link>
    </main>
  );
}
