import { Swiper } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper.css";
import { useRef } from "react";
import type { SwiperRef } from "swiper/react";
import type { SwiperModule, SwiperOptions } from "swiper/types";
import type { ChildrenType, ClassNameType } from "../../types/index";
const defaultBreakpoints = {
  1: {
    slidesPerView: 1,
    spaceBetween: 20,
  },
};
interface Props extends ChildrenType, ClassNameType {
  breakpoints?: {
    [width: number]: SwiperOptions;
  };
  modules?: Array<SwiperModule>;
  onActive?: (val: number) => void;
}
const CustomSwiper = ({
  children,
  className = "w-full h-full overflow-hidden",
  breakpoints = defaultBreakpoints,
  onActive = () => {},
}: Props) => {
  const swiperRef = useRef<SwiperRef>(null);
  return (
    <Swiper
      modules={[Autoplay]}
      ref={swiperRef}
      breakpoints={breakpoints}
      grabCursor
      pagination={{ clickable: true }}
      initialSlide={0}
      className={className}
      autoplay={{
        delay: 5000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      loop={false}
      onSlideChange={(swiper) => onActive(swiper.activeIndex)}
    >
      {children}
    </Swiper>
  );
};

export default CustomSwiper;
