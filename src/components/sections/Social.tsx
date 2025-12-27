import useLocalTranslation from "../../hooks/useLocalTranslation";
function Social() {
  const { t } = useLocalTranslation();
  return (
    <div className="w-full lg:aspect-1200/350 md:aspect-1200/400 sm:aspect-1200/600 aspect-1200/800 relative">
      <div className="flex flex-col items-center justify-center gap-4 p-4 text-center text-white w-full h-full bg-black/50 absolute">
        <h3 className="md:text-3xl text-2xl font-bold">{t("social.title")}</h3>
        <p className="md:text-2xl">{t("social.sub_title")}</p>
      </div>
      <img
        src="/provided-images/engineers.webp"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default Social;
