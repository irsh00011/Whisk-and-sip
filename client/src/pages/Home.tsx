import { useState } from "react";
import { ArrowDown, CalendarDays, Clock3, Facebook, Instagram, MapPin, Menu, MessageCircle, Navigation, Phone, Utensils, X } from "lucide-react";

const images = {
  logo: "/images/logo-reference.png",
  hero: "/images/whisk-sip-storefront-enhanced.png",
  mural: "/images/whisk-sip-mural.jpg",
  interiorOne: "/images/whisk-sip-interior-1.jpg",
  interiorTwo: "/images/whisk-sip-interior-2.webp",
  foodOne: "/images/whisk-sip-food-editorial-1.jpg",
  foodTwo: "/images/whisk-sip-food-editorial-2.jpg",
  karupatti: "/images/karupatti.jpg",
  juice: "/images/juice-scene.png",
};

const links = {
  phone: "tel:+919962330408",
  whatsapp: "https://wa.me/919962330408?text=Hi%20Whisk%20%26%20Sip%20Cafe%2C%20I%27d%20like%20to%20book%20a%20table.",
  map: "https://www.google.com/maps/search/?api=1&query=Whisk%20%26%20Sip%20Cafe%20Thoraipakkam",
  instagram: "https://www.instagram.com/whiskandsip25/",
  facebook: "https://www.facebook.com/whiskandsip25/",
};

const nav = [
  { label: "Home", id: "top" },
  { label: "Food", id: "food" },
  { label: "Restaurant", id: "restaurant" },
  { label: "About us", id: "about" },
  { label: "Contact", id: "contact" },
];

function ButtonLink({ href, children, dark = false, icon }: { href: string; children: React.ReactNode; dark?: boolean; icon?: React.ReactNode }) {
  return <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition duration-200 active:scale-[.97] ${dark ? "bg-black text-white hover:bg-accent hover:text-black" : "bg-accent text-black hover:bg-white"}`}>{children}{icon}</a>;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.2em] text-[#a17c10]"><span className="h-px w-8 bg-current" />{children}</p>;
}

function PhotoCard({ src, alt, label }: { src: string; alt: string; label: string }) {
  return <figure className="group overflow-hidden rounded-[2px] bg-white yellow-frame"><div className="aspect-[4/3] overflow-hidden bg-[#f4efe6] p-2"><img src={src} alt={alt} className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]" /></div><figcaption className="bg-white px-5 py-4 text-sm font-bold tracking-tight">{label}</figcaption></figure>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <div className="min-h-screen bg-background text-foreground">
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-black/65 text-white backdrop-blur-lg"><div className="container flex h-[72px] items-center justify-between gap-4"><a href="#top" className="flex items-center gap-3" aria-label="Whisk & Sip Cafe home"><span className="flex h-10 w-12 items-center justify-center overflow-hidden rounded-sm bg-white"><img src={images.logo} alt="Whisk & Sip Cafe logo" className="h-[235%] w-full max-w-none object-cover object-center" /></span><span className="font-sans text-base font-bold tracking-tight sm:text-lg">Whisk & Sip</span></a><nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">{nav.map((item) => <a key={item.id} href={`#${item.id}`} className="text-sm font-semibold text-white/80 transition hover:text-accent">{item.label}</a>)}</nav><div className="hidden sm:block"><ButtonLink href={links.whatsapp} icon={<MessageCircle size={16} />}>Book a table</ButtonLink></div><button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button></div>{menuOpen && <div className="border-t border-white/15 bg-black px-5 py-3 md:hidden">{nav.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)} className="block border-b border-white/10 py-3 text-sm font-semibold text-white/90">{item.label}</a>)}</div>}</header>

    <main id="top">
      <section className="relative flex min-h-[720px] items-end overflow-hidden bg-black text-white sm:min-h-[820px]"><img src={images.hero} alt="Whisk & Sip Cafe storefront at night" className="absolute inset-0 h-full w-full object-cover object-center opacity-80" /><div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20" /><div className="relative z-10 container pb-20 pt-36 sm:pb-24"><div className="max-w-2xl"><p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-accent">Whisk & Sip Cafe · Thoraipakkam</p><h1 className="max-w-xl font-sans text-5xl font-bold leading-[.95] tracking-[-.04em] sm:text-7xl">Welcome to your brighter table.</h1><p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">Coffee, comfort food, and good company — open 24 hours on OMR.</p><div className="mt-8 flex flex-wrap gap-3"><ButtonLink href={links.whatsapp} icon={<CalendarDays size={17} />}>Book your dining</ButtonLink><a href="#food" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/35 px-5 text-sm font-bold hover:border-accent hover:text-accent">See the food <ArrowDown size={16} /></a></div><div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold text-white/70"><span className="inline-flex items-center gap-2"><Clock3 size={16} /> Open 24 hours</span><span className="inline-flex items-center gap-2"><MapPin size={16} /> OMR · Chennai</span></div></div></div></section>

      <section id="food" className="bg-white py-24"><div className="container"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><SectionLabel>Food at Whisk & Sip</SectionLabel><h2 className="max-w-xl font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Good food, easy moments.</h2></div><p className="max-w-sm text-black/55">A few favourites to make your visit delicious.</p></div><div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><PhotoCard src={images.foodOne} alt="Buns and iced coffee at Whisk & Sip" label="Buns & iced coffee" /><PhotoCard src={images.foodTwo} alt="Kunafa and karupatti coffee" label="Kunafa & karupatti coffee" /><PhotoCard src={images.karupatti} alt="Karupatti coffee at Whisk & Sip" label="Karupatti coffee" /><PhotoCard src={images.juice} alt="Fresh juice at Whisk & Sip Cafe" label="Fresh juices & shakes" /></div><div className="mt-10 text-center"><ButtonLink href={links.whatsapp} icon={<Utensils size={16} />}>Ask for the full menu</ButtonLink></div></div></section>

      <section id="restaurant" className="bg-[#f4efe6] py-24"><div className="container"><SectionLabel>Our restaurant</SectionLabel><div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-end"><div><h2 className="font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">A relaxed place to stay awhile.</h2><ul className="mt-6 space-y-3 text-lg leading-relaxed text-black/65"><li>• Comfortable wooden tables</li><li>• Colourful walls and creative corners</li><li>• Space for friends, families, and events</li><li>• A warm table at any hour</li></ul></div><div className="grid gap-5 sm:grid-cols-2"><PhotoCard src={images.interiorOne} alt="Whisk & Sip Cafe wooden dining interior" label="The dining room" /><PhotoCard src={images.interiorTwo} alt="Whisk & Sip Cafe interior with mural walls" label="The café atmosphere" /></div></div></div></section>

      <section id="about" className="bg-white py-24"><div className="container grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center"><div className="overflow-hidden rounded-[2px] bg-white yellow-frame"><div className="aspect-[4/3] overflow-hidden bg-[#f4efe6] p-2"><img src={images.mural} alt="Pink floral mural inside Whisk & Sip Cafe" className="h-full w-full object-cover object-center" /></div></div><div className="max-w-xl"><SectionLabel>About us</SectionLabel><h2 className="font-sans text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Come as you are. Leave a little brighter.</h2><ul className="mt-6 space-y-3 text-lg leading-relaxed text-black/65"><li>• A 24/7 art-and-dine café on OMR</li><li>• Coffee, comfort food, and celebrations</li><li>• A creative corner for all ages</li><li>• Opposite AKDR Golf Village, Thoraipakkam</li></ul><div className="mt-8 flex flex-wrap gap-3"><ButtonLink href={links.facebook} dark icon={<Facebook size={16} />}>Find us on Facebook</ButtonLink><a href={links.instagram} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 px-5 text-sm font-bold hover:bg-black hover:text-white"><Instagram size={16} /> Instagram</a></div></div></div></section>

      <section id="contact" className="bg-accent py-20"><div className="container grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center"><div><SectionLabel>Contact</SectionLabel><h2 className="font-sans text-4xl font-bold leading-tight tracking-tight sm:text-6xl">Your table is waiting.</h2><p className="mt-5 max-w-lg text-lg leading-relaxed text-black/65">3/452 G1, Rajiv Gandhi Salai, Mettukuppam, Thoraipakkam, Chennai 600097.</p><div className="mt-8 flex flex-wrap gap-3"><ButtonLink href={links.map} icon={<Navigation size={16} />}>Get directions</ButtonLink><a href={links.phone} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/20 bg-white px-5 text-sm font-bold"><Phone size={16} /> +91 99623 30408</a></div></div><div className="bg-white p-8 premium-shadow"><p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#a17c10]">Open every day</p><div className="mt-6 space-y-4 text-sm font-bold"><a href={links.whatsapp} className="flex items-center gap-3 hover:underline"><MessageCircle size={19} /> WhatsApp for bookings</a><a href={links.facebook} className="flex items-center gap-3 hover:underline"><Facebook size={19} /> Facebook</a><a href={links.instagram} className="flex items-center gap-3 hover:underline"><Instagram size={19} /> @whiskandsip25</a></div></div></div></section>
    </main>

    <footer className="bg-black py-8 text-white"><div className="container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><span className="flex h-9 w-11 items-center justify-center overflow-hidden bg-white"><img src={images.logo} alt="" className="h-[235%] w-full max-w-none object-cover object-center" /></span><span className="font-sans text-base font-bold">Whisk & Sip Cafe</span></div><div className="flex flex-wrap gap-4 text-sm font-semibold text-white/65"><a href={links.phone}>Call</a><a href={links.whatsapp}>WhatsApp</a><a href={links.facebook}>Facebook</a><span className="text-white/35">© {new Date().getFullYear()}</span></div></div></footer>
    <div className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-2 rounded-full bg-black p-2 text-white shadow-2xl sm:hidden"><a href={links.phone} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white/10 text-xs font-bold"><Phone size={15} /> Call</a><a href={links.whatsapp} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-accent text-xs font-bold text-black"><MessageCircle size={15} /> WhatsApp</a><a href="#food" className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white/10 text-xs font-bold"><Utensils size={15} /> Food</a></div>
  </div>;
}
