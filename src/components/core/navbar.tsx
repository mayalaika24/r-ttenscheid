"use client";
import { Link } from "react-router-dom";
import routes from "../../data/routes.json";
import { Global, HamburgerMenu } from "iconsax-reactjs";
import { useState } from "react";
import { useSidebar } from "../../contexts/useSidebar";
import { useLocation } from "react-router-dom";
import useLocalTranslation from "../../hooks/useLocalTranslation";
const languages = [
  {
    value: "en",
    label: "En",
  },
  {
    value: "de",
    label: "De",
  },
];
const buttonClass = "w-8 aspect-square rounded-full";
function Navbar() {
  const { openSidebar } = useSidebar();
  const { t, currentLanguage, changeLanguage } = useLocalTranslation();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const { pathname } = useLocation();
  const handleToggleLanguage = (language: string) => {
    changeLanguage(language);
    setIsOpen(false);
  };
  return (
    <nav className="fixed flex flex-col shadow-sm z-10000 w-screen border-b-input h-nav-height top-0 bg-white">
      <div className="sm:h-10 h-12 px-4 text-center font-montserrat-alternates bg-foreground text-white flex items-center justify-center sm:text-sm text-xs uppercase">
        <h1>{t("welcome")}</h1>
      </div>
      <div className="flex-1 flex items-center sm:px-6 mx-auto max-w-7xl w-full px-4 2xl:px-0 px-4 md:justify-between justify-between xl:gap-20 lg:gap-10 gap-5">
        <Link to={"/"}>
          <img
            src={"/logo.jpeg"}
            className="w-[37px] h-10 rounded-xs"
            alt="logo"
          />
        </Link>
        <div className="flex items-center gap-12">
          <div className="md:flex hidden items-center lg:gap-10 gap-6 flex-1">
            {routes.map((route, i) => {
              return (
                <Link
                  className={`${pathname === route.path ? "text-primary font-semibold" : ""} transition-all hover:text-primary hover:font-semibold hover:text-lg`}
                  to={route.path}
                  key={i}
                >
                  {t(`routes.${route.title}`)}
                </Link>
              );
            })}
          </div>
          <button className="md:hidden block" onClick={openSidebar}>
            <HamburgerMenu size={35} color="var(--primary)" />
          </button>
          <div className="w-max rounded-full relative md:block hidden z-10">
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className={`z-10 bg-white relative border-2 border-primary flex items-center justify-center ${buttonClass}`}
            >
              <Global color="var(--primary)" size={22} />
            </button>
            {languages.map((language, i) => {
              return (
                <button
                  onClick={() => handleToggleLanguage(language.value)}
                  style={{
                    top: isOpen
                      ? `calc(100% + ${i == 0 ? "4px" : "0px"} + ${i * 40}px + ${i * 2}px)`
                      : 0,
                  }}
                  className={`transition-all text-sm duration-200 absolute ${buttonClass} ${currentLanguage === language.value ? "bg-primary text-white" : "border-2 border-primary text-primary bg-white"}`}
                  key={language.value}
                >
                  {language.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
