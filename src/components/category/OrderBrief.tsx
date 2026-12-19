import { Link } from "@/i18n/navigation";

const briefs = {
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
