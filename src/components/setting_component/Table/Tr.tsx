interface Props {
  children: React.ReactNode;
  type: "tbody" | "thead";
  id?: string;
  refObject?: React.RefObject<HTMLTableRowElement>;
  onClick?: (e: React.MouseEvent<HTMLTableRowElement>) => void;
  dataLayer?: number;
  checkedBg?: number[];
  hidden?: boolean;
}

export default function Tr({
  children,
  type,
  id,
  refObject,
  onClick,
  dataLayer,
  checkedBg,
  hidden,
}: Props) {
  return (
    <tr
      className={`border border-[#EAECF0]
                  box-border
                  transition-all ease-in-out
                hover:bg-[#F9FAFB] ${
                  checkedBg && checkedBg.includes(Number(id))
                    ? "bg-[#007FA4]/30"
                    : ""
                } ${onClick ? `cursor-pointer` : ``} ${
        type == "thead"
          ? " bg-[#F9FAFB] h-[35.87px] whitespace-nowrap sticky -top-[1px] "
          : type == "tbody"
          ? `h-[66.213px] break-all`
          : ""
      }
      ${hidden ? `hidden` : ""}
      `}
      id={id}
      ref={refObject}
      onClick={onClick ? onClick : undefined}
      data-active="false"
      data-layer={dataLayer}
    >
      {children}
    </tr>
  );
}
