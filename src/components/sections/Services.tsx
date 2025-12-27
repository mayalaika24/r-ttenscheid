import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper.css";
import { useRef, useState } from "react";
import type { SwiperRef } from "swiper/react";
import ServiceCard from "../cards/service-card";
import SectionLayout from "../layouts/SectionLayout";
import Title from "../ui/title";
import SubTitle from "../ui/sub-title";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ChildrenType } from "../../types";
import useLocalTranslation from "../../hooks/useLocalTranslation";
interface ButtonType extends ChildrenType {
  onClick: VoidFunction;
  position: "left" | "right";
  disabled?: boolean;
}
const breakpoints = {
  1: {
    slidesPerView: 1,
    spaceBetween: 20,
  },
  900: {
    slidesPerView: 2,
    spaceBetween: 10,
  },
};

const slides = new Array(8).fill(0);

const Services = () => {
  const [_, setActiveSlide] = useState(0);
  const { t } = useLocalTranslation();
  const swiperRef = useRef<SwiperRef>(null);

  const handlePrev = () => swiperRef.current?.swiper.slidePrev();
  const handleNext = () => swiperRef.current?.swiper.slideNext();

  return (
    <div className="bg-foreground py-10 relative">
      <SectionLayout>
        <div className="flex lg:flex-row flex-col">
          <div className="lg:w-[320px] lg:ps-0 ps-7 mb-5">
            <SubTitle className="text-white" theme="white">
              {t("services.sub_title")}
            </SubTitle>
            <Title className="text-white">{t("services.title")}</Title>
          </div>
          <div className="relative lg:w-[calc(100%-320px)]">
            <Swiper
              ref={swiperRef}
              breakpoints={breakpoints}
              grabCursor
              pagination={{ clickable: true }}
              initialSlide={0}
              onSlideChange={(swiper) => setActiveSlide(swiper.activeIndex)}
              className="w-full"
            >
              {slides.map((_, index) => (
                <SwiperSlide className="h-full" key={index}>
                  <div className="w-full h-full">
                    <ServiceCard
                      data={{
                        id: index + 1,
                        title: t(`services.${index}.title`),
                        description: t(`services.${index}.description`),
                      }}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <Button position="left" onClick={handlePrev}>
              <ChevronLeft className="sm:w-5 sm:h-5 w-3 h-3" />
            </Button>
            <Button position="right" onClick={handleNext}>
              <ChevronRight className="sm:w-5 sm:h-5 w-3 h-3" />
            </Button>
          </div>
        </div>
      </SectionLayout>
    </div>
  );
};

function Button({ onClick, children, position, disabled = false }: ButtonType) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`absolute disabled:bg-white/10 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition-all backdrop-blur-md ${position === "left" ? "left-0" : "right-0"}`}
    >
      {children}
    </button>
  );
}

export default Services;
