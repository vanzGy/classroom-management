import { AppBar, Toolbar, Box } from "@mui/material";
import CustomButton from "./CustomButton";
import { NavLink } from "react-router";
import { useClassData } from "../hooks/useClassData";
import TitleTypography from "./TitleTypography";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

const navItems = [
  { label: "Classes", path: "/class" },
  { label: "Teachers", path: "/teacher" },
];

export default function Header() {
  const { setErrorMessage } = useClassData();
  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "white",
        height: "64px",
      }}
    >
      <Toolbar>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <SchoolOutlinedIcon
            sx={{
              color: "#006bb3",
              fontSize: "30px",
              fontWeight: 900,
            }}
          />
          <TitleTypography
            variant="h6"
            component={NavLink}
            sx={{
              color: "#006bb3",
              textDecoration: "none",
              fontSize: "24px",
              mr: 4,
              fontWeight: 900,
            }}
            onClick={() => {
              setErrorMessage(null);
            }}
          >
            School Portal
          </TitleTypography>
        </Box>

        <Box sx={{ flexGrow: 1, display: "flex", gap: 1, height: "100%" }}>
          {navItems.map((item) => (
            <CustomButton
              buttonType="header"
              key={item.path}
              component={NavLink}
              to={item.path}
              color="inherit"
              variant="text"
              sx={{
                "&.active": {
                  borderBottom: "3px solid blue",
                },
              }}
              onClick={() => {
                setErrorMessage(null);
              }}
            >
              {item.label}
            </CustomButton>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
