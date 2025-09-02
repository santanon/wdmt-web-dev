interface Props {
  title: string;
}

export default function Tag({ title }: Props) {
  const titles = title.split(", ");
  return (
    <ul className="flex flex-wrap gap-2 truncate">
      {titles.slice(0, 3).map((title) => (
        <li
          key={title}
          className={`border border-[#B2DDFF] rounded-3xl 
                      text-[#175CD3] bg-[#EFF8FF]
                      px-2`}
        >
          {title}
        </li>
      ))}
      {titles.length > 3 ? (
        <li
          className={`border border-[#EAECF0] rounded-3xl
                        text-[#344054] bg-[#F9FAFB]
                        px-2
                        `}
        >
          +{titles.length - 3}
        </li>
      ) : (
        <></>
      )}
    </ul>
  );
}
