
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { AppBar, Toolbar, Typography, Button, Container, Box, CircularProgress } from '@mui/material';
import './App.css';

// Lazy load the page components
const Home = lazy(() => import("./pages/Home"));
const Checkin = lazy(() => import("./pages/Checkin"));
const Me = lazy(() => import("./pages/Me"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Login = lazy(() => import("./pages/Login"));

// PrivateRoute component defined outside of App
const PrivateRoute = ({ user, children }) => {
  return user ? children : <Navigate to="/login" />;
};

function App({ auth, db }) { // Accept auth and db as props
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  const handleLogout = () => {
    signOut(auth).then(() => {
      // Sign-out successful.
    }).catch((error) => {
      // An error happened.
    });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}>
            Checkin-app
          </Typography>
          <Box>
            <Button color="inherit" component={Link} to="/">Home</Button>
            {user ? (
              <>
                <Button color="inherit" component={Link} to="/checkin">Check-in</Button>
                <Button color="inherit" component={Link} to="/me">Min Sida</Button>
                <Button color="inherit" component={Link} to="/dashboard">Dashboard</Button>
                <Button color="inherit" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <Button color="inherit" component={Link} to="/login">Login</Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Suspense fallback={
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        }>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login auth={auth} />} />
            <Route path="/checkin" element={<PrivateRoute user={user}><Checkin db={db} user={user} /></PrivateRoute>} />
            <Route path="/me" element={<PrivateRoute user={user}><Me db={db} user={user} /></PrivateRoute>} />
            <Route path="/dashboard" element={<PrivateRoute user={user}><Dashboard db={db} /></PrivateRoute>} />
          </Routes>
        </Suspense>
      </Container>
    </BrowserRouter>
  );
}

export default App;
