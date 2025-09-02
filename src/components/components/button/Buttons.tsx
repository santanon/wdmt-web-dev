import Button from "@mui/material/Button";

type ButtonsProps = {
  text: string;
  disabled?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  onClick: () => void;
};

export default function Buttons({
  text,
  disabled,
  startIcon,
  endIcon,
  onClick,
}: ButtonsProps) {
  const btnClick = () => {
    onClick();
  };

  return (
    <>
      <Button
        className={`w-full text-white font-prompt font-normal text-base leading-6 ${
          disabled ? "bg-slate-200" : "bg-cyan-900"
        }`}
        variant="contained"
        onClick={btnClick}
        startIcon={startIcon}
        endIcon={endIcon}
        disabled={disabled}
      >
        {text ?? ""}
      </Button>
    </>
  );
}
