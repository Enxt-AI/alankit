import Link from "next/link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const footerColumns = [
  {
    title: "Join Us",
    links: [
      { label: "Join", href: "#join" },
      { label: "Log In", href: "#login" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Management", href: "#management" },
      { label: "Governance", href: "#governance" },
      { label: "Legal", href: "#legal" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Glossary", href: "#glossary" },
      { label: "Help Center", href: "#help-center" },
      { label: "Announcements", href: "#announcements" },
    ],
  },
  {
    title: "Investment",
    links: [
      { label: "Stocks", href: "#stocks" },
    ],
  },
];

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/AlankitOfficial/",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    label: "Twitter",
    href: "https://www.alankit.com/assets/images/Home/Twitter.png",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/alankit/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@AlankitLimited",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    label: "Instagram",
    href: "https://www.alankit.com/assets/images/Home/Instagram.png",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    label: "Threads",
    href: "https://www.threads.net/@alankit_limited",
    path: "M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.38.108.259.186.518.238.781.75.282 1.438.678 2.041 1.187 1.038.884 1.659 2.051 1.839 3.483.292 2.325-.63 4.464-2.598 6.022-1.565 1.24-3.635 1.913-6.03 1.985zm-1.79-8.394c-.063 0-.126.002-.19.004-1.758.106-2.85.918-2.805 2.07.048 1.21 1.436 1.769 2.553 1.709.878-.047 2.583-.412 2.839-3.254a10.717 10.717 0 0 0-2.397-.529z",
  },
  {
    label: "WhatsApp",
    href: "https://whatsapp.com/channel/0029Va9ss55GE56syvT5sF3Z",
    path: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z",
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#F7F9FA] text-zinc-900">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Top App Download Banner */}
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col items-start justify-between gap-6 border-y border-zinc-200/80 py-8 md:flex-row md:items-center">
            <div>
              <p className="text-lg font-normal leading-snug text-zinc-900 sm:text-[21px]">
                Join 10,000+ young investors
                <br />
                Download the app
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Bottom 5-Column Links & Contact Info */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 pt-12 pb-8 sm:grid-cols-3 lg:grid-cols-5">
          {footerColumns.map((col, idx) => (
            <ScrollReveal
              key={col.title}
              variant="fade-up"
              delayMs={80 + idx * 80}
            >
              <h4 className="text-sm font-medium text-zinc-900">{col.title}</h4>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-[13px] text-zinc-600 transition-colors hover:text-zinc-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          ))}

          {/* Column 5: Contact Us */}
          <ScrollReveal variant="fade-up" delayMs={400}>
            <h4 className="text-sm font-medium text-zinc-900">Contact Us</h4>
            <div className="mt-6 space-y-3.5 text-xs sm:text-[13px] text-zinc-600">
              <p className="leading-relaxed">
                Alankit House
                <br />
                4E/2 Jhandewalan Extension
                <br />
                New Delhi - 110 055
              </p>
              <p className="leading-relaxed">
                <a
                  href="tel:+911142541234"
                  className="transition-colors hover:text-zinc-900"
                >
                  011-42541234
                </a>{" "}
                /{" "}
                <a
                  href="tel:+911123541234"
                  className="transition-colors hover:text-zinc-900"
                >
                  23541234
                </a>
                ,{" "}
                <a
                  href="tel:+911142541201"
                  className="transition-colors hover:text-zinc-900"
                >
                  011-42541201
                </a>
              </p>
            </div>

            {/* Social Media Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-8 items-center justify-center rounded-md bg-white text-zinc-900 shadow-2xs ring-1 ring-zinc-200/60 transition-colors hover:bg-zinc-50"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
