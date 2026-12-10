import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Zap, Lightbulb, Sun, Fuel, Phone, Mail, MapPin, CalendarDays, Users, ArrowRight,
  MessageCircle, X, Menu,
} from "lucide-react";
import hero from "@/assets/hero.jpg";
import generator from "@/assets/generator.jpg";
import led from "@/assets/led.jpg";

const TITLE = "Eco Lec — Matériel électrique, éclairage LED et groupes électrogènes à Marrakech";
const DESC =
  "Eco Lec, distributeur à Marrakech depuis 2016 : matériel électrique, luminaires, éclairage LED et groupes électrogènes. Demandez votre devis.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONES: [string, string, string] = ["+212 5 24 01 48 91", "+212 6 61 46 03 18", "+212 6 61 30 03 18"];
const EMAIL = "ste.ecolec@gmail.com";
const ADDRESS = "189, lot Al Khalil, Askejour, 40000 Marrakech, Maroc";
const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

const FAMILIES = [
  { icon: Zap, title: "Matériel électrique", text: "Appareillage, protection, distribution et accessoires pour vos installations." },
  { icon: Lightbulb, title: "Luminaires", text: "Luminaires intérieurs et extérieurs pour espaces professionnels et résidentiels." },
  { icon: Sun, title: "Éclairage LED", text: "Solutions LED pour moderniser vos éclairages et réduire votre consommation." },
  { icon: Fuel, title: "Groupes électrogènes", text: "Équipements d'alimentation électrique pour vos sites et vos besoins de secours." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Header />
      <Hero />
      <Families />
      <Trust />
      <About />
      <Cta />
      <Contact />
      <Footer />
      <Chatbot />
    </div>
  );
}

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2 font-display text-xl font-bold">
      <span className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground">
        <Zap className="h-5 w-5" />
      </span>
      Eco Lec
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["#produits", "Produits"], ["#apropos", "À propos"], ["#contact", "Contact"]];
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {links.map(([h, l]) => (
            <a key={h} href={h} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a>
          ))}
          <a href="#contact" className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground transition hover:brightness-110">
            Demander un devis
          </a>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-border px-4 py-4 md:hidden">
          {links.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="rounded-md bg-primary px-4 py-2 text-center font-semibold text-primary-foreground">
            Demander un devis
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <img src={hero} alt="Showroom de matériel électrique et d'éclairage" width={1600} height={1008} className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 py-24 md:py-36">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          Distributeur à Marrakech depuis 2016
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
          Votre partenaire en matériel électrique, éclairage et groupes électrogènes
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Eco Lec accompagne les professionnels et les particuliers dans le choix de leurs équipements électriques, luminaires, solutions LED et groupes électrogènes.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">
            Demander un devis <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#produits" className="rounded-md border border-border bg-card/60 px-6 py-3 font-semibold transition hover:bg-accent">
            Découvrir nos produits
          </a>
        </div>
      </div>
    </section>
  );
}

function Families() {
  return (
    <section id="produits" className="mx-auto max-w-6xl px-4 py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">Nos produits</p>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Quatre familles d'équipements</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FAMILIES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="group rounded-lg border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/60">
            <span className="grid h-12 w-12 place-items-center rounded-md bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
              Demander un devis <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Trust() {
  const items = [
    { icon: CalendarDays, title: "Depuis 2016", text: "Entreprise créée en 2016" },
    { icon: MapPin, title: "Marrakech", text: "Implantée à Askejour, Marrakech" },
    { icon: Users, title: "14 personnes", text: "Une équipe à votre écoute" },
  ];
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center gap-4">
            <Icon className="h-8 w-8 text-primary" />
            <div>
              <p className="font-display text-xl font-bold">{title}</p>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="apropos" className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-4">
        <img src={led} alt="Éclairage LED professionnel" width={1024} height={768} loading="lazy" className="aspect-[3/4] rounded-lg object-cover" />
        <img src={generator} alt="Groupe électrogène" width={1024} height={768} loading="lazy" className="mt-10 aspect-[3/4] rounded-lg object-cover" />
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">À propos</p>
        <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Eco Lec, distributeur d'équipements électriques</h2>
        <p className="mt-6 text-muted-foreground">
          Créée en 2016 à Marrakech et dirigée par Redouane Ouzzerne, Eco Lec distribue du matériel électrique, des luminaires, des solutions d'éclairage LED et des groupes électrogènes.
        </p>
        <p className="mt-4 text-muted-foreground">
          Notre équipe vous aide à identifier les équipements adaptés à votre projet et vous établit un devis selon vos besoins.
        </p>
        <a href="#contact" className="mt-8 inline-flex rounded-md border border-border px-6 py-3 font-semibold transition hover:bg-accent">
          Nous contacter
        </a>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="px-4">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-xl bg-primary p-10 text-primary-foreground md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl font-bold">Un projet ? Parlons-en.</h2>
          <p className="mt-2 opacity-80">Décrivez votre besoin, nous revenons vers vous avec un devis.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#contact" className="rounded-md bg-background px-6 py-3 font-semibold text-foreground">Demander un devis</a>
          <a href={tel(PHONES[0])} className="rounded-md border border-primary-foreground/30 px-6 py-3 font-semibold">Appeler</a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Nom : ${f.get("name")}\nTéléphone : ${f.get("phone")}\nProduit : ${f.get("family")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Demande de devis")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const input = "w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus:border-primary";
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">Contact</p>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Demander un devis</h2>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div className="space-y-6">
          <div className="flex gap-4">
            <Phone className="mt-1 h-5 w-5 text-primary" />
            <div className="space-y-1">
              {PHONES.map((p) => (
                <a key={p} href={tel(p)} className="block hover:text-primary">{p}</a>
              ))}
            </div>
          </div>
          <a href={`mailto:${EMAIL}`} className="flex gap-4 hover:text-primary"><Mail className="h-5 w-5 text-primary" />{EMAIL}</a>
          <p className="flex gap-4"><MapPin className="h-5 w-5 shrink-0 text-primary" />{ADDRESS}</p>
          <iframe
            title="Localisation Eco Lec"
            src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`}
            className="h-64 w-full rounded-lg border border-border"
            loading="lazy"
          />
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-lg border border-border bg-card p-6">
          <input name="name" required placeholder="Nom et société" className={input} />
          <input name="phone" required placeholder="Téléphone" className={input} />
          <select name="family" className={input}>
            {FAMILIES.map((f) => <option key={f.title}>{f.title}</option>)}
            <option>Autre</option>
          </select>
          <textarea name="message" required rows={5} placeholder="Décrivez votre besoin" className={input} />
          <button className="w-full rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:brightness-110">
            Envoyer ma demande
          </button>
          {sent && <p className="text-sm text-muted-foreground">Votre messagerie s'ouvre pour envoyer la demande.</p>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <Logo />
        <p>{ADDRESS}</p>
        <p>© {new Date().getFullYear()} Eco Lec. Tous droits réservés.</p>
      </div>
    </footer>
  );
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const options: [string, string][] = [
    ["Matériel électrique", "Nous distribuons du matériel électrique pour vos installations. Indiquez votre besoin dans le formulaire de devis."],
    ["Éclairage / LED", "Luminaires et éclairage LED : précisez votre projet et nous vous conseillerons."],
    ["Groupes électrogènes", "Pour un groupe électrogène, décrivez votre usage et nous vous recontactons."],
    ["Demande de devis", "Remplissez le formulaire de contact, nous revenons vers vous rapidement."],
    ["Contact", `Appelez-nous au ${PHONES[0]} ou écrivez à ${EMAIL}.`],
  ];
  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-80 rounded-lg border border-border bg-card p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display font-semibold">Assistant Eco Lec</p>
            <button onClick={() => setOpen(false)} aria-label="Fermer"><X className="h-4 w-4" /></button>
          </div>
          <p className="mb-3 rounded-md bg-secondary p-3 text-sm">{answer ?? "Bonjour ! Comment pouvons-nous vous aider ?"}</p>
          <div className="flex flex-wrap gap-2">
            {options.map(([l, a]) => (
              <button key={l} onClick={() => setAnswer(a)} className="rounded-full border border-border px-3 py-1 text-xs hover:border-primary hover:text-primary">{l}</button>
            ))}
          </div>
          <a href="#contact" onClick={() => setOpen(false)} className="mt-4 block rounded-md bg-primary py-2 text-center text-sm font-semibold text-primary-foreground">Demander un devis</a>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label="Ouvrir le chat" className="ml-auto grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:scale-105">
        <MessageCircle />
      </button>
    </div>
  );
}
