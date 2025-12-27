import SectionLayout from "../layouts/SectionLayout";
import DynamicIcon from "../ui/dynamic-icon";
import SubTitle from "../ui/sub-title";
import useLocalTranslation from "../../hooks/useLocalTranslation";
function ContactUs() {
  const { t } = useLocalTranslation();
  return (
    <SectionLayout id="contact-us">
      <div className="bg-alice-blue md:px-10 px-6 py-6 rounded-4xl">
        <div className="mb-5">
          <SubTitle>{t("contact_us.our_team")}</SubTitle>
        </div>
        <div className="grid md:grid-cols-2 gap-6 flex-1">
          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg text-black">
              {t("contact_us.managing_director")}
            </h3>
            <p className="text-slate-gray">Dipl.-Ing. Moh Alturky</p>
            <p>
              <a
                href="tel:+4920184851066"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="CallCalling" color="var(--primary)" />
                +49 201 84 8510 66
              </a>
            </p>
            <p>
              <a
                href="https://wa.me/491607901911"
                target="_blank"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="Whatsapp" color="var(--primary)" />
                +49 160 790 19 11
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg text-black">
              {t("contact_us.office_management")}
            </h3>
            <p className="text-slate-gray">Bayan Sadiah</p>
            <p>
              <a
                href="mailto:B.sadiah@ruttenscheid-bau.de"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="Message" color="var(--primary)" />
                B.sadiah@ruttenscheid-bau.de
              </a>
            </p>
            <p>
              <a
                href="tel:+4920184851065"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="CallCalling" color="var(--primary)" />
                +49 201 84 8510 65
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg text-black">
              {t("contact_us.site_manager")}
            </h3>
            <p className="text-slate-gray">B.Sc. Abdalelah Alhabbal</p>
            <p>
              <a
                href="mailto:alhabbal@ruttenscheid-bau.de"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="Message" color="var(--primary)" />
                alhabbal@ruttenscheid-bau.de
              </a>
            </p>
            <p>
              <a
                href="https://wa.me/4917632064215"
                target="_blank"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="Whatsapp" color="var(--primary)" />
                +49 176 32064215
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-bold text-lg text-black">
              {t("contact_us.site_manager_architect")}
            </h3>
            <p className="text-slate-gray">Burak Bostanci</p>
            <p>
              <a
                href="mailto:b.bostanci@ruttenscheid-bau.de"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="Message" color="var(--primary)" />
                b.bostanci@ruttenscheid-bau.de
              </a>
            </p>
            <p>
              <a
                href="https://wa.me/4917661271450"
                target="_blank"
                className="text-slate-gray flex items-center gap-1"
              >
                <DynamicIcon name="Whatsapp" color="var(--primary)" />
                +49 176 61271450
              </a>
            </p>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}

export default ContactUs;
