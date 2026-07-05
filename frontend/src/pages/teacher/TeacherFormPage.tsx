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
import { useLocation, useNavigate } from "react-router";
import TitleTypography from "../../components/TitleTypography";

type TeacherForm = {
  name: string;
  subjectId: string;
  email: string;
  contactNumber: string;
};

type TeacherFormErrors = Partial<Record<keyof TeacherForm, string>>;

const validateEmail = (
  value: string,
  teachers: Teacher[],
  selectedTeacher: Teacher | undefined,
) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value.trim()) {
    return "Email is required.";
  }
  if (!emailRegex.test(value.toLocaleLowerCase())) {
    return "This email address is invalid.";
  }
  const currentTeachers = selectedTeacher
    ? teachers.filter((teacher) => teacher.id !== selectedTeacher.id)
    : teachers;
  if (
    currentTeachers.find(
      (teacher) => teacher.email === value.toLocaleLowerCase(),
    )
  ) {
    return "This email have been register.";
  }

  return "";
};

const validatePhoneNumber = (
  value: string,
  teachers: Teacher[],
  selectedTeacher: Teacher | undefined,
) => {
  if (!value.trim()) {
    return "Phone number is required";
  }

  // Remove spaces and dashes before checking
  const cleanedPhone = value.replace(/[\s-]/g, "");

  const currentTeachers = selectedTeacher
    ? teachers.filter((teacher) => teacher.id !== selectedTeacher.id)
    : teachers;
  if (
    currentTeachers.find((teacher) => teacher.contactNumber === cleanedPhone)
  ) {
    return "This contact number have been used.";
  }

  // Singapore phone number
  const sgPhoneRegex = /^(\+65)?[689]\d{7}$/;

  if (!sgPhoneRegex.test(cleanedPhone)) {
    return "This work contact number is invalid. Please enter Singapore phone number.";
  }

  return "";
};

function AddTeacherPage() {
  const {
    subjects,
    teachers,
    createTeacher,
    errorMessage,
    setErrorMessage,
    editTeacher,
  } = useClassData();
  const navigate = useNavigate();
  const location = useLocation();

  const selectedTeacher =
    (location.state && location?.state.teacher) || undefined;
  const edit = (location.state && location?.state.edit) || undefined;

  const handleTeacher = () => {
    setErrorMessage(null);
    navigate("/teacher");
  };
  const [form, setForm] = useState<CreateTeacherInput>(
    selectedTeacher
      ? selectedTeacher
      : {
          name: "",
          subject: "",
          email: "",
          contactNumber: "",
        },
  );

  const [errors, setErrors] = useState<TeacherFormErrors>({});

  const validateForm = () => {
    const newErrors: TeacherFormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!form.subject) {
      newErrors.subjectId = "Subject is required";
    }
    const emailValidateMessage = validateEmail(
      form.email,
      teachers,
      selectedTeacher,
    );
    if (emailValidateMessage) {
      newErrors.email = emailValidateMessage;
    }
    const numberValidateMessage = validatePhoneNumber(
      form.contactNumber,
      teachers,
      selectedTeacher,
    );
    if (numberValidateMessage) {
      newErrors.contactNumber = numberValidateMessage;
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
    const formattedForm = {
      ...form,
      email: form.email.toLocaleLowerCase(),
      contactNumber: form.contactNumber.replace(/[\s-]/g, ""),
    };
    const result = edit
      ? await editTeacher(formattedForm)
      : await createTeacher(formattedForm);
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
        <TitleTypography variant="h4">
          {edit ? "Edit Teacher" : "Add Teacher"}
        </TitleTypography>
      </Box>

      <ContentBox
        sx={{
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
                name="subject"
                value={form.subject}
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

                  return subjects.find((subject) => subject.name === selected)
                    ?.name;
                }}
              >
                <MenuItem value="" disabled>
                  Select subject
                </MenuItem>

                {subjects.map((subject) => (
                  <MenuItem key={subject.name} value={subject.name}>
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
            buttonType="back"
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
