import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { company } from "../../config/company";
import { Logo } from "../common/Illustrations";
import { Container } from "../ui/ui";
import type { Lang } from "../../i18n";

const links = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/pricing", key: "pricing" },
  { to: "/prohibited-goods", key: "prohibited" },
  { to: "/contacts", key: "contacts" },
] as const;

function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const set = (l: Lang): void => {
    void i18n.changeLanguage(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* ignore */
    }
  };
  return (
    <div
      className="flex items-center rounded-full border border-green/20 bg-white p-0.5 text-sm font-bold"
      role="group"
      aria-label="Language"
    >
      {(["ru", "tj"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => set(l)}
          aria-pressed={i18n.language === l}
          className={`min-h-10 min-w-10 rounded-full px-2.5 sm:min-w-11 sm:px-3 transition-colors ${i18n.language === l ? "bg-green text-white" : "text-green hover:bg-mist"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  const cls = ({ isActive }: { isActive: boolean }): string =>
    `rounded-full px-3 py-2 text-sm font-semibold transition-colors ${isActive ? "bg-green text-white" : "text-green hover:bg-mist"}`;
  return (
    <header className="sticky top-0 z-40 border-b border-green/10 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-2 px-4 sm:h-[5.25rem] sm:gap-3 sm:px-8">
        <Link
  to="/"
  aria-label="KAYHON CARGO"
  className="flex min-w-0 items-center gap-2 sm:gap-3"
>
  <Logo />

  <span className="flex shrink-0 flex-col whitespace-nowrap text-base font-extrabold leading-[1.05] tracking-tight text-green min-[400px]:flex-row min-[400px]:gap-1.5 min-[400px]:text-lg sm:text-xl">
    <span>KAYHON</span>
    <span className="text-brand">CARGO</span>
  </span>
</Link>
        <nav className="hidden items-center gap-1 xl:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={cls}>
              {t(`nav.${l.key}`)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green text-white xl:hidden"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-green/10 bg-white xl:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3.5 text-lg font-bold ${isActive ? "bg-green text-white" : "text-green"}`
                  }
                >
                  {t(`nav.${l.key}`)}
                </NavLink>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const { t } = useTranslation();
  const { schedule, links: l } = company;
  return (
    <footer className="border-t-4 border-brand bg-green text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="h-24 w-24" />
          <p className="mt-4 max-w-xs text-white/75">{t("footer.desc")}</p>
          <p className="mt-4 inline-block rounded-full bg-brand px-3 py-1 text-xs font-extrabold tracking-wider">
            CHINA → TAJIKISTAN
          </p>
        </div>
        <div>
          <p className="mb-3 font-extrabold text-brand">{t("footer.nav")}</p>
          <ul className="space-y-2">
            {links.map((x) => (
              <li key={x.to}>
                <Link className="text-white/80 hover:text-white" to={x.to}>
                  {t(`nav.${x.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-extrabold text-brand">{t("footer.social")}</p>
          <ul className="space-y-2 text-white/80">
            {[
              ["Telegram", l.telegramGroup],
              [t("cta.bot"), l.telegramBot],
              ["Instagram", l.instagram],
              ["Facebook", l.facebook],
            ].map(([n, h]) => (
              <li key={h}>
                <a
                  className="hover:text-white"
                  href={h}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {n}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/70">
            {company.phone.value}
            <br />
            {company.whatsapp.value} (WhatsApp)
          </p>
        </div>
        <div>
          <p className="mb-3 font-extrabold text-brand">
            {t("footer.schedule")}
          </p>
          <p className="text-white/80">
            {t("contacts.workDays")}: {schedule.workHours}
          </p>
          <p className="text-white/80">
            {t("contacts.break")}: {schedule.breakHours}
          </p>
          <p className="text-white/80">
            {t("contacts.off")}: {t("contacts.dayoff")}
          </p>
        </div>
      </Container>
      <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
        {t("footer.rights")}
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash ? document.getElementById(hash.slice(1)) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <Header />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </>
  );
}
