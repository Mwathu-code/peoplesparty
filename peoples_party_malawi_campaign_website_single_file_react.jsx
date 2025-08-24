import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Handshake, Users, Megaphone, Calendar, Vote, Mail, MapPin, Phone, Facebook, Twitter, Youtube, Instagram, Shield, Leaf, HeartPulse, Landmark, Building2, Globe2 } from "lucide-react";

// --- Simple i18n (English + Chichewa) ---------------------------------------
const STRINGS = {
  en: {
    nav: { home: "Home", manifesto: "Manifesto", priorities: "Priorities", candidates: "Candidates", events: "Events", donate: "Donate", volunteer: "Volunteer" },
    hero: {
      title: "People's Party",
      subtitle: "Putting People First",
      ctaPrimary: "Join the Movement",
      ctaSecondary: "Read the Manifesto",
    },
    blurb: "A people‑centered party working for jobs, affordable healthcare, quality education, and accountable leadership across Malawi.",
    manifesto: { title: "Our Manifesto", lead: "These are the principles guiding our work.", points: [
      { icon: Landmark, title: "Rule of Law", text: "Respect for the Constitution, independent institutions, and zero tolerance for corruption." },
      { icon: Building2, title: "Inclusive Growth", text: "Support small businesses and cooperatives; invest in roads, water, and reliable power." },
      { icon: HeartPulse, title: "Health & Dignity", text: "Strengthen clinics and hospitals; ensure essential drugs and fair working conditions for health workers." },
      { icon: Leaf, title: "Food Security", text: "Smart agriculture, irrigation, and market access so farmers earn more and communities thrive." },
    ]},
    priorities: { title: "Key Priorities for 2025–2030", items: [
      { icon: Users, title: "Jobs for Youth", text: "Launch skills hubs and apprenticeships linked to real employers in each district." },
      { icon: Shield, title: "Clean Governance", text: "E-procurement, open budgets, and strong oversight to protect every kwacha." },
      { icon: Globe2, title: "Digital Malawi", text: "Affordable internet, e-services, and support for local tech entrepreneurs." },
    ]},
    leaders: { title: "Party Leadership", leaderTitle: "Party President", secretaryTitle: "Secretary General" },
    candidates: { title: "Featured Candidates" },
    events: { title: "Upcoming Events", cta: "Add to Calendar" },
    volunteer: { title: "Get Involved", lead: "Sign up to volunteer, observe elections, or help at a rally.", name: "Full name", phone: "Phone number", district: "District", interests: "How would you like to help?", submit: "Submit" },
    donate: { title: "Donate", lead: "Your contribution helps us print materials, train volunteers, and reach voters.", once: "One‑time", monthly: "Monthly", give: "Give" },
    footer: { contact: "Contact", rights: "All rights reserved." },
    lang: "Chichewa",
  },
  ny: {
    nav: { home: "Poyambira", manifesto: "Ndondomeko", priorities: "Zofunika", candidates: "Atsogoleri", events: "Zochitika", donate: "Thandizo", volunteer: "Okonzekera" },
    hero: {
      title: "People's Party",
      subtitle: "Kuyika Anthu Patsogolo",
      ctaPrimary: "Lowani Nafe",
      ctaSecondary: "Werengani Ndondomeko",
    },
    blurb: "Chipani choika anthu patsogolo—ntchito, zaumoyo zotsika mtengo, maphunziro abwino, ndi utsogoleri wozindikira ku Malawi lonse.",
    manifesto: { title: "Ndondomeko Yathu", lead: "Izi ndi mfundo zathu zazikulu.", points: [
      { icon: Landmark, title: "Ulamuliro Wamalamulo", text: "Kulemekeza Malamulo a Dziko, mabungwe odziyimira pawokha, ndi kulimbana ndi ziphuphu." },
      { icon: Building2, title: "Chitukuko Chophatikiza", text: "Kuthandiza mabizinesi ang’onoang’ono; kuika ndalama mumisewu, madzi, ndi magetsi odalirika." },
      { icon: HeartPulse, title: "Zaumoyo", text: "Kukonza zipatala; kuonetsetsa mankhwala ofunikira ndi zinthu za ntchito kwa ogwira ntchito." },
      { icon: Leaf, title: "Chakudya Chokwanira", text: "Ulimi wanzeru, ulimi wothiriridwa, ndi misika yabwino kuti alimi apeze zambiri." },
    ]},
    priorities: { title: "Zolinga za 2025–2030", items: [
      { icon: Users, title: "Ntchito za Achinyamata", text: "Malo a maphunziro a luso ndi ma apprenticeship m’zigawo zonse." },
      { icon: Shield, title: "Boma Loyera", text: "E-procurement, ma budget otseguka, ndi kuyang’anira bwino ndalama za boma." },
      { icon: Globe2, title: "Digital Malawi", text: "Intaneti yotsika mtengo, e-services, ndi kuthandiza opanga zida za pa intaneti m’Malawi." },
    ]},
    leaders: { title: "Atsogoleri a Chipani", leaderTitle: "Purezidenti wa Chipani", secretaryTitle: "Kalata Wamkulu" },
    candidates: { title: "Oimira Odziwika" },
    events: { title: "Zochitika Zikubwera", cta: "Onjezerani mu Calendar" },
    volunteer: { title: "Lowani M’gulu", lead: "Lembetsani kuti mukhale volunteer, observer pa chisankho, kapena mothandiza pa ma rally.", name: "Dzina lonse", phone: "Nambala ya foni", district: "Chigawo", interests: "Mungathandize bwanji?", submit: "Tumizani" },
    donate: { title: "Thandizani", lead: "Zothandiza zanu zimatithandiza kusindikiza zinthu, kuphunzitsa ma volunteer, ndi kufika kwa osankhawo.", once: "Kamodzi", monthly: "Mwezi uliwonse", give: "Perekani" },
    footer: { contact: "Lumikizanani Nafe", rights: "Ma ufulu onse ndi a chipani." },
    lang: "English",
  }
};

// --- Color theme (defaults to People's Party orange) -------------------------
const THEME = {
  primary: "#f97316", // orange-500
  primaryDark: "#ea580c", // orange-600
  light: "#fff7ed", // orange-50
};

const Section = ({ id, children }) => (
  <section id={id} className="py-16 md:py-24" style={{ scrollMarginTop: "84px" }}>
    {children}
  </section>
);

export default function PeoplesPartyCampaignSite() {
  const [lang, setLang] = useState("en");
  const t = useMemo(() => STRINGS[lang], [lang]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [donationPlan, setDonationPlan] = useState("once");

  // simple fade/slide variant
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen bg-white text-gray-900" style={{"--theme": THEME.primary}}>
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-orange-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl flex items-center justify-center" style={{ background: THEME.primary }}>
                <Vote className="h-5 w-5 text-white" />
              </div>
              <div className="leading-tight">
                <p className="font-bold tracking-tight" style={{ color: THEME.primaryDark }}>People's Party</p>
                <p className="text-xs text-gray-500">{t.hero.subtitle}</p>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#manifesto" className="hover:text-gray-700">{t.nav.manifesto}</a>
              <a href="#priorities" className="hover:text-gray-700">{t.nav.priorities}</a>
              <a href="#candidates" className="hover:text-gray-700">{t.nav.candidates}</a>
              <a href="#events" className="hover:text-gray-700">{t.nav.events}</a>
              <a href="#volunteer" className="hover:text-gray-700">{t.nav.volunteer}</a>
              <a href="#donate" className="inline-flex items-center rounded-2xl px-4 py-2 font-semibold text-white shadow-sm" style={{ background: THEME.primary }}>{t.nav.donate}</a>
              <button onClick={() => setLang(lang === "en" ? "ny" : "en")} className="rounded-xl border px-3 py-1 text-xs">
                {t.lang}
              </button>
            </nav>

            {/* Mobile menu button */}
            <button className="md:hidden p-2 rounded-xl border" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        {mobileOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-3 text-sm">
              <a onClick={() => setMobileOpen(false)} href="#manifesto" className="py-2">{t.nav.manifesto}</a>
              <a onClick={() => setMobileOpen(false)} href="#priorities" className="py-2">{t.nav.priorities}</a>
              <a onClick={() => setMobileOpen(false)} href="#candidates" className="py-2">{t.nav.candidates}</a>
              <a onClick={() => setMobileOpen(false)} href="#events" className="py-2">{t.nav.events}</a>
              <a onClick={() => setMobileOpen(false)} href="#volunteer" className="py-2">{t.nav.volunteer}</a>
              <div className="flex items-center gap-3">
                <a onClick={() => setMobileOpen(false)} href="#donate" className="inline-flex items-center rounded-xl px-4 py-2 font-semibold text-white shadow-sm" style={{ background: THEME.primary }}>{t.nav.donate}</a>
                <button onClick={() => { setLang(lang === "en" ? "ny" : "en"); setMobileOpen(false); }} className="rounded-xl border px-3 py-1 text-xs">{t.lang}</button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <Section id="home">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight" style={{ color: THEME.primaryDark }}>{t.hero.title}</h1>
              <p className="mt-4 text-lg text-gray-700">{t.blurb}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#volunteer" className="inline-flex items-center rounded-2xl px-6 py-3 font-semibold text-white shadow-sm" style={{ background: THEME.primary }}>
                  <Handshake className="mr-2 h-5 w-5" /> {t.hero.ctaPrimary}
                </a>
                <a href="#manifesto" className="inline-flex items-center rounded-2xl px-6 py-3 font-semibold border">
                  <Megaphone className="mr-2 h-5 w-5" /> {t.hero.ctaSecondary}
                </a>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
              <img
                alt="Supporters at a peaceful rally in Malawi"
                className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1400&auto=format&fit=crop"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow p-4 flex items-center gap-3">
                <Calendar className="h-5 w-5" />
                <p className="text-sm">{t.events.title}: Blantyre • Lilongwe • Mzuzu</p>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Manifesto */}
      <Section id="manifesto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">{t.manifesto.title}</h2>
            <p className="mt-3 text-gray-600">{t.manifesto.lead}</p>
          </motion.div>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.manifesto.points.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border p-6 hover:shadow-md transition-shadow">
                <p.icon className="h-6 w-6" style={{ color: THEME.primary }} />
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Priorities */}
      <Section id="priorities">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {t.priorities.items.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl bg-[--theme]/5 border border-[--theme]/20 p-6">
                <p.icon className="h-6 w-6" style={{ color: THEME.primaryDark }} />
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-700">{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Leadership & Candidates */}
      <Section id="candidates">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center">{t.leaders.title}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[{ name: "Party President", role: t.leaders.leaderTitle, img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop" },
              { name: "Secretary General", role: t.leaders.secretaryTitle, img: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1200&auto=format&fit=crop" },
              { name: "Campaign Director", role: "Campaign Director", img: "https://images.unsplash.com/photo-1541534401786-2077eed87a66?q=80&w=1200&auto=format&fit=crop" }].map((c, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="rounded-3xl border overflow-hidden">
                <img alt={c.name} src={c.img} className="w-full aspect-[4/3] object-cover" />
                <div className="p-6">
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-sm text-gray-600">{c.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <h3 className="mt-14 text-2xl font-bold text-center">{t.candidates.title}</h3>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-3xl border overflow-hidden">
                <img alt={`Candidate ${i+1}`} src={`https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1200&auto=format&fit=crop`} className="w-full aspect-[4/3] object-cover" />
                <div className="p-4">
                  <p className="font-medium">Candidate {i + 1}</p>
                  <p className="text-xs text-gray-600">Constituency • District</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Events */}
      <Section id="events">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center">{t.events.title}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[{ date: "Sat • Sep 6, 2025", city: "Blantyre", venue: "Kamuzu Stadium Grounds" },
              { date: "Sat • Sep 13, 2025", city: "Lilongwe", venue: "Civo Stadium" },
              { date: "Sat • Sep 20, 2025", city: "Mzuzu", venue: "Mzalangwe Ground" }].map((e, i) => (
              <div key={i} className="rounded-3xl border p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{e.date}</p>
                    <p className="font-semibold mt-1">{e.city}</p>
                    <p className="text-sm text-gray-600">{e.venue}</p>
                  </div>
                  <a href="#" className="inline-flex items-center rounded-xl px-3 py-2 text-sm font-semibold border">
                    <Calendar className="h-4 w-4 mr-2" /> {t.events.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Volunteer */}
      <Section id="volunteer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold">{t.volunteer.title}</h2>
              <p className="mt-3 text-gray-700">{t.volunteer.lead}</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                {[{ icon: Handshake, label: "Polling Agents" }, { icon: Users, label: "Rally Support" }, { icon: Megaphone, label: "Voter Outreach" }].map((o, i) => (
                  <div key={i} className="rounded-2xl border p-4 flex items-center gap-3">
                    <o.icon className="h-5 w-5" style={{ color: THEME.primary }} />
                    <p className="text-sm font-medium">{o.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <form className="rounded-3xl border p-6 bg-white shadow-sm">
              <div className="grid gap-4">
                <input required placeholder={t.volunteer.name} className="w-full rounded-xl border px-4 py-3" />
                <input required placeholder={t.volunteer.phone} className="w-full rounded-xl border px-4 py-3" />
                <input placeholder={t.volunteer.district} className="w-full rounded-xl border px-4 py-3" />
                <textarea rows={4} placeholder={t.volunteer.interests} className="w-full rounded-xl border px-4 py-3" />
                <button type="submit" className="rounded-2xl px-5 py-3 font-semibold text-white" style={{ background: THEME.primary }}>{t.volunteer.submit}</button>
              </div>
            </form>
          </div>
        </div>
      </Section>

      {/* Donate */}
      <Section id="donate">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-10 bg-[--theme]/5">
                <h2 className="text-3xl md:text-4xl font-bold">{t.donate.title}</h2>
                <p className="mt-3 text-gray-700">{t.donate.lead}</p>
                <div className="mt-6 inline-flex rounded-xl border overflow-hidden">
                  <button onClick={() => setDonationPlan("once")} className={`px-4 py-2 text-sm ${donationPlan === "once" ? "bg-white" : "bg-transparent"}`}>{t.donate.once}</button>
                  <button onClick={() => setDonationPlan("monthly")} className={`px-4 py-2 text-sm ${donationPlan === "monthly" ? "bg-white" : "bg-transparent"}`}>{t.donate.monthly}</button>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[2000, 5000, 10000, 20000].map((amt) => (
                    <button key={amt} className="rounded-xl border px-4 py-2 text-sm">MWK {amt.toLocaleString()}</button>
                  ))}
                </div>
                <div className="mt-4 grid sm:grid-cols-2 gap-3">
                  <input placeholder="Custom amount (MWK)" className="rounded-xl border px-4 py-3" />
                  <input placeholder="Your name (optional)" className="rounded-xl border px-4 py-3" />
                </div>
                <button className="mt-4 rounded-2xl px-5 py-3 font-semibold text-white" style={{ background: THEME.primary }}>{t.donate.give}</button>
                <p className="mt-3 text-xs text-gray-600">Note: Replace with your official payment links (e.g., bank, Airtel Money, Mpamba).</p>
              </div>
              <div className="p-8 md:p-10">
                <h3 className="font-semibold">Transparency</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc list-inside">
                  <li>Donations are used strictly for lawful campaign activities.</li>
                  <li>Quarterly financial reports will be published for public accountability.</li>
                  <li>We comply with Malawi’s laws and electoral guidelines.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="mt-10 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-2xl flex items-center justify-center" style={{ background: THEME.primary }}>
                  <Vote className="h-5 w-5 text-white" />
                </div>
                <p className="font-bold" style={{ color: THEME.primaryDark }}>People's Party</p>
              </div>
              <p className="mt-3 text-sm text-gray-600">{t.blurb}</p>
            </div>
            <div>
              <p className="font-semibold">{t.footer.contact}</p>
              <div className="mt-3 space-y-2 text-sm text-gray-700">
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Lilongwe, Malawi</p>
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +265 000 000 000</p>
                <p className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@peoplesparty.mw</p>
              </div>
            </div>
            <div>
              <p className="font-semibold">Social</p>
              <div className="mt-3 flex gap-3 text-gray-700">
                <a href="#" aria-label="Facebook" className="p-2 rounded-xl border hover:bg-gray-50"><Facebook className="h-4 w-4" /></a>
                <a href="#" aria-label="Twitter" className="p-2 rounded-xl border hover:bg-gray-50"><Twitter className="h-4 w-4" /></a>
                <a href="#" aria-label="Instagram" className="p-2 rounded-xl border hover:bg-gray-50"><Instagram className="h-4 w-4" /></a>
                <a href="#" aria-label="YouTube" className="p-2 rounded-xl border hover:bg-gray-50"><Youtube className="h-4 w-4" /></a>
              </div>
            </div>
            <div>
              <p className="font-semibold">Newsletter</p>
              <div className="mt-3 flex gap-2">
                <input placeholder="Email address" className="flex-1 rounded-xl border px-4 py-3" />
                <button className="rounded-xl px-4 py-3 font-semibold text-white" style={{ background: THEME.primary }}>Subscribe</button>
              </div>
            </div>
          </div>
          <div className="mt-10 text-xs text-gray-500">© {new Date().getFullYear()} People's Party. {t.footer.rights}</div>
        </div>
      </footer>
    </div>
  );
}
