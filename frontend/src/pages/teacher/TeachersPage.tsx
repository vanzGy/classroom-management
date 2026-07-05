import { Box, Button, Typography } from "@mui/material";
import CustomButton from "../../components/CustomButton";
import { NavLink, useNavigate } from "react-router";
import ContentBox from "../../components/ContentBox";
import EmptyBox from "../../components/EmptyBox";
import { useClassData } from "../../hooks/useClassData";
import CustomTable from "../../components/CustomTable";
import { type Teacher } from "../../type/dataTypes";
import TitleTypography from "../../components/TitleTypography";

export default function TeachersPage() {
  const navigate = useNavigate();

  const handleCreateTeacher = () => {
    navigate("/teacher/form");
  };

  const handleEditTeacher = (teacher: Teacher) => {
    navigate("/teacher/form", { state: { teacher: teacher, edit: true } });
  };

  const { teachers } = useClassData();

  const teacherColumns: {
    key: keyof Teacher;
    label: string;
    render?: (row: Teacher) => React.ReactNode;
  }[] = [
    {
      key: "name",
      label: "Name",
    },
    { key: "subject", label: "Subject" },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "contactNumber",
      label: "Work contact",
    },
    {
      key: "action",
      label: "Action",
      render: (row) => (
        <Button
          onClick={() => {
            handleEditTeacher(row);
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateRows: "40px 1fr",
        rowGap: 3,
        height: "inherit",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <TitleTypography variant="h4">Teachers</TitleTypography>
        <CustomButton onClick={() => handleCreateTeacher()} buttonType="add">
          Add Teacher
        </CustomButton>
      </Box>

      <ContentBox
        sx={{
          minHeight: "600px",
          maxHeight: "600px",
          display: "flex",
        }}
      >
        {teachers.length > 0 ? (
          <CustomTable
            columns={teacherColumns}
            rows={teachers}
            // tableType={true}
          />
        ) : (
          <EmptyBox
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "inherit",
              minWidth: "100%",
            }}
          >
            <Typography sx={{ fontStyle: "strong" }}>
              There is no existing teachers yet.
            </Typography>
            <CustomButton
              buttonType="add"
              component={NavLink}
              onClick={() => handleCreateTeacher()}
            >
              Add Teacher
            </CustomButton>
          </EmptyBox>
        )}
      </ContentBox>
    </Box>
  );
}
