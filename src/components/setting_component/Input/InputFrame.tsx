import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  grid?: true;
  noWrap?: true;
}

export default function InputFrame({ children, grid, noWrap }: Props) {
  return (
    <div
      className={`${
        grid
          ? "grid grid-cols-4 max-h-96 overflow-auto border"
          : "flex flex-wrap"
      } items-center gap-x-10 gap-y-5 col-span-2 ${
        noWrap ? "flex-nowrap" : ""
      }`}
    >
      {children}
    </div>
  );
}
