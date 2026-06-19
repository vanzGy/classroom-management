import Button, { type ButtonProps } from "@mui/material/Button";
import type { SxProps, Theme } from "@mui/material/styles";

type ButtonStyleType = "primary" | "header" | "danger" | "none";

type CustomButtonProps = ButtonProps & {
  buttonType?: ButtonStyleType;
  to?: string;
  variant?: string;
};

const buttonStyles: Record<ButtonStyleType, SxProps<Theme>> = {
  primary: {
    backgroundColor: "primary.main",
    color: "white",
    "&:hover": {
      backgroundColor: "darkblue",
    },
  },
  header: {
    backgroundColor: "white",
    color: "#006bb3",
    fontSize: "16px",
    fontWeight: 700,
    height: "inherit",
    "&:hover": {
      backgroundColor: "darkgray",
    },
    borderRadius: "0px",
  },
  danger: {
    backgroundColor: "red",
    color: "white",
    "&:hover": {
      backgroundColor: "darkred",
    },
  },
  none: {
    padding:0
  }
};

export default function CustomButton({
  buttonType = "primary",
  sx,
  children,
  variant = "contained",
  ...props
}: CustomButtonProps) {
  return (
    <Button
          variant={variant}
      sx={[
        {
          textTransform: "none",
          padding: "8px 16px",
          borderRadius: "10px",
        },
        buttonStyles[buttonType],
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}

      {...props}
    >
      {children}
    </Button>
  );
}
