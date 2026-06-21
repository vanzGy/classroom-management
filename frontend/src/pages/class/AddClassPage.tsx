import {
  Alert,
  Box,
  FormControl,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useState } from "react";
import CustomButton from "../../components/CustomButton";
import CustomFormHelperText from "../../components/CustomFormHelperText";
// import type { Teacher } from "../../type/dataTypes";
import ContentBox from "../../components/ContentBox";
import { useClassData } from "../../hooks/useClassData";
import type { CreateClassInput } from "../../type/dataTypes";
import { useNavigate } from "react-router";

type AddClassForm = {
  levelId: string;
  name: string;
  teacherEmail: string;
};

type AddClassErrors = Partial<Record<keyof AddClassForm, string>>;

function AddClassPage() {
  const {
    teachers,
    levels,
    createClass,
    classes,
    errorMessage,
    setErrorMessage,
  } = useClassData();

  const listOfNoClassTeachers = teachers.filter((teacher) => {
    const teacherHasClass = classes.some(
      (schoolClass) =>
        schoolClass.formTeacher?.name?.trim().toLowerCase() ===
        teacher.name.trim().toLowerCase(),
    );
    return !teacherHasClass;
  });

  console.log("listOfNoClassTeachers", listOfNoClassTeachers);
  const navigate = useNavigate();

  const handleCreateTeacher = () => {
    setErrorMessage(null);
    navigate("/teacher/create");
  };
  const [form, setForm] = useState<CreateClassInput>({
    levelId: "",
    name: "",
    teacherEmail: "",
  });

  const [errors, setErrors] = useState<AddClassErrors>({});

  const validateForm = () => {
    const newErrors: AddClassErrors = {};

    if (!form.levelId) {
      newErrors.levelId = "Class level is required";
    }

    if (!form.name.trim()) {
      newErrors.name = "Class name is required";
    }

    if (!form.teacherEmail) {
      newErrors.teacherEmail = "Teacher is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      name: event.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      name: "",
    }));
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) return;

    const result = await createClass(form);
    if (result) {
      setErrorMessage(null);
      navigate("/class");
    }
  };
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateRows: "40px 1fr",
        rowGap: 3,
        height: "inherit",
      }}
      component="form"
      onSubmit={handleSubmit}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="h3">Add Class</Typography>
      </Box>

      <ContentBox
        sx={{
          backgroundColor: "white",
          display: "flex",
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            padding: "20px 20px 20px 20px",
            width: "50%",
          }}
        >
          <Stack spacing={4}>
            <FormControl fullWidth error={Boolean(errors.levelId)}>
              <Typography>Class Level</Typography>

              <Select
                name="levelId"
                value={form.levelId}
                onChange={handleSelectChange}
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return (
                      <Box component="span" sx={{ color: "text.disabled" }}>
                        Select class level
                      </Box>
                    );
                  }

                  return levels.find((level) => level.id === selected)?.name;
                }}
              >
                <MenuItem value="" disabled>
                  Select class level
                </MenuItem>

                {levels.map((level) => (
                  <MenuItem key={level.id} value={level.id}>
                    {level.name}
                  </MenuItem>
                ))}
              </Select>

              {errors.levelId && (
                <CustomFormHelperText message={errors.levelId} />
              )}
            </FormControl>
            <FormControl fullWidth error={Boolean(errors.levelId)}>
              <Typography>Class Name</Typography>
              <TextField
                fullWidth
                placeholder="Enter class name"
                value={form.name}
                onChange={handleTextChange}
                error={Boolean(errors.name)}
              />
              {errors.name && (
                <CustomFormHelperText
                  message={errors.name}
                  sx={{ margin: "0" }}
                />
              )}
            </FormControl>
            <FormControl fullWidth error={Boolean(errors.teacherEmail)}>
              <Typography>Teacher</Typography>

              <Select
                name="teacherEmail"
                value={form.teacherEmail}
                onChange={handleSelectChange}
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return (
                      <Box component="span" sx={{ color: "text.disabled" }}>
                        Select teacher
                      </Box>
                    );
                  }

                  return listOfNoClassTeachers.find(
                    (teacher) => teacher.email === selected,
                  )?.name;
                }}
              >
                <MenuItem value="" disabled>
                  Select teacher
                </MenuItem>

                {listOfNoClassTeachers.length > 0 ? (
                  listOfNoClassTeachers.map((teacher) => (
                    <MenuItem key={teacher.email} value={teacher.email}>
                      {teacher.name}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem value="">
                    <Box>
                      <Typography>No existing teachers.</Typography>
                      <CustomButton
                        variant="text"
                        buttonType="none"
                        onClick={() => handleCreateTeacher()}
                      >
                        Add a teacher
                      </CustomButton>
                    </Box>
                  </MenuItem>
                )}
              </Select>

              {errors.teacherEmail && (
                <CustomFormHelperText
                  message={errors.teacherEmail}
                  sx={{ margin: "0" }}
                />
              )}
            </FormControl>
          </Stack>
        </Box>
      </ContentBox>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Alert
          severity="error"
          onClose={() => setErrorMessage(null)}
          sx={{
            visibility: errorMessage ? "block" : "hidden",
          }}
        >
          {errorMessage}
        </Alert>
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
          }}
        >
          <CustomButton
            variant="contained"
            size="large"
            buttonType="secondary"
            onClick={() => {
              setErrorMessage(null);
              navigate(-1);
            }}
          >
            Back
          </CustomButton>
          <CustomButton type="submit" variant="contained" size="large">
            Add Class
          </CustomButton>
        </Box>
      </Box>
    </Box>
  );
}

export default AddClassPage;
