import { profile } from "@/lib/site-content";

export function Header() {
  return (
    <header className="container flex items-center justify-between pt-6">
      <a href="#top" className="font-semibold tracking-tight">
        {profile.fullName}
      </a>
      <nav aria-label="Main" className="flex items-center gap-6 text-[0.9375rem]">
        <a href="#work" className="link">
          Work
        </a>
        <a href="#about" className="link">
          About
        </a>
        <a href={profile.resumePath} download className="link">
          Resume
        </a>
      </nav>
    </header>
  );
}
