import CollapseCard from "./collapse-card-logic/collapse-card";
import CollapseCardButton from "./collapse-card-logic/collapse-card-button";
import CollapseCardBody from "./collapse-card-logic/collapse-card-body";
import { ArrowDown2 } from "iconsax-reactjs";
interface Card {
  title: string;
  description: string;
}
function CollapseCard2({ title, description, ...props }: Card) {
  return (
    <div {...props}>
      <CollapseCard>
        <CollapseCardButton>
          {(on) => {
            return (
              <h3 className="h-12 text-start gap-2 cursor-pointer sm:text-lg xs:text-base text-[15px] text-base font-semibold flex items-center justify-between">
                {title}
                <ArrowDown2
                  className={`${on ? "rotate-180" : ""} transition-all duration-300`}
                  size="28"
                  variant="Broken"
                />
              </h3>
            );
          }}
        </CollapseCardButton>
        <CollapseCardBody className="border-b-1 pb-4 text-slate-gray xs:text-base text-sm">
          <p>{description}</p>
        </CollapseCardBody>
      </CollapseCard>
    </div>
  );
}

export default CollapseCard2;
