import React from "react";

interface Props {
  title: string;
  scrollToElem?: React.RefObject<HTMLDivElement>;
  scrollToDivElem?: React.RefObject<HTMLDivElement>;
}

export default function Divider({
  title,
  scrollToElem,
  scrollToDivElem,
}: Props) {
  return (
    <div
      className="flex col-span-2 items-center text-[#344054] -z-10"
      ref={
        scrollToElem
          ? scrollToElem
          : scrollToDivElem
          ? scrollToDivElem
          : undefined
      }
    >
      <div className="h-[1px] opacity-25 bg-[#212529] w-24"></div>
      <h1 className={`${title == "" ? "" : "px-5"} whitespace-nowrap `}>
        {title}
      </h1>
      <div className="h-[1px] opacity-25 bg-[#212529] w-full"></div>
    </div>
  );
}
