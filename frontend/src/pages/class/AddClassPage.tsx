import {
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
import CustomButton from '../../components/CustomButton';
import CustomFormHelperText from "../../components/CustomFormHelperText";
import type { Teacher } from "../../type/dataType";
import ContentBox from "../../components/ContentBox";

type AddClassForm = {
  level: string;
  className: string;
  teacherId: string;
};

type AddClassErrors = Partial<Record<keyof AddClassForm, string>>;

const classLevels = [
  { value: "primary_1", label: "Primary 1" },
  { value: "primary_2", label: "Primary 2" },
  { value: "primary_3", label: "Primary 3" },
  { value: "primary_4", label: "Primary 4" },
  { value: "primary_5", label: "Primary 5" },
  { value: "primary_6", label: "Primary 6" },
];

// const teachers = [
//   { id: "1", name: "Mr Tan" },
//   { id: "2", name: "Ms Lim" },
//   { id: "3", name: "Mrs Lee" },
// ];

const teachers: Teacher[] = [

];


function AddClassPage() {
  const [form, setForm] = useState<AddClassForm>({
    level: "",
    className: "",
    teacherId: "",
  });

  const [errors, setErrors] = useState<AddClassErrors>({});

  const validateForm = () => {
    const newErrors: AddClassErrors = {};

    if (!form.level) {
      newErrors.level = "Class level is required";
    }

    if (!form.className.trim()) {
      newErrors.className = "Class name is required";
    }

    if (!form.teacherId) {
      newErrors.teacherId = "Teacher is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      className: event.target.value,
    }));

    setErrors((prev) => ({
      ...prev,
      className: "",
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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) return;

    console.log("Form submitted:", form);

    // Later you can call your API here
    // await createClass(form);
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
            <FormControl fullWidth error={Boolean(errors.level)}>
              <Typography>Class Level</Typography>

              <Select
                name="level"
                value={form.level}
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

                  return classLevels.find((level) => level.value === selected)
                    ?.label;
                }}
              >
                <MenuItem value="" disabled>
                  Select class level
                </MenuItem>

                {classLevels.map((level) => (
                  <MenuItem key={level.value} value={level.value}>
                    {level.label}
                  </MenuItem>
                ))}
              </Select>

              {errors.level && <CustomFormHelperText message={errors.level}/>}
            </FormControl>
            <FormControl fullWidth error={Boolean(errors.level)}>
              <Typography>Class Name</Typography>
              <TextField
                fullWidth
                placeholder="Enter class name"
                value={form.className}
                onChange={handleTextChange}
                error={Boolean(errors.className)}
              />
              {errors.className&& (
                <CustomFormHelperText message={errors.className} sx={{margin:"0"}}/>
              )}
            </FormControl>
            <FormControl fullWidth error={Boolean(errors.teacherId)}>
              <Typography>Teacher</Typography>

              <Select
                name="teacherId"
                value={form.teacherId}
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

                  return teachers.find((teacher) => teacher.id === selected)
                    ?.name;
                }}
              >
                <MenuItem value="" disabled>
                  Select teacher
                </MenuItem>

                {teachers.length > 0 ? (teachers.map((teacher) => (
                  <MenuItem key={teacher.id} value={teacher.id}>
                    {teacher.name}
                  </MenuItem>
                ))) : (<MenuItem value="">
                  <Box>
                    <Typography>No existing teachers.</Typography>
                    <CustomButton variant="text" buttonType="none">Add a teacher</CustomButton>
                  </Box>
                </MenuItem>)}
              </Select>

              {errors.teacherId && (
                <CustomFormHelperText message={errors.teacherId} sx={{margin:"0"}}/>
              )}
            </FormControl>
          </Stack>
        </Box>
      </ContentBox>
      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <CustomButton variant="contained" size="large">
          Back
        </CustomButton>
        <CustomButton type="submit" variant="contained" size="large">
          Add Class
        </CustomButton>
      </Box>
    </Box>
  );
}

export default AddClassPage;
