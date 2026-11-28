import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { BadgeDollarSign, Clock, Fan, Phone, ShieldCheck, Wrench } from "lucide-react";
import { MobileNav, NavLinks, Reveal, StickyHeader } from "../components/interaction";
import { company, services } from "../data/site";
import bookService from "../public/images/book-service.png";
import aboutLivingRoom from "../public/images/about-living-room.webp";
import aboutAircon from "../public/images/about-aircon.webp";
import hero from "../public/images/hero.png";
import valuesLivingRoom from "../public/images/values-living-room.webp";
import logo from "../public/images/logo.png";

const features = [
  { title: "90-day warranty", description: "Aircon servicing backed by a 90-day warranty.", icon: ShieldCheck },
  { title: "Experienced technicians", description: "Over 15 years of aircon servicing and installation experience.", icon: Wrench },
  { title: "Open daily", description: company.hours, icon: Clock },
  { title: "Upfront pricing", description: "Get a clear quote with zero hidden costs.", icon: BadgeDollarSign },
];

function Logo() {
  return <Link className="logo" href="/" aria-label="Airconman SG home"><Image src={logo} alt="" width={54} height={54} />{company.name}</Link>;
}

function Photo({ src, alt, sizes, preload = false }: { src: StaticImageData; alt: string; sizes: string; preload?: boolean }) {
  return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} />;
}

export default function HomePage() {
  return <>
    <a className="skip" href="#main-content">Skip to content</a>
    <StickyHeader>
      <Logo />
      <nav className="desktop-nav items-center" aria-label="Main navigation"><NavLinks /><a className="pill dark" href="#contact">Get a Quote</a></nav>
      <MobileNav />
    </StickyHeader>

    <main id="main-content">
      <section className="shell hero" aria-labelledby="hero-heading">
        <Reveal className="intro-grid">
          <h1 id="hero-heading">{company.headline}</h1>
          <div>
            <p>{company.description}</p>
            <a className="pill primary" href="#services">Explore Aircon Services</a>
          </div>
        </Reveal>
        <Reveal className="hero-frame">
          <div className="hero-photo"><Photo src={hero} alt="Technician servicing a wall-mounted split air conditioner" sizes="92vw" preload /></div>
          <div className="hero-tags"><span>Islandwide service</span><span>90-day warranty</span><span>Zero hidden costs</span></div>
          <div className="experience"><strong>{company.experience}</strong> years of experience</div>
        </Reveal>
      </section>

      <section className="shell section" id="about" aria-labelledby="about-heading">
        <Reveal className="intro-grid">
          <h2 id="about-heading">Aircon care across Singapore</h2>
          <p>From Bukit Batok to Upper Cross Street and across Singapore, Airconman SG services, repairs and installs aircon systems for homes and businesses.</p>
        </Reveal>
        <div className="proof">
          <Reveal className="proof-team photo"><Photo src={aboutLivingRoom} alt="Apartment living room overlooking the city" sizes="(min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw" /></Reveal>
          <Reveal className="metric metric-warranty" delay={0.07}><strong>{company.warranty}</strong><p>Service warranty</p></Reveal>
          <Reveal className="metric metric-rating" delay={0.12}><strong>{company.rating}★</strong><p>Across {company.reviewCount} Google reviews</p></Reveal>
          <Reveal className="proof-tech photo" delay={0.15}><Photo src={aboutAircon} alt="Outdoor air-conditioning unit mounted on a wall" sizes="(min-width: 1024px) 26vw, (min-width: 768px) 46vw, 92vw" /></Reveal>
        </div>
      </section>

      <section className="shell section" id="services" aria-labelledby="services-heading">
        <Reveal className="section-top">
          <h2 id="services-heading">Aircon servicing and installation</h2>
          <Link className="pill primary" href="/services">View All Services</Link>
        </Reveal>
        <div className="services-grid">
          {services.map((service, index) => <Reveal key={service.slug} delay={index * 0.07}>
            <Link className="service-card" href={`/services/${service.slug}`}>
              <div className="service-media">
                <Photo src={service.image} alt="" sizes="(min-width: 1200px) 23vw, (min-width: 768px) 46vw, 92vw" />
                <div className="service-copy"><h3>{service.title}</h3><p>{service.summary}</p></div>
              </div>
              <span className="round service-icon"><Fan size={21} aria-hidden="true" /></span>
            </Link>
          </Reveal>)}
        </div>
      </section>

      <section className="shell section values-grid" aria-labelledby="values-heading">
        <Reveal className="value-intro"><h2 id="values-heading">What to expect from Airconman SG</h2></Reveal>
        <Reveal className="value-photo photo"><Photo src={valuesLivingRoom} alt="Living room with a sofa, large window and indoor plants" sizes="(min-width: 1024px) 38vw, 92vw" /></Reveal>
        <ul className="features">
          {features.map(({ title, description, icon: Icon }, index) => <li className={`feature-slot feature-${index + 1}`} key={title}>
            <Reveal className="feature" delay={index * 0.04}>
              <span className="round"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{description}</p>
            </Reveal>
          </li>)}
        </ul>
      </section>

      <section className="shell section" id="testimonials" aria-labelledby="review-heading">
        <Reveal className="section-top"><h2 id="review-heading">What customers say</h2></Reveal>
        <Reveal className="review-panel">
          <p className="review-rating">{company.rating}★ across {company.reviewCount} Google reviews</p>
          <blockquote><p>“{company.review}”</p></blockquote>
          <p className="review-source">Google review</p>
        </Reveal>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-heading">
        <Reveal className="shell cta">
          <div className="cta-image"><Photo src={bookService} alt="" sizes="(min-width: 768px) 37vw, 69vw" /></div>
          <div className="cta-copy">
            <h2 id="contact-heading">Book an aircon service</h2>
            <p>{company.hours}</p>
            <a className="pill dark call" href={`tel:${company.phone.e164}`}>Call {company.phone.display}<span className="round"><Phone size={18} aria-hidden="true" /></span></a>
          </div>
        </Reveal>
      </section>
    </main>

    <footer>
      <div className="shell">
        <Reveal className="footer-grid">
          <div className="footer-brand"><Logo /><p>{company.address}</p><p>Islandwide service, including Bukit Batok</p></div>
          <nav aria-label="Footer navigation"><NavLinks /></nav>
          <nav aria-label="Footer services">{services.map(service => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}</nav>
        </Reveal>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {company.name}</span></div>
      </div>
    </footer>
  </>;
}
