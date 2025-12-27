import { ArrowDown2 } from "iconsax-reactjs";
import CollapseCard from "./collapse-card-logic/collapse-card";
import CollapseCardBody from "./collapse-card-logic/collapse-card-body";
import CollapseCardButton from "./collapse-card-logic/collapse-card-button";
interface Props {
  question: string;
  answer: string;
}
function FaqCard({ question, answer }: Props) {
  return (
    <CollapseCard>
      <CollapseCardButton>
        {(isOpen) => {
          return (
            <h5 className="flex items-center gap-4 justify-between bg-white xs:p-4 p-3 mb-2 font-semibold w-full">
              <span className="text-start">{question}</span>
              <div className="bg-yellow sm:h-10 h-8 aspect-square rounded-full flex items-center justify-center">
                <ArrowDown2
                  className={`transition-all ${isOpen ? "rotate-180" : ""}`}
                  size={20}
                  color="white"
                />
              </div>
            </h5>
          );
        }}
      </CollapseCardButton>
      <CollapseCardBody>
        <div className="bg-white p-4">{answer}</div>
      </CollapseCardBody>
    </CollapseCard>
  );
}

export default FaqCard;
