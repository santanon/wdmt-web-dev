import Backdrop from "../Backdrop";
import Button from "../Button/Button";
import { MouseEvent, ReactNode } from "react";
import ButtonRightFrame from "../Button/ฺButtonRightFrame";
import Divider from "../Table/Divider";

interface Props {
  children: ReactNode;
  active: boolean;
  onCancel: () => void;
  title: string;
  onConfirm: () => void;
}

export default function PopUpFrame({
  children,
  active,
  onCancel,
  title,
  onConfirm,
}: Props) {
  const handleStopPropagation = (e: MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <>
      {active ? (
        <Backdrop onCancel={onCancel}>
          <div
            className={`grid grid-rows-[auto_1fr_auto]
                  bg-white
                  rounded-md
                  w-[974px] h-[389px]
                  px-[40px] py-[30px]
                
    `}
            onClick={handleStopPropagation}
          >
            <div className="col-span-2">
              <h2>{title}</h2>
              <Divider title="" />
            </div>
            <div
              className={`col-span-2
                    grid grid-cols-3 gap-20
                    items-center
                    
          `}
            >
              {children}
            </div>
            <ButtonRightFrame>
              <Button name="ยืนยัน" onClick={onConfirm} />
              <Button name="ยกเลิก" onClick={onCancel} />
            </ButtonRightFrame>
          </div>
        </Backdrop>
      ) : (
        <></>
      )}
    </>
  );
}
