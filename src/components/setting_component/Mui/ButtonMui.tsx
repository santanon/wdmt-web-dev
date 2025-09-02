import Button, { ButtonProps } from "@mui/material/Button";

interface Props {
    buttonProps: ButtonProps;
    children: string;
}

export default function ButtonMui({ buttonProps, children }: Props) {
    return <Button {...buttonProps}>{children}</Button>;
}
