import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { EcosystemDisclaimer } from "@/components/ecosystem-detail";
import { asset } from "@/lib/civic-data";
import { SITE_NAME, siteUrl } from "@/lib/site-config";
import { ARCHITECTURES, ECOSYSTEM_CAPTURED, MUNICIPALITIES, OUT_OF_SCOPE } from "@/lib/wyoming-ecosystem";

const canonical = siteUrl("hub/wyoming/architecture/");
const description = "The publishing formats Wyoming governments use for agendas, minutes, and packets, as recorded in this catalog.";

export const metadata: Metadata = {
  title: "Wyoming Publishing Formats",
  description,
  alternates: { canonical },
  openGraph: { type: "website", url: canonical, siteName: SITE_NAME, title: "One state, many ways to publish a meeting", description },
};

export default function WyomingArchitecturePage() {
  return (
    <main className="gov-hub-main">
      <nav className="gov-breadcrumb" aria-label="Breadcrumb">
        <a href={asset("")}>Civic Cheyenne</a><span aria-hidden="true">/</span>
        <a href={asset("hub/wyoming/")}>Wyoming</a><span aria-hidden="true">/</span>
        <span>Publishing formats</span>
      </nav>
      <section className="gov-page-hero eco-hero" aria-labelledby="eco-arch-page-title">
        <div>
          <p className="gov-kicker"><span className="gov-kicker-dot" /> PUBLISHING FORMATS</p>
          <h1 id="eco-arch-page-title">One state, many ways to publish a meeting.</h1>
          <p>Wyoming governments do not publish in one place or one format. One city posts an events table with video, the next posts a packet file, the next is listed by its clerk on a web page, and some have no confirmed posting site at all. This page records the formats this catalog has confirmed, so a reader knows what kind of public record to expect from each government.</p>
        </div>
      </section>

      <section className="eco-principle-grid" aria-label="What this catalog records">
        <article>
          <h2>What is recorded</h2>
          <p>The government, its published site, its clerk or city contact, and the format its agendas, minutes, and packets appear in.</p>
        </article>
        <article>
          <h2>What is not claimed</h2>
          <p>An agenda is a proposal, not a decision. A listing here is not a claim about who holds an office, and a missing site is not a missing government.</p>
        </article>
        <article>
          <h2>Quoted or left out</h2>
          <p>Statements in this catalog rest on published documents. Anything that cannot be quoted from a published document is left out.</p>
        </article>
      </section>

      {ARCHITECTURES.map((profile) => (
        <section key={profile.id} className="eco-arch-block" id={profile.id}>
          <h2>{profile.name}</h2>
          <p>{profile.summary}</p>
          <p className="eco-arch-count">{MUNICIPALITIES.filter((place) => place.architectureId === profile.id).length} municipalities publish in this format{profile.id === "county-site-unobserved" ? " · it is also the format recorded for every county" : ""}.</p>
        </section>
      ))}

      <section className="eco-scope" aria-labelledby="eco-arch-scope-title">
        <h2 id="eco-arch-scope-title">Boundaries of this catalog</h2>
        <ul>{OUT_OF_SCOPE.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <EcosystemDisclaimer />
      <p className="eco-captured">Catalog captured {ECOSYSTEM_CAPTURED}. <a href={asset("hub/wyoming/")}>Back to the map <ArrowUpRight size={12} aria-hidden="true" /></a></p>
    </main>
  );
}
