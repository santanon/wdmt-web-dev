import React from "react";

interface Props {
  fixed?: true;
  children: React.ReactNode;
}

export default function ButtonRightFrame({ children, fixed }: Props) {
  return (
    <div
      className={`col-span-2 flex gap-5 justify-end items-center
            ${
              fixed
                ? `fixed bottom-0 right-0 -z-0
                   w-full py-10 pr-6
                   bg-[#D0D0D0]`
                : ``
            }`}
    >
      {children}
    </div>
  );
}
