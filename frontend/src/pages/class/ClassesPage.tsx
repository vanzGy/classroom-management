import { Box, Typography } from "@mui/material";
import CustomButton from "../../components/CustomButton";
import { NavLink, useNavigate } from "react-router";
import ContentBox from "../../components/ContentBox";
import EmptyBox from "../../components/EmptyBox";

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

      <ContentBox
        sx={{
          backgroundColor: "white",
          minHeight: "600px",
          alignItems: "center",
          justifyContent: "center",
          display: "flex",
        }}
      >
        <EmptyBox>
          <Typography sx={{ fontStyle: "strong" }}>
            There is no existing classes yet.
          </Typography>
          <CustomButton component={NavLink} onClick={()=>handleCreateClass()}>Add Classes</CustomButton>
        </EmptyBox>
      </ContentBox>
    </Box>
  );
}
