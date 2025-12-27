import { useTranslation } from "react-i18next";
import SectionLayout from "../components/layouts/SectionLayout";
import DynamicIcon from "../components/ui/dynamic-icon";
import SubTitle from "../components/ui/sub-title";
import useLocalTranslation from "../hooks/useLocalTranslation";
import FreeMap from "../components/sections/Map";
const commonClass =
  "text-slate-gray flex items-center gap-1 sm:text-base text-sm";
const containerClass =
  "bg-alice-blue md:px-10 px-6 py-6 rounded-xl xl:col-span-4 lg:col-span-5 col-span-12";
const headerClass = "font-bold text-lg text-black";
function ContactUs() {
  const { t } = useLocalTranslation();
  return (
    <SectionLayout>
      <div className="grid grid-cols-12 gap-6">
        <TextForm />
        <div className={containerClass}>
          <div className="mb-5">
            <SubTitle>{t("contact_us.our_team")}</SubTitle>
          </div>
          <div className="grid md:grid-cols-1 gap-6 flex-1">
            <div className="flex flex-col gap-2">
              <h3 className={headerClass}>
                {t("contact_us.managing_director")}
              </h3>
              <p className="text-slate-gray">Dipl.-Ing. Moh Alturky</p>
              <p>
                <a
                  href="mailto:alhabbal@ruttenscheid-bau.de"
                  className={commonClass}
                >
                  <DynamicIcon name="Message" color="var(--primary)" />
                  moh@ruttenscheid-bau.de
                </a>
              </p>
              <p>
                <a href="tel:+4920184851066" className={commonClass}>
                  <DynamicIcon name="CallCalling" color="var(--primary)" />
                  +49 201 84 8510 66
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/491607901911"
                  target="_blank"
                  className={commonClass}
                >
                  <DynamicIcon name="Whatsapp" color="var(--primary)" />
                  +49 160 790 19 11
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className={headerClass}>
                {t("contact_us.office_management")}
              </h3>
              <p className="text-slate-gray">Bayan Sadiah</p>
              <p>
                <a
                  href="mailto:B.sadiah@ruttenscheid-bau.de"
                  className={commonClass}
                >
                  <DynamicIcon name="Message" color="var(--primary)" />
                  B.sadiah@ruttenscheid-bau.de
                </a>
              </p>
              <p>
                <a href="tel:+4920184851065" className={commonClass}>
                  <DynamicIcon name="CallCalling" color="var(--primary)" />
                  +49 201 84 8510 65
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className={headerClass}>{t("contact_us.site_manager")}</h3>
              <p className="text-slate-gray">B.Sc. Abdalelah Alhabbal</p>
              <p>
                <a
                  href="mailto:alhabbal@ruttenscheid-bau.de"
                  className={commonClass}
                >
                  <DynamicIcon name="Message" color="var(--primary)" />
                  alhabbal@ruttenscheid-bau.de
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/4917632064215"
                  target="_blank"
                  className={commonClass}
                >
                  <DynamicIcon name="Whatsapp" color="var(--primary)" />
                  +49 176 32064215
                </a>
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className={headerClass}>
                {t("contact_us.site_manager_architect")}
              </h3>
              <p className="text-slate-gray">Burak Bostanci</p>
              <p>
                <a
                  href="mailto:b.bostanci@ruttenscheid-bau.de"
                  className={commonClass}
                >
                  <DynamicIcon name="Message" color="var(--primary)" />
                  b.bostanci@ruttenscheid-bau.de
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/4917661271450"
                  target="_blank"
                  className={commonClass}
                >
                  <DynamicIcon name="Whatsapp" color="var(--primary)" />
                  +49 176 61271450
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <div className="xl:col-span-8 lg:col-span-7 col-span-12">
          <FreeMap />
        </div>
        <Work />
      </div>
    </SectionLayout>
  );
}

function TextForm() {
  const { t } = useTranslation();
  return (
    <div className="bg-alice-blue p-6 rounded-xl xl:col-span-8 lg:col-span-7 col-span-12 flex flex-col gap-6">
      <SubTitle className="">{t("contact_us")}</SubTitle>
      <form
        action="https://formspree.io/f/xblpyyon"
        method="POST"
        className="flex flex-col gap-4 flex-1"
      >
        <label>
          {t("email")}
          <input
            placeholder={t("email_placeholder")}
            className="w-full bg-white h-12 rounded-xl p-2 focus:outline-0 focus:shadow-2xs"
            type="email"
            name="email"
          />
        </label>
        <label className="flex-1 flex flex-col">
          {t("message")}
          <textarea
            placeholder={t("message_placeholder")}
            className="w-full md:flex-1 h-40 bg-white rounded-xl p-2 focus:outline-0 focus:shadow-2xs resize-none"
            name="message"
          ></textarea>
        </label>
        <button
          className="bg-primary w-40 h-12 overflow-hidden rounded-3xl text-white block mx-auto relative group"
          type="submit"
        >
          <span className="relative z-2 group-hover:text-primary group-hover:font-600">
            {t("send")}
          </span>
          <div className="w-full h-full absolute bg-white rounded-full group-hover:left-0 -left-full top-0 transition-all"></div>
        </button>
      </form>
    </div>
  );
}

function Work() {
  const { t } = useLocalTranslation();
  return (
    <div className={containerClass}>
      <SubTitle className="mb-5">{t("availability")}</SubTitle>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h3 className={headerClass}>{t("location")}</h3>
          <p className={`${commonClass} text-slate-gray`}>
            <DynamicIcon name="Location" color="var(--primary)" />
            Münchener Str. 100A <br/> 45145 Essen
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={headerClass}>{t("days")}</h3>
          <p className={`${commonClass} text-slate-gray`}>
            <DynamicIcon name="Calendar1" color="var(--primary)" />
            {t("days_details")}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className={headerClass}>{t("times")}</h3>
          <p className={`${commonClass} text-slate-gray`}>
            <DynamicIcon name="Timer1" color="var(--primary)" />
            {t("times_details")}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
