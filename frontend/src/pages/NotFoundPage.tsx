import { Box, Typography } from "@mui/material";

function NotFoundPage() {
    return (
        <Box sx={{
            display:"flex",
            alignItem:"center",
            justifyContent: "center"
        }}>
            <Typography>Page not found.</Typography>
        </Box>
    )
}

export default NotFoundPage