import type { Metadata } from "next";
import { use } from "react";
import { useTranslations, useLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { categoryDefinitions, categoryUi } from "@/lib/category-content";
import RelatedLinks from "@/components/RelatedLinks";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Seo" });
  return pageMetadata({
    locale,
    path: "/custom",
    title: t("customTitle"),
    description: t("customDescription"),
  });
}

// 第二块"装饰工艺/贴牌"分类,单独分组展示(其余分类都归第一块)
const DECORATION_SLUGS = new Set(["embroidered-caps", "patch-hats", "private-label-hats"]);

export default function CustomPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // 同步组件里用 use() 取语言,先 setRequestLocale 再用 useTranslations(静态渲染必需)
  const { locale: routeLocale } = use(params);
  setRequestLocale(routeLocale);
  const t = useTranslations("Custom");
  const tGuides = useTranslations("Guides");
  const locale = useLocale() as Locale;
  const ui = categoryUi[locale] ?? categoryUi.en;
  const styleCategories = categoryDefinitions.filter(
    (cat) => !DECORATION_SLUGS.has(cat.slug)
  );
  const decorationCategories = categoryDefinitions.filter((cat) =>
    DECORATION_SLUGS.has(cat.slug)
  );

  const steps = [
    { num: "01", title: t("step1"), desc: t("step1Desc") },
    { num: "02", title: t("step2"), desc: t("step2Desc") },
    { num: "03", title: t("step3"), desc: t("step3Desc") },
    { num: "04", title: t("step4"), desc: t("step4Desc") },
    { num: "05", title: t("step5"), desc: t("step5Desc") },
    { num: "06", title: t("step6"), desc: t("step6Desc") },
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-gray-900 text-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold">{t("title")}</h1>
          <p className="mt-2 text-gray-400 text-lg">{t("subtitle")}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-600 leading-relaxed">{t("intro")}</p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl font-bold text-amber-500 mb-3">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 我们做的帽型:链到「帽型分类落地页」(/custom/[category]) */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10">
            {ui.browseByStyleHeading}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {styleCategories.map((cat) => {
              const catContent = cat.content[locale] ?? cat.content.en;
              return (
                <Link
                  key={cat.slug}
                  href={`/custom/${cat.slug}`}
                  className="flex items-center justify-center text-center px-4 py-5 bg-gray-50 rounded-xl border border-gray-100 font-medium text-gray-800 hover:bg-amber-50 hover:border-amber-200 hover:text-amber-700 transition-colors"
                >
                  {catContent.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 装饰工艺/贴牌:第二块,链到 embroidered-caps/patch-hats/private-label-hats */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-10">
            {ui.decorationHeading}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {decorationCategories.map((cat) => {
              const catContent = cat.content[locale] ?? cat.content.en;
              return (
                <Link
                  key={cat.slug}
                  href={`/custom/${cat.slug}`}
                  className="flex items-center justify-center text-center px-4 py-5 bg-white rounded-xl border border-gray-100 font-medium text-gray-800 hover:bg-amber-50 hover:border-amber-200 hover:text-amber-700 transition-colors"
                >
                  {catContent.name}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <RelatedLinks includeFitGuide />
      </div>

      {/* CTA */}
      <section className="bg-amber-600 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            {t("getStarted")}
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3.5 text-base font-semibold bg-white text-amber-700 rounded-lg hover:bg-amber-50 transition-colors"
          >
            {t("getStarted")}
          </Link>
          {locale === "en" && <p className="mt-4"><Link className="underline" href="/custom/private-label-hats">Explore low MOQ custom hats for private labels</Link></p>}
          <p className="mt-4">
            <Link
              href="/pricing"
              className="text-amber-100 hover:text-white hover:underline font-medium"
            >
              {tGuides("customToPricing")}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
