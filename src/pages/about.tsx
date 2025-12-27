import { useTranslation } from "react-i18next";
import SectionLayout from "../components/layouts/SectionLayout";
import SubTitle from "../components/ui/sub-title";
import Title from "../components/ui/title";
import type { ChildrenType, ClassNameType } from "../types";
const points = new Array(4).fill("");
const sharedClass =
  "xs:text-lg xs:leading-9.5 leading-8 whitespace-pre-line text-slate-gray";
function About() {
  const { t } = useTranslation();
  return (
    <>
      <SectionLayout>
        <Layout
          className="md:flex-row mb-12"
          image="/provided-images/about-us.jpeg"
        >
          <div className="flex flex-col gap-6 relative flex-1">
            <div>
              <SubTitle>{t("about.sub_title")}</SubTitle>
              <Title>{t("about.title")} </Title>
            </div>
            <div className="flex flex-col gap-6">
              <p className="xs:text-lg xs:leading-9.5 leading-8 whitespace-pre-line text-slate-gray">
                {t("about.description")}
              </p>
            </div>
          </div>
        </Layout>
        <Layout
          className="md:flex-row-reverse flex-col"
          image="/provided-images/image-45.jpeg"
        >
          <div className="flex-1">
            <div>
              <SubTitle>{t("why.sub_title")}</SubTitle>
              <Title data-aos="fade-down">{t("why.title")}</Title>
            </div>
            <div className="flex flex-col gap-3 w-full">
              {points.map((_, i) => {
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-1 text-slate-gray ${sharedClass}`}
                  >
                    <div
                      className={`w-1 bg-foreground aspect-square rounded-full`}
                    ></div>
                    {`${t(`why.points.${i}.title`)}`}
                  </div>
                );
              })}
            </div>
          </div>
        </Layout>
      </SectionLayout>
    </>
  );
}

export default About;

export function Layout({
  image,
  children,
  className = "",
}: ChildrenType & ClassNameType & { image: string }) {
  return (
    <div className={`flex items-center gap-12 flex-col ${className}`}>
      <img
        src={image}
        className="rounded-xl object-cover lg:inline-block hidden aspect-300/400 w-[350px]"
      />
      <div className="flex flex-col gap-6 relative flex-1 lg:w-auto w-full">
        {children}
      </div>
    </div>
  );
}
