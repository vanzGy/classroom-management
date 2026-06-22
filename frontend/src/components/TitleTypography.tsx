import Typography, { type TypographyProps } from "@mui/material/Typography";

const TitleTypography = ({ children, sx, ...props }: TypographyProps) => {
  return (
    <Typography
      sx={{
        fontFamily: "Sans-serif",
        fontWeight: "bold",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Typography>
  );
};

export default TitleTypography;
