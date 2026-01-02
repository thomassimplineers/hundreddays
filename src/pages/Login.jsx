
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { Button, TextField, Container, Typography, Box } from '@mui/material';

function Login({ auth, db }) { // Accept auth and db as props
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const updateUser = async (user) => {
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      displayName: user.displayName,
      email: user.email,
    }, { merge: true });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await updateUser(userCredential.user);
      navigate('/');
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        // If user not found, create a new user
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          await updateUser(userCredential.user);
          navigate('/');
        } catch (error) {
          console.error("Error signing up:", error);
          alert('Error signing up. Please try again.');
        }
      } else {
        console.error("Error signing in:", error);
        alert('Error signing in. Please check your credentials.');
      }
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await updateUser(result.user);
      navigate('/');
    } catch (error) {
      console.error("Error signing in with Google:", error);
      alert('Error signing in with Google. Please try again.');
    }
  }

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h5">
          Login / Sign Up
        </Typography>
        <Box component="form" onSubmit={handleLogin} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign In / Sign Up
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleGoogleLogin}
          >
            Sign In with Google
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default Login;
