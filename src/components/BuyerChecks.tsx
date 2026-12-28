import Image from "next/image";
import { Link } from "@/i18n/navigation";

type Brief = {
  heading: string;
  rows: [string, string][];
  href: string;
  action: string;
  photo?: [string, string];
};

const splits: Record<string, Brief> = {
  en: {
    heading: "Can I split 100 to 300 caps across colours and styles?",
    rows: [
      ["100 caps", "One style and size, 50 navy and 50 black. Both colours count towards the 100-piece tier for that style. Three colours would require at least 150 caps."],
      ["200 caps", "Four styles with 50 caps each, one colour and size per style. Each style is priced at 50 pieces."],
      ["300 caps", "Two styles with 150 caps each. For each style, you could order 100 in one colour and 50 in another, all in one size. Each style is priced at 150 pieces."],
    ],
    href: "/pricing", action: "Check which cap specifications the price table covers",
  },
  es: {
    heading: "¿Cómo repartir de 100 a 300 gorras entre colores y modelos?",
    rows: [
      ["100 gorras", "Un modelo y una talla, 50 azul marino y 50 negras. Se aplica el tramo de 100 unidades. Para tres colores hacen falta al menos 150 gorras."],
      ["200 gorras", "Cuatro modelos de 50 unidades, cada uno en un solo color y una sola talla. El precio se calcula por separado para cada modelo de 50."],
      ["300 gorras", "Dos modelos de 150 unidades cada uno. En cada modelo, 100 de un color y 50 de otro, en una sola talla. Se aplica el tramo de 150 unidades a cada modelo."],
    ],
    href: "/pricing", action: "Ver a qué tipo de gorra se aplican los precios publicados",
  },
  de: {
    heading: "Wie lassen sich 100 bis 300 Caps auf Farben und Modelle verteilen?",
    rows: [
      ["100 Caps", "Ein Modell in einer Größe, 50 in Marineblau und 50 in Schwarz. Zusammen erreichen sie die Preisstaffel ab 100 Stück. Für drei Farben brauchen Sie mindestens 150 Caps."],
      ["200 Caps", "Vier Modelle zu je 50 Stück in jeweils einer Farbe und Größe. Der Preis wird für jedes Modell auf Basis von 50 Stück berechnet."],
      ["300 Caps", "Zwei Modelle zu je 150 Stück. Pro Modell sind zum Beispiel 100 in einer Farbe und 50 in einer zweiten Farbe möglich, jeweils in einer Größe. Kalkuliert wird mit 150 Stück pro Modell."],
    ],
    href: "/pricing", action: "Für welche Ausführung gilt die Preistabelle?",
  },
};

const checks: Record<string, Brief> = {
  "running-caps": {
    heading: "Choose a starting design for 50 to 100 running caps",
    rows: [
      ["Mesh crown · M0054", "Use the mesh-top design if you want open panels above the head. Mark a solid area for the team crest and check the rear cord with the cap on."],
      ["Soft brim · M0007", "Use the soft-brim design for a plain front logo. Ask for a sample in your chosen fabric and check the brim shape after folding."],
      ["Sample review", "These are catalogue references. Record the finished weight, fit and logo dimensions on the physical sample. Photos alone cannot tell you how quickly a fabric dries."],
    ],
    href: "/products/mesh-top-trail-running-cap", action: "Review the M0054 panel layout",
  },
  "run-clubs": {
    heading: "A sample brief for a 200-cap club order",
    rows: [
      ["Count by size", "For one style, try 100 navy and 100 white. If each colour needs two sizes, a split of 50 per size meets the minimum for each combination."],
      ["Map the logos", "Send a front view for the club crest and a side view for the sponsor. Mark the finished widths and keep the smallest lettering clear of mesh and seams."],
      ["Test the fit", "Have a runner try each size with the rear adjuster set comfortably. Check the brim sightline and note any rubbing at the sweatband. Include your event date and destination in the enquiry."],
    ],
    href: "/contact?category=running-caps&use=run-club", action: "Start a club enquiry",
  },
  "about": {
    heading: "Which steps take place in our Guangzhou cap workshop?",
    rows: [
      ["In Guangzhou", "Our team makes the patterns, cuts the fabric, sews the panels, shapes the caps and packs the order. NanCrown also has a factory in Dongguan."],
      ["Decoration and finishing", "We coordinate and check embroidery, printing and washing. For a repeat order, identify the approved sample and mark any changes to the artwork or thread colours."],
    ],
    photo: ["sewing", "Cap panels being sewn in the workshop"],
    href: "/factory", action: "Watch the workshop footage filmed in 2023",
  },
  "bulk-orders": {
    heading: "What to check for 1,000 to 2,000 embroidered caps per style",
    rows: [
      ["Fabric", "Give each style a reference number. Pair the approved colour swatch with that number and specify which panels must match."],
      ["Embroidery", "Record the finished width and distance from the brim seam on the approved sample. Compare the first pieces in each colour against those measurements."],
      ["Final inspection", "NanCrown inspects each batch before shipment. Include your size breakdown and any required checks in the enquiry so the inspection scope can be agreed in advance."],
    ],
    photo: ["fabric-inspection", "Fabric inspection in the cap workshop"],
    href: "/solutions/sample-approval", action: "See what each sample confirms",
  },
  "corporate-events": {
    heading: "How to brief a factory for 2,000 event caps",
    rows: [
      ["One design or several?", "List the quantity for each logo version. For example, 1,500 attendee caps and 500 staff caps may need different artwork. Ask for a separate cost breakdown for each version."],
      ["Approval", "Name one reviewer for the event logo. Send the artwork at finished size and mark where the sponsor name should sit on the cap."],
      ["Event planning", "Give the venue postcode and the date the caps need to be on site. Ask for production and transit times separately before committing to an event schedule."],
    ],
    href: "/solutions/bulk-orders", action: "Review the checks for a bulk order",
  },
};

export default function BuyerChecks({ page, locale }: { page: string; locale: string }) {
  const brief = page === "private-label-hats" ? splits[locale] : locale === "en" ? checks[page] : undefined;
  if (!brief) return null;
  return (
    <section aria-labelledby="buyer-checks" className="mx-auto max-w-4xl px-5 py-10">
      <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
        {brief.photo && <Image src={`/images/factory/workshop-${brief.photo[0]}.jpg`} width={960} height={540} alt={brief.photo[1]} className="h-auto w-full" />}
        <div className="p-5 sm:p-8">
          <h2 id="buyer-checks" className="text-2xl font-bold text-gray-900">{brief.heading}</h2>
          <dl className="my-5 divide-y divide-stone-200">
            {brief.rows.map(([title, text]) => (
              <div key={title} className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-semibold text-gray-900">{title}</dt>
                <dd className="leading-relaxed text-gray-700">{text}</dd>
              </div>
            ))}
          </dl>
          <Link href={brief.href} className="font-semibold text-amber-800 underline underline-offset-4">{brief.action}</Link>
        </div>
      </div>
    </section>
  );
}
