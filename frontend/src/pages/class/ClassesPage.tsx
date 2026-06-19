import { Box, Typography } from "@mui/material";
import CustomButton from "../../components/CustomButton";
import { NavLink, useNavigate } from "react-router";

export default function ClassesPage() {
  const navigate = useNavigate();

  const handleCreateClass = () => {
    navigate("/class/create");
  };
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateRows: "40px 1fr",
        rowGap: 3,
        height: "inherit",
      }}
    >
      <Box sx={{
        display:"flex",
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems: "center"
      }}>
      <Typography variant="h3">Classes</Typography>
      <CustomButton>Add Class</CustomButton>
      </Box>

      <Box
        sx={{
          backgroundColor: "white",
          minHeight: "600px",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography sx={{ fontStyle: "strong" }}>
            There is no existing classes yet.
          </Typography>
          <CustomButton component={NavLink} onClick={()=>handleCreateClass()}>Add Classes</CustomButton>
        </Box>
      </Box>
    </Box>
  );
}
