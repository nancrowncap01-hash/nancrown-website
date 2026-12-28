import { Link } from "@/i18n/navigation";

const briefs = {
  "dad-hats": {
    heading: "What to check on a washed dad hat sample",
    rows: [
      ["Shape", "Try on the finished six-panel cap. Check how low the soft crown sits and whether the brim has the curve you want."],
      ["Wash", "Compare the washed cap with your reference in daylight. Mark where you want fading and where the colour should stay even."],
      ["Contrast", "View the crown, brim and embroidery together after washing. Check whether fine lettering still stands out against the fabric."],
      ["Brim wear", "Mark worn areas on a photo. Point out which rows of stitching should stay intact."],
      ["Your brief", "Send front and side views, the logo width, a wash reference and quantities by style, colour and size."],
    ],
    links: [
      ["/products/two-tone-washed-dad-cap", "See a two-tone design"],
      ["/solutions/sample-approval", "Check a sample before approval"],
      ["/solutions/embroidery-artwork", "Prepare logo artwork"],
    ],
    action: "Send your dad hat brief",
  },
  "cadet-caps": {
    heading: "How to specify a custom cadet cap",
    rows: [
      ["Crown", "Send a side view showing the flat top and straight sides. Mark the crown height from the lower edge to the top seam."],
      ["Fabric", "Choose washed denim or cotton. Include a close-up of the texture and fading you want."],
      ["Lettering", "Mark the finished width of your wordmark. For raw-edge appliqué, show where the outline stitching should sit inside the cut edge."],
      ["Brim", "Specify a clean or worn look in your brief. For a distressed edge, mark where the exposed threads should start and stop."],
      ["Fit", "Check the sample with the back strap adjusted to your target head size. Note any pressure at the sides or gaps at the temples."],
    ],
    links: [
      ["/products/washed-denim-cadet-cap", "See a washed denim design"],
      ["/solutions/cap-size-fit-guide", "Measure for fit"],
      ["/solutions/sample-approval", "Review a sample"],
    ],
    action: "Send your cadet cap brief",
  },
  "private-label-hats": {
    heading: "Plan your first private label order",
    rows: [
      ["Factory", "Guangzhou and Dongguan, China."],
      ["Minimum", "50 per style, colour and size. For two colours in one size, plan for at least 50 of each."],
      ["Sample", "Allow 7–15 days after artwork and material approval. Check the logo, inside label and fit together."],
      ["Bulk", "Normally 25–30 days after you approve the pre-production sample and we receive the agreed payment. Allow extra time for shipping."],
      ["Decoration", "Mark each logo position and its finished width on the artwork."],
      ["Labels", "Specify the woven label, inside taping and hangtag separately. Include placement and wording."],
    ],
    links: [["/factory","See the workshop"],["/blog/check-china-private-label-hat-factory","How to check a factory"],["/blog/hat-moq-per-color-style-size","Check your order split"]],
    action: "Send your private label brief",
  },
  "running-caps": {
    heading: "Choose ventilation for your team cap",
    rows: [
      ["Laser-cut vents", "M0053 is a catalogue design with a perforated band and mesh lining. The image is an AI-generated concept. Confirm the construction and fit on a sample."],
      ["Mesh panels", "For a larger open section, compare a side mesh panel. Mark the areas you want to keep solid for the team crest."],
      ["Sample check", "Review the fit with the rear adjuster set for your runners. Check the logo at actual size against the vent pattern."],
      ["For a quote", "Send the event date, destination, colour and size split, and a drawing of the logo position."],
    ],
    links: [["/products/laser-perforated-running-cap","View the M0053 design"],["/solutions/run-clubs","Plan a club order"],["/blog/custom-running-cap-features","Compare running cap features"]],
    action: "Request a team cap quote",
  },
  "embroidered-caps": {
    heading: "Match your logo to the stitch",
    rows: [
      ["Fine lettering", "Choose flat embroidery for a small wordmark. B0048 is a soft, unstructured cotton twill cap with flat embroidery on the side and brim."],
      ["Raised lettering", "For 3D puff embroidery, the narrowest part of each raised stroke should be at least 2 mm wide at finished size, except at pointed stroke tips. Check finer details separately for flat stitching."],
      ["Sample check", "Compare thread colours with the fabric and inspect the lettering across seams. Check the position on the cap from the front and side."],
      ["For a quote", "Send the cap style, logo file, width, position, thread colours and quantity by colour and size."],
    ],
    links: [["/products/side-script-embroidered-cap","View B0048"],["/solutions/embroidery-artwork","Prepare embroidery artwork"],["/blog/hat-logo-embroidery-vs-patches","Compare patches and stitches"]],
    action: "Discuss your embroidered logo",
  },
};

export default function OrderBrief({ slug }: { slug: string }) {
  if (!Object.prototype.hasOwnProperty.call(briefs, slug)) return null;
  const brief = briefs[slug as keyof typeof briefs];
  return (
    <section aria-labelledby="order-brief" className="mx-auto max-w-4xl px-5 pb-12">
      <h2 id="order-brief" className="text-2xl font-bold text-gray-900">{brief.heading}</h2>
      <table className="mt-5 w-full text-left text-sm leading-relaxed text-gray-700">
        <tbody>{brief.rows.map(([key, value]) => (
          <tr key={key} className="border-b border-gray-200 align-top">
            <th scope="row" className="w-1/4 bg-stone-50 p-3 font-semibold">{key}</th>
            <td className="p-3">{value}</td>
          </tr>
        ))}</tbody>
      </table>
      <div className="mt-5 flex flex-wrap gap-4 text-sm">
        {brief.links.map(([url, text]) => <Link key={url} href={url} className="text-amber-800 underline underline-offset-4">{text}</Link>)}
      </div>
    </section>
  );
}

export function quoteLabel(slug: string) {
  return briefs[slug as keyof typeof briefs]?.action;
}
