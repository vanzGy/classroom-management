import { Box, Typography } from "@mui/material";
import CustomButton from "../../components/CustomButton";
import { NavLink, useNavigate } from "react-router";
import ContentBox from "../../components/ContentBox";
import EmptyBox from "../../components/EmptyBox";

export default function TeachersPage() {
  const navigate = useNavigate();

  const handleCreateTeacher = () => {
    navigate("/teacher/create");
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
      <Typography variant="h3">Teachers</Typography>
      <CustomButton onClick={()=>handleCreateTeacher()}>Add Teacher</CustomButton>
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
            There is no existing teachers yet.
          </Typography>
          <CustomButton component={NavLink} onClick={()=>handleCreateTeacher()}>Add Teacher</CustomButton>
        </EmptyBox>
      </ContentBox>
    </Box>
  );
}