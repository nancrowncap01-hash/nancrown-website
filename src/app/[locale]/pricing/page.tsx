import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { guides } from "@/lib/guide-content";
import { pageMetadata } from "@/lib/seo";
import GuidePage from "@/components/guide/GuidePage";
import { GuideJsonLd } from "@/components/seo/GuideJsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import RelatedGuides from "@/components/RelatedGuides";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = guides.pricing[locale as Locale] ?? guides.pricing.en;

  return pageMetadata({
    locale,
    path: "/pricing",
    title: content.metaTitle,
    description: content.metaDescription,
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = guides.pricing[locale as Locale] ?? guides.pricing.en;

  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tGuides = await getTranslations({ locale, namespace: "Guides" });

  return (
    <>
      <GuideJsonLd
        locale={locale}
        path="/pricing"
        pageName={tNav("pricing")}
        homeLabel={tNav("home")}
        headline={content.h1}
        description={content.lead}
        faq={content.faq}
        // 取正文写明的最晚日期(价格 10-09 生效、10-11 补说明、样品政策 10-17 复核);改价或改样品政策时这里一起改
        dateModified="2026-10-17"
      />
      <GuidePage
        content={content}
        homeLabel={tNav("home")}
        breadcrumbLabel={tNav("pricing")}
        crossLink={{ href: "/start-a-hat-brand", label: tGuides("pricingToBrand") }}
      >
        {locale === "en" && <p className="my-5 text-center"><Link className="underline" href="/blog/hat-moq-per-color-style-size">Low MOQ custom hats — plan quantities by colour and size</Link></p>}
        <RelatedGuides locale={locale} sitePath="/pricing" />
      </GuidePage>
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <RelatedLinks slugs={["bucket-hats", "5-panel-caps", "private-label-hats", "patch-hats"]} includeFitGuide />
      </div>
    </>
  );
}
