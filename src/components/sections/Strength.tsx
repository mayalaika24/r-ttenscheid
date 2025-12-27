import SectionLayout from "../layouts/SectionLayout";
import Title from "../ui/title";
import SubTitle from "../ui/sub-title";
import useLocalTranslation from "../../hooks/useLocalTranslation";
const points = new Array(4).fill("");
function Strength() {
  const { t } = useLocalTranslation();
  return (
    <SectionLayout className="flex lg:items-center lg:flex-row flex-col md:gap-20 gap-10">
      <div className="flex flex-col flex-1 gap-6">
        <div>
          <SubTitle>{t("strength.sub_title")}</SubTitle>
          <Title>{t("strength.title")}</Title>
        </div>
        <div className="flex flex-col gap-6">
          {points.map((_, i) => {
            return (
              <div key={i} className="flex min-h-[50px] gap-4">
                <div className="min-h-full w-1 bg-black"></div>
                <div className="text-slate-gray py-2">
                  <h3 className="font-semibold">{`${t(`strength.points.${i}.title`)}`}</h3>
                  <p>{`${t(`strength.points.${i}.description`)}`}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* <img src="/images/digging.svg" className="aspect-484/536 sm:w-[465px] mx-auto xs:w-[350px] w-[275px] block" alt="qlc application" /> */}
    </SectionLayout>
  );
}

export default Strength;
