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
import ContentBox from "../../components/ContentBox";
import type { CreateTeacherInput, Teacher } from "../../type/dataTypes";
import { useClassData } from "../../hooks/useClassData";
import { useNavigate } from "react-router";

type AddTeacherForm = {
  name: string;
  subjectId: string;
  email: string;
  contactNumber: string;
};

type AddTeacherErrors = Partial<Record<keyof AddTeacherForm, string>>;

const validateEmail = (value: string, teachers: Teacher[]) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value.trim()) {
    return "Email is required.";
  }
  if (teachers.find((teacher) => teacher.email === value.toLocaleLowerCase())) {
    return "This email have been register.";
  }

  if (!emailRegex.test(value.toLocaleLowerCase())) {
    return "This email address is invalid.";
  }

  return "";
};

const validatePhoneNumber = (value: string) => {
  if (!value.trim()) {
    return "Phone number is required";
  }

  // Remove spaces and dashes before checking
  const cleanedPhone = value.replace(/[\s-]/g, "");

  // Singapore phone number
  const sgPhoneRegex = /^(\+65)?[689]\d{7}$/;

  if (!sgPhoneRegex.test(cleanedPhone)) {
    return "This work contact number is invalid.";
  }

  return "";
};

function AddTeacherPage() {
  const { subjects, teachers, createTeacher, errorMessage, setErrorMessage } =
    useClassData();
  const navigate = useNavigate();

  const handleTeacher = () => {
    setErrorMessage(null);
    navigate("/teacher");
  };
  const [form, setForm] = useState<CreateTeacherInput>({
    name: "",
    subjectId: "",
    email: "",
    contactNumber: "",
  });

  const [errors, setErrors] = useState<AddTeacherErrors>({});

  const validateForm = () => {
    const newErrors: AddTeacherErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!form.subjectId) {
      newErrors.subjectId = "Subject is required";
    }
    if (validateEmail(form.email, teachers)) {
      newErrors.email = validateEmail(form.email, teachers);
    }
    if (validatePhoneNumber(form.contactNumber)) {
      newErrors.contactNumber = validatePhoneNumber(form.contactNumber);
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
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

    const result = await createTeacher(form);
    if (result) {
      handleTeacher();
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
        <Typography variant="h3">Add Teacher</Typography>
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
            width: "50%",
          }}
        >
          <Stack spacing={2}>
            <FormControl fullWidth error={Boolean(errors.name)}>
              <Typography>Name</Typography>
              <TextField
                name="name"
                fullWidth
                placeholder="Name"
                value={form.name}
                onChange={handleTextChange}
                error={Boolean(errors.name)}
              />
              {errors.name && (
                <CustomFormHelperText
                  message={errors.name}
                  // sx={{ margin: "0" }}
                />
              )}
            </FormControl>
            <FormControl fullWidth error={Boolean(errors.subjectId)}>
              <Typography>Subject</Typography>

              <Select
                name="subjectId"
                value={form.subjectId}
                onChange={handleSelectChange}
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return (
                      <Box component="span" sx={{ color: "text.disabled" }}>
                        Select a subject
                      </Box>
                    );
                  }

                  return subjects.find((subject) => subject.id === selected)
                    ?.name;
                }}
              >
                <MenuItem value="" disabled>
                  Select subject
                </MenuItem>

                {subjects.map((subject) => (
                  <MenuItem key={subject.id} value={subject.id}>
                    {subject.name}
                  </MenuItem>
                ))}
              </Select>

              {errors.subjectId && (
                <CustomFormHelperText message={errors.subjectId} />
              )}
            </FormControl>

            <FormControl fullWidth error={Boolean(errors.name)}>
              <Typography>Email Address</Typography>
              <TextField
                name="email"
                fullWidth
                placeholder="Email address"
                value={form.email}
                onChange={handleTextChange}
                error={Boolean(errors.email)}
              />
              {errors.email && (
                <CustomFormHelperText
                  message={errors.email}
                  sx={{ margin: "0" }}
                />
              )}
            </FormControl>

            <FormControl fullWidth error={Boolean(errors.contactNumber)}>
              <Typography>Work contact Number</Typography>
              <TextField
                name="contactNumber"
                fullWidth
                placeholder="Work contact number"
                value={form.contactNumber}
                onChange={handleTextChange}
                error={Boolean(errors.contactNumber)}
              />
              {errors.contactNumber && (
                <CustomFormHelperText
                  message={errors.contactNumber}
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
          gap: 2,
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
            onClick={() => {
              setErrorMessage(null);
              navigate(-1);
            }}
          >
            Back
          </CustomButton>
          <CustomButton type="submit" variant="contained" size="large">
            Add Teacher
          </CustomButton>
        </Box>
      </Box>
    </Box>
  );
}

export default AddTeacherPage;
