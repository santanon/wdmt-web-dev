interface Props {
  value: string;
}

export default function Label({ value }: Props) {
  return <label className="text-[#344054]">{value}</label>;
}
