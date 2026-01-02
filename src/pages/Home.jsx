import React from "react";
import { Link } from "react-router-dom";
import { Button, Typography, Container, Box } from "@mui/material";

function Home() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Welcome to the 100 Days of Code Challenge!
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          Commit to your learning journey and track your progress.
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <Button variant="contained" color="primary" sx={{ mr: 2 }}>
              Login
            </Button>
          </Link>
          <Link to="/login" style={{ textDecoration: "none" }}>
            <Button variant="outlined" color="primary">
              Sign Up
            </Button>
          </Link>
        </Box>
      </Box>
    </Container>
  );
}

export default Home;
