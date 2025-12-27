import { useSidebar } from "../../contexts/useSidebar";
import routes from "../../data/routes.json";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Button from "../ui/button";
import { LanguageSquare } from "iconsax-reactjs";
import useLocalTranslation from "../../hooks/useLocalTranslation";
function Bottom() {
  const { t, changeLanguage, currentLanguage } = useLocalTranslation();
  const { pathname } = useLocation();
  const { isOpen, closeSidebar } = useSidebar();
  useEffect(() => {
    if (pathname) {
      closeSidebar();
    }
  }, [pathname]);
  return (
    <>
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed bg-[rgba(0,0,0,0.75)] w-full h-screen z-10000 top-0"
        ></div>
      )}
      <div
        className={`
        fixed z-10000 w-full p-8 transition-all bg-[rgba(255,255,255,.5)] backdrop-blur-2xl border-t-2 border-t-gray rounded-t-4xl
        ${isOpen ? "bottom-0" : "-bottom-full"}
        `}
      >
        <div className="flex flex-col gap-6">
          {routes.map((route, i) => {
            return (
              <Link
                key={i}
                to={`${route.path}`}
                className={`text-xl font-semibold hover:text-primary ${pathname === route.path ? "text-primary" : ""}`}
              >
                {t(`routes.${route.title}`)}
              </Link>
            );
          })}
        </div>
        <Button
          onClick={() => {
            changeLanguage(currentLanguage === "de" ? "en" : "de");
            closeSidebar();
          }}
          className="mt-4 gap-4"
          size="sm"
        >
          {t("switch_lang")}
          <LanguageSquare size={20} color="white" />
        </Button>
      </div>
    </>
  );
}

export default Bottom;
