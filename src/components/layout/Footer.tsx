import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import NextLink from "next/link";
import BrandLogo from "./BrandLogo";

// 新增一栏的 5 个链接,顺序跟 messages 的 Solutions namespace(run-clubs / surf-shops / corporate-events / festival-merch / bulk-orders)一一对应
const solutionsLinks = [
  { href: "/solutions/run-clubs" as const, key: "run-clubs" as const },
  { href: "/solutions/surf-shops" as const, key: "surf-shops" as const },
  { href: "/solutions/corporate-events" as const, key: "corporate-events" as const },
  { href: "/solutions/festival-merch" as const, key: "festival-merch" as const },
  { href: "/solutions/bulk-orders" as const, key: "bulk-orders" as const },
  { href: "/solutions/embroidery-artwork" as const, key: "embroidery-artwork" as const },
  { href: "/solutions/sample-approval" as const, key: "sample-approval" as const },
];

export default function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  const solutionsT = useTranslations("Solutions");
  const guidesT = useTranslations("Guides");

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* 5 栏并排要 1024 以上;平板竖屏(768)每栏只有 118px,邮箱那栏放不下会把整页撑宽 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="mb-4 inline-flex" aria-label="NanCrown">
              <BrandLogo className="w-[220px] brightness-0 invert" />
            </Link>

            <p className="text-gray-400 max-w-md leading-relaxed">
              {t("description")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {t("quickLinks")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products"
                  className="hover:text-amber-400 transition-colors"
                >
                  {nav("products")}
                </Link>
              </li>
              <li>
                <Link
                  href="/custom"
                  className="hover:text-amber-400 transition-colors"
                >
                  {nav("custom")}
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-amber-400 transition-colors"
                >
                  {nav("pricing")}
                </Link>
              </li>
              <li>
                <Link
                  href="/start-a-hat-brand"
                  className="hover:text-amber-400 transition-colors"
                >
                  {t("forNewBrands")}
                </Link>
              </li>
              <li>
                <Link
                  href="/choose-a-hat-factory"
                  className="hover:text-amber-400 transition-colors"
                >
                  {guidesT("chooseFactoryName")}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-amber-400 transition-colors"
                >
                  {nav("about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/factory"
                  className="hover:text-amber-400 transition-colors"
                >
                  {t("workshop")}
                </Link>
              </li>
              <li>
                <NextLink
                  href="/blog"
                  prefetch={false}
                  className="hover:text-amber-400 transition-colors"
                >
                  {t("blog")}
                </NextLink>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-amber-400 transition-colors"
                >
                  {nav("contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions(按买家身份分的 4 个落地页,0930 新增) */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {solutionsT("heading")}
            </h3>
            <ul className="space-y-2">
              {solutionsLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-amber-400 transition-colors"
                  >
                    {solutionsT(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {t("contactUs")}
            </h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
                <a
                  href="mailto:info@nancrown.com"
                  className="hover:text-amber-400 transition-colors"
                >
                  info@nancrown.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/message/VOI3UTGWHYFGK1" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">
                  {t("whatsapp")}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                <span>+86 20-31235916</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} NanCrown. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
