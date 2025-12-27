import SectionLayout from "../components/layouts/SectionLayout";
import SubTitle from "../components/ui/sub-title";
import { useTranslation } from "react-i18next";
import type { ClassNameType } from "../types";
const slides = new Array(10).fill(0);
const images = [
  "/provided-images/image-25.jpeg",
  "/provided-images/image-22.jpeg",
  "/provided-images/image-31.jpeg",
  "/provided-images/image-30.jpeg",
  "/provided-images/engineers.webp",
  "/provided-images/image-24.jpeg",
  "/provided-images/image-11.jpeg",
  "/provided-images/image-32.jpeg",
  "/provided-images/stone.jpg",
  "/provided-images/steel.jpg"
];
function services() {
  return (
    <div className="bg-alice-blue">
      <SectionLayout>
        <div className="grid lg:grid-cols-1 md:grid-cols-2 lg:gap-12 gap-x-5 gap-y-8">
          {slides.map((_, i) => {
            return (
              <Card
                className={i % 2 === 0 ? "" : "lg:flex-row-reverse"}
                i={i}
                key={i}
              />
            );
          })}
        </div>
      </SectionLayout>
    </div>
  );
}

function Card({ i, className = "" }: ClassNameType & { i: number }) {
  const { t } = useTranslation();
  return (
    <div
      className={`flex lg:items-center lg:flex-row flex-col rounded-full lg:h-[300px] ${className}`}
    >
      <div className="lg:rounded-full lg:h-full h-[250px] aspect-square lg:p-3.5 lg:border bg-alice-blue relative z-10">
        <img
          src={images[i]}
          className="lg:rounded-full rounded-t-2xl w-full h-full object-cover"
        />
      </div>
      <div
        className={`flex-1 bg-white h-[75%] flex flex-col justify-center ${i % 2 === 0 ? "lg:rounded-e-full lg:-ms-12 lg:ps-15 lg:pe-4 p-4 rounded-b-2xl" : "rounded-b-2xl lg:rounded-s-full lg:-me-12 lg:ps-15 lg:pe-8 p-4"}`}
      >
        <SubTitle>{t(`services.${i}.title`)}</SubTitle>
        <p className="text-slate-gray">{t(`services.${i}.description`)}</p>
      </div>
    </div>
  );
}

export default services;
