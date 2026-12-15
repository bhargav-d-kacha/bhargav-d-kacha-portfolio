import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          {"\u00A9"} {new Date().getFullYear()} {profile.name}. Senior Laravel Developer, {profile.location}.
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 font-medium text-navy hover:text-primary">
          <span className="link-underline">Back to top</span>
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
