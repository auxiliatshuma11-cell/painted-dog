import Image from "next/image";
import Link from "next/link";
import { getSession } from "@/lib/session";
import AuthButton from "@/components/AuthButton";
import { logout } from "@/app/actions/auth";
import { donateUrl, nav } from "@/lib/content";

export default async function Navbar() {
  const session = await getSession();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bush/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-3 py-2 text-white sm:px-5 sm:py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white p-1 shadow-md">
            <Image
              src="https://images.squarespace-cdn.com/content/v1/5a3e0bf3c027d8dd95186978/1515154180875-990LPM13ZUN5KTA8CBOO/pdglogo3.png?format=1500w"
              alt="Painted Dog Conservation"
              width={44}
              height={44}
              className="h-10 w-10 object-contain"
            />
          </span>
          <span className="hidden sm:inline">Painted Dog Conservation</span>
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-5 text-sm lg:flex">
          {nav.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={
                  item.label === "About the dogs"
                    ? "inline-flex items-center rounded-full border border-white/45 px-4 py-2.5 font-bold transition hover:border-ember hover:bg-ember hover:text-white"
                    : "font-semibold transition hover:text-ember"
                }
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <details className="group relative ml-auto lg:hidden">
          <summary
            aria-label="Open menu"
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-white/30 text-white transition hover:border-ember hover:bg-ember"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <ul className="absolute right-0 top-full mt-3 w-64 rounded-2xl bg-white p-2 text-sm text-stone-800 shadow-2xl">
            {nav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={
                    item.label === "About the dogs"
                      ? "mt-1 block rounded-full border border-ember px-3 py-2.5 text-center font-bold text-ember hover:bg-ember hover:text-white"
                      : "block rounded-lg px-3 py-2 hover:bg-orange-50 hover:text-savanna"
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </details>

        <div className="ml-2 flex items-center gap-1 text-sm sm:ml-3 sm:gap-2">
          {session ? (
            <>
              <Link
                href={session.role === "ADMIN" ? "/admin" : "/dashboard"}
                className="rounded-full px-4 py-2 hover:bg-white/10"
              >
                {session.role === "ADMIN" ? "Admin" : "Dashboard"}
              </Link>
              <form action={logout}>
                <button className="rounded-full bg-white/15 px-4 py-2 hover:bg-white/25">Log out</button>
              </form>
            </>
          ) : (
            <>
              <AuthButton mode="login" className="rounded-full px-4 py-2 hover:bg-white/10">Log in</AuthButton>
              <AuthButton mode="register" className="hidden rounded-full px-4 py-2 hover:bg-white/10 sm:block">Sign up</AuthButton>
            </>
          )}
          {!session && (
            <a
              href={donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 rounded-full bg-ember px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-savanna sm:px-5 sm:text-sm"
            >
              Donate
            </a>
          )}
        </div>
      </nav>
    </header>
  );
}
