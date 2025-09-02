import { BackDropT } from "interfaces/setting_type/utilType";

export default function Backdrop({ onCancel, children }: BackDropT) {
  return (
    <div
      className={`fixed z-[2]
                top-0 left-0
                bg-black/50
                h-full w-full
                flex justify-center items-center

                
  `}
      onClick={onCancel}
    >
      {children}
    </div>
  );
}
