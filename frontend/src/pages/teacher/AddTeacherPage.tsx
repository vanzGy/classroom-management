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
import CustomButton from "../../components/CustomButton";
import CustomFormHelperText from "../../components/CustomFormHelperText";
import ContentBox from "../../components/ContentBox";

type AddTeacherForm = {
  name: string;
  subject: string;
  email: string;
  contact: string;
};

type AddTeacherErrors = Partial<Record<keyof AddTeacherForm, string>>;

const subjects = [
  { id: "1", name: "English" },
  { id: "2", name: "Mother Tongue Language" },
  { id: "3", name: "Mathematics" },
  { id: "4", name: "Science" },
  { id: "5", name: "Art" },
  { id: "6", name: "Music" },
  { id: "7", name: "Physical Education" },
  { id: "8", name: "Social Studies" },
  { id: "9", name: "Character and Citizenship Education" },
];

const validateEmail = (value: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value.trim()) {
    return "Email is required";
  }

  if (!emailRegex.test(value)) {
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
  const [form, setForm] = useState<AddTeacherForm>({
    name: "",
    subject: "",
    email: "",
    contact: "",
  });

  const [errors, setErrors] = useState<AddTeacherErrors>({});

  const validateForm = () => {
    const newErrors: AddTeacherErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }
    if (!form.subject) {
      newErrors.subject = "Subject is required";
    }
    if (validateEmail(form.email)) {
      newErrors.email = validateEmail(form.email);
    }
    if (validatePhoneNumber(form.contact)) {
      newErrors.contact = validatePhoneNumber(form.contact);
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
                  sx={{ margin: "0" }}
                />
              )}
            </FormControl>
            <FormControl fullWidth error={Boolean(errors.subject)}>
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

              {errors.subject && (
                <CustomFormHelperText message={errors.subject} />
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

            <FormControl fullWidth error={Boolean(errors.contact)}>
              <Typography>Work contact Number</Typography>
              <TextField
                name="contact"
                fullWidth
                placeholder="Work contact number"
                value={form.contact}
                onChange={handleTextChange}
                error={Boolean(errors.contact)}
              />
              {errors.contact && (
                <CustomFormHelperText
                  message={errors.contact}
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
          justifyContent: "flex-end",
          gap: 2,
        }}
      >
        <CustomButton variant="contained" size="large">
          Back
        </CustomButton>
        <CustomButton type="submit" variant="contained" size="large">
          Add Teacher
        </CustomButton>
      </Box>
    </Box>
  );
}

export default AddTeacherPage;
