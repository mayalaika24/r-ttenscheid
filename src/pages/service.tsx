import SectionLayout from "../components/layouts/SectionLayout";
import SubTitle from "../components/ui/sub-title";
import useLocalTranslation from "../hooks/useLocalTranslation";
import { useParams } from "react-router-dom";
export default function Page() {
  const { t } = useLocalTranslation();
  const { id } = useParams();
  const numberId = Number(id) - 1;
  return (
    <SectionLayout>
      <div className="flex lg:flex-row flex-col items-center justify-between gap-20">
        <div className="flex-1">
          <SubTitle className="md:text-xl text-lg">
            {t(`services.${numberId}.title`)}
          </SubTitle>
          <p className="text-lg mt-6">
            {t(`services.${numberId}.description`)}
          </p>
        </div>
        <img
          className="lg:w-[400px] md:w-[500px] w-[80%] aspect-400/300 relative object-cover block rounded-lg"
          src={t(`services.${numberId}.image`)}
          alt={t(`services.${numberId}.title`)}
        />
      </div>
    </SectionLayout>
  );
}
