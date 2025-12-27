import CustomSwiper from "../sliders/CustomSwiper";
import { SwiperSlide } from "swiper/react";
import Button from "../ui/button";
import { useState } from "react";
import useLocalTranslation from "../../hooks/useLocalTranslation";
const slides = [
  "/provided-images/image-29.jpeg",
  "/provided-images/image-19.jpeg",
  "/provided-images/image-2.avif",
  "/provided-images/image-3.jpeg",
  "/provided-images/image-5.jpeg",
  "/provided-images/image-6.jpeg",
  "/provided-images/image-7.jpeg",
  "/provided-images/image-8.jpeg",
  "/provided-images/image-9.jpeg",
  "/provided-images/image-38.jpeg",
];
function Hero() {
  const { t } = useLocalTranslation();
  const [active, setActive] = useState(0);
  return (
    <div className="relative w-full h-[calc(100vh-var(--nav-height))] max-h-[900px]">
      <div className="absolute bottom-0 h-10 z-100 w-full flex items-center justify-center gap-2">
        {slides.map((_, i) => {
          return (
            <div
              key={i}
              className={`${`w-2 rounded-full aspect-square bg-primary ${active === i ? "opacity-100" : "opacity-50 shadow-2xl"}`}`}
            ></div>
          );
        })}
      </div>
      <CustomSwiper onActive={(el) => setActive(el)} modules={[]}>
        {slides.map((slide, i) => {
          return (
            <SwiperSlide className="relative h-full w-full " key={i}>
              <div className="w-full h-full absolute text-white bg-[rgba(0,0,0,0.35)] z-1000  p-10 flex flex-col xl:gap-12 gap-8 items-center justify-center">
                <h2 className="xl:text-4xl md:text-3xl text-xl text-center font-semibold xl:leading-14 capitalize max-w-7xl">
                  {t("hero.description")}
                </h2>
                <Button className="w-max">
                  <a
                    className="w-full h-full"
                    href="https://wa.me/491607901911"
                    target="_blank"
                  >
                    {t("hero.button")}
                  </a>
                </Button>
              </div>
              <img
                className="object-cover w-full h-full"
                alt={`slide-${i + 1}`}
                src={slide}
              />
            </SwiperSlide>
          );
        })}
      </CustomSwiper>
    </div>
  );
}

export default Hero;
