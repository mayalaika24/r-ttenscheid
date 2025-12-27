import Title from "../ui/title";
import CollapseCard from "../cards/collapse-card";
import SectionLayout from "../layouts/SectionLayout";
import SubTitle from "../ui/sub-title";
import useLocalTranslation from "../../hooks/useLocalTranslation";
const cards = new Array(8).fill("");
function Faq() {
  const { t } = useLocalTranslation();
  return (
    <div id="faq" className="bg-alice-blue">
      <SectionLayout>
        <div>
          <SubTitle>{t("faq.sub_title")}</SubTitle>
          <Title>{t("faq.title")}</Title>
        </div>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-x-12 gap-y-8">
          {cards.map((_, i) => {
            return (
              <CollapseCard
                key={i}
                title={`${t(`faq.points.${i}.title`)}`}
                description={`${t(`faq.points.${i}.description`)}`}
              />
            );
          })}
        </div>
      </SectionLayout>
    </div>
  );
}

export default Faq;
