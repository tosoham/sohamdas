import { site } from "@/content/site";
import { EmailLink } from "./EmailLink";
import { GitHubIcon, LinkedInIcon, XIcon } from "./icons";

const socials = [
  { href: site.links.github, label: "GitHub", Icon: GitHubIcon },
  { href: site.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: site.links.x, label: "X", Icon: XIcon },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-sm text-muted">
            <EmailLink className="transition-colors hover:text-accent" />
          </p>
          <p className="mt-1 text-xs text-subtle">
            {site.location} · {site.availability}
          </p>
        </div>

        <div className="flex items-center gap-1">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-md text-subtle transition-colors hover:bg-surface-hover hover:text-foreground"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
