import SectionLayout from "../components/layouts/SectionLayout";
import Title from "../components/ui/title";
import SubTitle from "../components/ui/sub-title";
import { useTranslation } from "react-i18next";
import Card from "../components/cards/card";
const points = new Array(9).fill("");
const images = [
  "/provided-images/image-22.jpeg",
  "/provided-images/image-46.jpeg",
  "/provided-images/image-27.jpeg",
  "/provided-images/image-25.jpeg",
  "/provided-images/image-21.jpeg",
  "/provided-images/image-28.jpeg",
  "/provided-images/image-40.jpeg",
  "/provided-images/image-38.jpeg",
  "/provided-images/image-24.jpeg",
];
function Philosophy() {
  const { t } = useTranslation();
  return (
    <SectionLayout>
      <div>
        <SubTitle>{t("philosophy.sub_title")}</SubTitle>
        <Title>{t("philosophy.title")}</Title>
      </div>
      <p className="sm:text-lg text-slate-gray text-justify">
        {t("philosophy.description")}
      </p>
      <div className="flex flex-col lg:gap-8 sm:gap-6 gap-5">
        {points.map((_, i) => {
          return (
            <Card
              key={i}
              theme={i % 2 === 0 ? "blue" : "default"}
              image={images[i]}
              title={t(`philosophy.${i}.title`)}
              description={t(`philosophy.${i}.description`)}
            />
          );
        })}
      </div>
    </SectionLayout>
  );
}

export default Philosophy;
