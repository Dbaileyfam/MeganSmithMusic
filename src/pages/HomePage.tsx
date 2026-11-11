import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/megan-hero.jpg";
import { bio, identity, partitionShows, quickFacts, site, spotifyEmbed, streamingLinks } from "@/content/site";
import { routes } from "@/lib/routes";
import { fadeUp } from "@/lib/motion";
import { usePageTitle } from "@/lib/usePageTitle";
import { SocialLinks } from "@/components/SocialLinks";
import { ShowGrid } from "@/components/ShowCard";

const quickLinks = [
  { to: routes.media, label: "Media" },
  { to: routes.shows, label: "Shows" },
  { to: "/#about", label: "About" },
  { to: routes.epk, label: "EPK" },
  { to: routes.contact, label: "Contact" },
];

export function HomePage() {
  usePageTitle("Home");
  const { upcoming } = partitionShows();

  return (
    <div>
      <section className="grid bg-ms-teal md:grid-cols-2 md:items-stretch">
        <div className="bg-[#eceae6] md:order-2">
          <img
            src={hero}
            alt="Megan Smith in a teal dress, holding a vintage microphone"
            width={1024}
            height={682}
            className="aspect-[3/2] w-full object-cover object-[center_22%] md:aspect-auto md:h-full"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-12 md:px-10 md:py-14 lg:px-16">
          <motion.p
            className="ms-script text-4xl text-ms-gold"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {site.artist}
          </motion.p>
          <motion.h1
            className="ms-display mt-3 text-5xl uppercase text-ms-cream sm:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block">Megan</span>
            <span className="block">Smith</span>
          </motion.h1>
          <motion.p
            className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-ms-gold"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.1 }}
          >
            {identity.genres.join("  ·  ")}
          </motion.p>
          <motion.div
            className="ms-ornament mt-5 w-24"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.12 }}
          />
          <motion.p
            className="mt-5 max-w-md font-display text-xl italic leading-snug text-ms-cream/90 sm:text-2xl"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.14 }}
          >
            {bio.short}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.18 }}
          >
            <Link to={routes.media} className="ms-btn-primary">
              Listen now
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link to={routes.contact} className="ms-btn-ghost">
              Book a show
            </Link>
          </motion.div>
          <motion.div
            className="mt-6 md:hidden"
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.22 }}
          >
            <SocialLinks />
          </motion.div>
        </div>
      </section>

      <nav className="border-y border-[#c9a56a]/40 bg-ms-paper text-ms-ink" aria-label="Sections">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-stretch justify-center">
          {quickLinks.map((link, index) => (
            <li key={link.label} className="flex items-center">
              {index > 0 ? <span className="hidden h-4 w-px bg-ms-ink/20 sm:block" aria-hidden /> : null}
              <Link
                to={link.to}
                className="px-4 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition hover:text-[#8a5a28] sm:px-6"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className="px-4 py-14 md:py-16">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-ms-gold">Listen</p>
          <div className="mt-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#c9a56a] sm:w-16" aria-hidden />
            <h2 className="ms-script text-5xl text-ms-cream sm:text-6xl">{spotifyEmbed.title}</h2>
            <span className="h-px w-10 bg-[#c9a56a] sm:w-16" aria-hidden />
          </div>
          <iframe
            className="mt-8 w-full"
            title={`${spotifyEmbed.title} on Spotify`}
            src={spotifyEmbed.src}
            height={152}
            style={{ border: 0 }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {streamingLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="ms-btn-ghost">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {upcoming.length > 0 ? (
        <section className="scroll-mt-24 border-t border-[#c9a56a]/30 px-4 py-12 md:py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="ms-section-heading">Upcoming shows</h2>
            <div className="mt-8">
              <ShowGrid items={upcoming} maps={false} />
            </div>
          </div>
        </section>
      ) : null}

      <section id="about" className="scroll-mt-24 border-t border-[#c9a56a]/30 px-4 py-12 md:py-14">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <motion.div {...fadeUp}>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-ms-gold">The artist</p>
            <h2 className="ms-section-heading mt-2">{identity.headline}</h2>
            {bio.long.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="mt-4 text-sm leading-relaxed text-ms-cream-muted md:text-base">
                {paragraph}
              </p>
            ))}
            <Link to={routes.shows} className="ms-btn-primary mt-6">
              {identity.cta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>

          <motion.div className="ms-card p-5" {...fadeUp} transition={{ delay: 0.08 }}>
            <div className="relative z-10">
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ms-gold">
                Quick facts
              </h3>
              <ul className="mt-4 space-y-3">
                {quickFacts.map((fact) => (
                  <li key={fact.label} className="border-b border-[#c9a56a]/25 pb-3 last:border-0 last:pb-0">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ms-blush">
                      {fact.label}
                    </p>
                    <p className="mt-0.5 text-sm text-ms-cream">{fact.value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
