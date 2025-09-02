import React from "react";

interface Props {
  children: React.ReactNode;
  tableSectionOverflow?: true;
  className?: string;
}

export default function Container({
  children,
  tableSectionOverflow,
  className,
}: Props) {
  return (
    <div
      className={
        className
          ? className
          : tableSectionOverflow
          ? `max-h-96 
          overflow-auto overscroll-auto 
          col-span-2 
          border`
          : ""
      }
    >
      {children}
    </div>
  );
}
