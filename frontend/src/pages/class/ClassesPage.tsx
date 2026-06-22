import { Box, Typography } from "@mui/material";
import CustomButton from "../../components/CustomButton";
import { NavLink, useNavigate } from "react-router";
import ContentBox from "../../components/ContentBox";
import EmptyBox from "../../components/EmptyBox";
import CustomTable from "../../components/CustomTable";
import { useClassData } from "../../hooks/useClassData";
import type { ClassItem } from "../../type/dataTypes";
import TitleTypography from "../../components/TitleTypography";

const classesColumns: {
  key: keyof ClassItem;
  label: string;
  render?: (row: ClassItem) => React.ReactNode;
}[] = [
  { key: "level", label: "Class Level" },
  {
    key: "name",
    label: "Class Name",
  },

  {
    key: "formTeacher",
    label: "Form Teacher",
    render: (row) => row.formTeacher.name,
  },
];

export default function ClassesPage() {
  const navigate = useNavigate();

  const handleCreateClass = () => {
    navigate("/class/create");
  };

  const { classes } = useClassData();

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
        <TitleTypography variant="h4">Classes</TitleTypography>
        <CustomButton onClick={() => handleCreateClass()} buttonType="add">
          Add Class
        </CustomButton>
      </Box>

      <ContentBox
        sx={{
          minHeight: "600px",
          maxHeight: "600px",
          display: "flex",
        }}
      >
        {classes.length > 0 ? (
          <CustomTable columns={classesColumns} rows={classes} />
        ) : (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "inherit",
              minWidth: "100%",
            }}
          >
            <EmptyBox>
              <Typography sx={{ fontStyle: "strong" }}>
                There is no existing classes yet.
              </Typography>
              <CustomButton
                buttonType="add"
                component={NavLink}
                onClick={() => handleCreateClass()}
              >
                Add Classes
              </CustomButton>
            </EmptyBox>
          </Box>
        )}
      </ContentBox>
    </Box>
  );
}
