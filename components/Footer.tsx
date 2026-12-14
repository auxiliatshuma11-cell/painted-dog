import { footer } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-black px-5 py-12 text-sm text-white/65">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-2 md:items-end">
          <div>
            <h2 className="text-xl font-bold text-white">{footer.name}</h2>
            <p className="mt-3">{footer.pvo} · {footer.address}</p>
          </div>
          <div className="md:text-right">
            <p>{footer.phone}</p>
            <a href={`mailto:${footer.email}`} className="mt-1 inline-block font-semibold text-white hover:text-ember">{footer.email}</a>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <a
            href={footer.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-ember hover:bg-ember"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M13.6 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5H17V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.6v3h2.7v8h3.3Z" />
            </svg>
          </a>
          <a
            href={footer.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-ember hover:bg-ember"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
