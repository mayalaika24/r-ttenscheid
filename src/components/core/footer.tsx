import SectionLayout from "../layouts/SectionLayout";
import useLocalTranslation from "../../hooks/useLocalTranslation";
import { Link } from "react-router-dom";
const socialButtons = [
  {
    icon: "/icons/tiktok.svg",
    href: "https://www.tiktok.com/@rttenscheid.gmbh",
    alt: "tiktok",
  },
  {
    icon: "/icons/instagram.svg",
    href: "https://www.instagram.com/ruttenscheidbaukonzeptegmbh/",
    alt: "instagram",
  },
  {
    icon: "/icons/linkedin.svg",
    href: "https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2Ffeed%2F%3Ftrk%3Dsem-ga_campid.17342682713_asid.148803897556_crid.730830873565_kw.linkedin_d.c_tid.kwd-148086543_n.g_mt.e_geo.9196486",
    alt: "linked",
  },
];
function Footer() {
  const { t } = useLocalTranslation();
  return (
    <footer>
      <SectionLayout className="pb-0">
        <div className="flex items-center flex-col gap-6 justify-center">
          <img src="/logo.jpeg" alt="logo" className="w-[300px] rounded-sm" />
          <div className="text-center">
            <h3 className="text-primary md:text-2xl text-xl font-bold">
              {t("footer.title")}
            </h3>
            <span className="md:text-xl text-lg">{t("footer.sub_title")}</span>
          </div>
          <div className="w-full mt-6">
            <div className="dashed-line w-full"></div>
            <div className="w-full py-6 flex md:flex-row flex-col gap-4 items-center justify-between">
              <div className="flex items-center gap-6">
                {socialButtons.map((social, i) => {
                  return (
                    <Link target="_blank" key={i} to={social.href}>
                      <div className="w-6 aspect-square relative">
                        <img
                          src={social.icon}
                          alt={social.alt}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>
              <span className="md:text-sm text-xs">{t("footer.copy")}</span>
            </div>
          </div>
        </div>
      </SectionLayout>
    </footer>
  );
}

export default Footer;
