import FormHelperText, {
  type FormHelperTextProps,
} from "@mui/material/FormHelperText";

type CustomFormHelperTextProps = FormHelperTextProps & {
  message?: string;
};

const CustomFormHelperText = ({
  message,
  error,
  sx,
  ...props
}: CustomFormHelperTextProps) => {
  if (!message) return null;

  return (
    <FormHelperText
      error={error}
      sx={{
        marginLeft: 0,
        marginTop: "4px",
        fontSize: "0.8rem",
        color: error ? "error.main" : "text.secondary",
        ...sx,
      }}
      {...props}
    >
      {message}
    </FormHelperText>
  );
};

export default CustomFormHelperText;