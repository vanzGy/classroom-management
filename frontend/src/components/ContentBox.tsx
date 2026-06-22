import { Box, type BoxProps } from "@mui/material";

type ContentBoxProps = BoxProps & {
  children: React.ReactNode;
};

const ContentBox = ({ children, sx, ...props }: ContentBoxProps) => {
  return (
    <Box
      sx={{
        backgroundColor: "white",
        minHeight: "400px",
        padding: "20px 20px 20px 20px",
        borderRadius: "20px",
        overflow: "auto",
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default ContentBox;
