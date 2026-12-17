# JeanCRG: growth and bilingual portfolio roadmap

**Approved direction:** Lead with websites that help existing businesses turn visits into inquiries. Build trust with small deliveries and verifiable client outcomes. Serve clients remotely worldwide; Ibagué is a source of referrals and evidence. Keep AI and custom software available as secondary services.

## First offer to validate

**Buyer hypothesis:** An owner-led service business with existing demand, a weak or missing website, and someone available to respond to inquiries. Start with businesses similar to Tecni Center. Compare warm introductions in Colombia with one reachable remote segment, such as Spanish-speaking service businesses abroad. Choose the next segment from actual conversations; an English site does not itself validate an English-speaking market.

**Offer brief, pending Jean’s approval of the terms:** A mobile-friendly website that explains what the business does and makes it easy to request a quote. Package baseline: one page, one primary inquiry path, and technical SEO basics. Confirm whether copy, images, revisions, domain and hosting costs, Google Business Profile work, and measurement are included or separately priced. The current site displays COP 1,550,000 at the current exchange rate, eight business days after receiving materials and deposit, and 50/50 payment. Decide whether to lock the Colombian package in COP, then define international billing currency, quote validity, payment method, and support hours. Keep the custom estimator distinct from the fixed-scope package; publish no guaranteed rankings, inquiries, or sales.

**First two weeks:** Ask the owners of Tecni Center and La Tertulia for introductions and permission to publish a short attributed quote. Use two 60–90-minute blocks per week to verify and approach five qualified businesses per block, split across the two segments. Lead with one observed issue and offer a short review with three specific improvements. Use appropriate channels and respect local rules and opt-outs; follow up once at most. On a call, confirm the problem, buying authority, timing, and budget; follow up with a one-page proposal covering scope, exclusions, milestones, and payment. Start with a spreadsheet rather than waiting for tracking or a redesign.

Log segment, source, observation, reply, qualified conversation, proposal, and paid deposit. After 20 verified contacts, compare where prospects drop off: few replies → revisit targeting or opener; calls without proposals → revisit qualification or fit; proposals without deposits → review objections, proof, and scope before changing price. Treat this as a directional check, not a conversion forecast. The first paid deposit is the first commercial milestone.

## Design reference: Cangrejo Digital

The reference earns attention with a split hero, a large headline with selective typographic emphasis, a dominant proposal button, and a lower-commitment diagnostic. Case results and a numbered process make the pitch feel concrete. The full-page agency model has more services, navigation, and content than JeanCRG needs at this stage.

Adapt the editorial hierarchy using JeanCRG’s existing navy, gold and bone palette, Newsreader and Schibsted Grotesk type, and original project imagery. Prototype this sequence: outcome and buyer fit → proof → package and process → objections → contact. Use the photo or screenshot to explain a project, and reserve gold for the primary action. Apply Hick’s law to keep one main offer and CTA, proximity to place a relevant case next to the claim, and Fitts’s law to make mobile controls easy to reach without covering content. Keep the CV accessible on its own route. Use the design patterns as reference; create original copy and imagery.

## Spanish and English

Keep existing Spanish URLs, including the Ibagué landing, and publish reviewed English versions under `/en/`. The first bilingual path is home → lead-generation website offer → strongest case → contact. Localize wording, channel, and commercial terms: WhatsApp can lead in Spanish; test email or a call as the English primary action once Jean confirms availability.

The requested automatic adaptation should start as a first-visit suggestion based on the browser’s language preference. IP or country is a weak proxy for language. An explicit URL determines the current page, and a saved manual choice takes precedence over the suggestion. Make **Español / English** visible and keyboard-accessible; link to the equivalent page when it exists. If there is no equivalent, label the destination clearly and link to the available language home. Direct links and discovery must work without JavaScript. No forced automatic redirects. If automatic display is still desired after review, test it separately on an explicit neutral entry without changing the existing indexed Spanish URLs.

Use a self-canonical and correct `lang` per page; add reciprocal `hreflang` only for published equivalents, and update the sitemap. Follow [Google’s multilingual guidance](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) and verify the implementation against [Astro’s i18n docs](https://docs.astro.build/en/guides/internationalization/).

## Execution and handoff

Use [the task checklist](todo.md) as the working queue. Assign one implementer for a bounded task and a separate verifier for browser, SEO, or QA work. A handoff includes only the task, approved inputs, permitted files, acceptance criteria, and evidence location. Design exploration, client permission requests, and lead research can run independently; offer wording and scope must settle before building the sales pages, and routing must settle before localized pages are merged.

Older notes in [strategy-clientes.md](../content/strategy-clientes.md) are historical. This plan supersedes their Ibagué-only focus, Netlify instructions, and outreach cadence. This planning pass changes no production code.
