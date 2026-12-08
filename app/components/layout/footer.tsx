
import { siteConfig } from "../../lib/constants";

export function Footer() {
     const date = new Date("2026-12-07T10:30:00.000Z");

  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
  return (
    <footer className="container-width flex flex-col justify-between gap-4 border-t border-white/10 py-8 text-sm text-muted sm:flex-row">
      <p>
        © {formattedDate} {siteConfig.name}. All rights reserved.
      </p>
      <p>Designed & built with creativity.</p>
    </footer>
  );
}
