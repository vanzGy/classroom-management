import { Box, type BoxProps } from "@mui/material";

type EmptyBoxProps = BoxProps & {
  children: React.ReactNode;
};

const EmptyBox = ({ children, sx, ...props }: EmptyBoxProps) => {
  return (
    <Box
      sx={{
        alignItems: "center",
        justifyContent: "space-between",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        ...sx,
      }}
      {...props}
    >
      {children}
    </Box>
  );
};

export default EmptyBox;
