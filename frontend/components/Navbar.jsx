import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import CartButton from "@/components/CartButton";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/catalog", label: "Parfums" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function handleSearchSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    const normalizedSearch = search.trim();

    if (normalizedSearch) {
      params.set("search", normalizedSearch);
    }

    navigate(`/catalog${params.toString() ? `?${params.toString()}` : ""}`);
    setOpen(false);
  }

  return (
    <header className="checkout-navbar fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="container-shell">
        <div className="glass-nav rounded-[2rem] px-4 py-3 sm:px-5">
          <div className="flex items-center justify-between gap-4">
            <Logo />

            <nav className="hidden items-center gap-8 lg:flex">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} className="nav-link">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 shrink-0 text-black"
                  strokeWidth={2.4}
                  style={{ color: "#000000" }}
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Recherche..."
                  className="h-12 w-56 rounded-full border border-transparent bg-white/55 pl-11 pr-4 text-sm text-brand-ink outline-none shadow-[0_10px_24px_rgba(210,151,9,0.12)] backdrop-blur-xl hover:border-brand-primary/35 focus:border-brand-primary/45 focus:bg-white/78"
                />
              </form>
              <CartButton />
            </div>

            <button
              type="button"
              className="button-secondary h-12 w-12 px-0 !text-black hover:!text-black focus:!text-black active:!text-black lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
            >
              {open ? (
                <HiOutlineXMark
                  size={22}
                  color="#000000"
                  className="shrink-0 opacity-100"
                  style={{ color: "#000000" }}
                />
              ) : (
                <HiOutlineBars3
                  size={22}
                  color="#000000"
                  className="shrink-0 opacity-100"
                  style={{ color: "#000000" }}
                />
              )}
            </button>
          </div>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 lg:hidden",
              open ? "max-h-96 pt-4 opacity-100" : "max-h-0 opacity-0",
            )}
          >
            <div className="glass-divider mb-4" />
            <div className="flex flex-col gap-3">
              <form onSubmit={handleSearchSubmit} className="relative">
                <Search
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 shrink-0 text-black"
                  strokeWidth={2.4}
                  style={{ color: "#000000" }}
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Recherche..."
                  className="input-luxury rounded-[1.35rem] border border-transparent bg-white/55 pl-11 shadow-[0_10px_24px_rgba(210,151,9,0.12)] hover:border-brand-primary/35 focus:border-brand-primary/45"
                />
              </form>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="button-secondary justify-start rounded-[1.35rem] px-5 py-3"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <CartButton mobile onClick={() => setOpen(false)} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
