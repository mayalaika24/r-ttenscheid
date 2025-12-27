import Button from "../ui/button";
import { More } from "iconsax-reactjs";
import { Link } from "react-router-dom";
import useLocalTranslation from "../../hooks/useLocalTranslation";
interface Data {
  data: {
    id: number;
    title: string;
    description: string;
  };
}
function ServiceCard({ data }: Data) {
  const { t } = useLocalTranslation();
  return (
    <div className="w-full h-full flex flex-col">
      <div className="text-white flex-1 flex flex-col bg-[rgba(255,255,255,0.25)] shadow-card relative w-[90%] min-h-[250px] mx-auto p-6 rounded-xl">
        <h4 className="font-semibold sm:text-lg min-h-12">{data.title}</h4>
        <div className="flex-1">
          <p className="my-4 line-clamp-2 sm:text-base text-[15px]">
            {data.description}
          </p>
        </div>
        <Button
          as={Link}
          href={`/services/${data.id}`}
          className="w-max"
          size="sm"
        >
          {t("read_more")}
          <More size="25" color="#FFF" variant="Broken" />
        </Button>
      </div>
    </div>
  );
}

export default ServiceCard;
