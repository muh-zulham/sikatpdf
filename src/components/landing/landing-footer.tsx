import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = {
  Documentation: [
    { label: "Docs Hub", href: "/docs" },
    { label: "Getting Started", href: "/docs/getting-started" },
    { label: "Tool Catalog", href: "/docs/tools" },
    { label: "Architecture", href: "/docs/architecture" },
    { label: "Contributing", href: "/docs/contributing" },
    { label: "Privacy Policy", href: "/docs/privacy" },
  ],
  Product: [
    { label: "All Tools", href: "/tools" },
    { label: "How-To Guides", href: "/guides" },
    { label: "Compress PDF to 100KB", href: "/compress-pdf-to-100kb" },
    { label: "Merge PDF", href: "/merge-pdf" },
    { label: "Split PDF", href: "/split-pdf" },
    { label: "Compress PDF", href: "/compress-pdf" },
    { label: "Organize PDF", href: "/organize-pdf" },
    { label: "Edit PDF", href: "/edit-pdf" },
  ],
  Convert: [
    { label: "PDF to JPG", href: "/pdf-to-jpg" },
    { label: "PDF to PNG", href: "/pdf-to-png" },
    { label: "JPG to PDF", href: "/jpg-to-pdf" },
    { label: "PNG to PDF", href: "/png-to-pdf" },
    { label: "SVG to PDF", href: "/svg-to-pdf" },
  ],
  Edit: [
    { label: "Edit PDF", href: "/edit-pdf" },
    { label: "Sign PDF", href: "/draw-signature" },
    { label: "Draw on PDF", href: "/draw-on-pdf" },
    { label: "Strikethrough PDF", href: "/strikethrough-pdf" },
    { label: "Sticky Notes", href: "/sticky-notes" },
    { label: "Flatten Forms", href: "/flatten-pdf-form" },
  ],
  Company: [
    { label: "Documentation", href: "/docs" },
    { label: "How It Works", href: "/docs/how-it-works" },
    { label: "Privacy Model", href: "/docs/privacy" },
    { label: "FAQ", href: "/docs/faq" },
      ],
};

export function LandingFooter() {
  return (
    <footer className="bg-[var(--kp-contrast-bg)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <Image
                src="/sikatpdf-icon-transparent-4k.png"
                alt="SikatPDF"
                width={36}
                height={36}
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="text-lg font-semibold">SikatPDF</span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Practical PDF tools for everyday document tasks. Processing methods vary by tool.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
                {title}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link
                        href={link.href}
                        className="kp-footer-link text-sm text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
                      >
                        {link.label}
                      </Link>
                    ) : link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="kp-footer-link text-sm text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        className="kp-footer-link text-sm text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">© 2026 SikatPDF • MIT Open Source</p>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <Link href="/docs" className="hover:text-white transition-colors">
              Documentation Hub (/docs)
            </Link>
            <span>•</span>
            <Link href="/docs/architecture" className="hover:text-white transition-colors">
              Architecture
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
