
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc } from "firebase/firestore";
import { Button, TextField, Container, Typography, Box } from '@mui/material';

function Checkin({ db, user }) { // Accept db and user as props
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleCheckin = async (e) => {
    e.preventDefault();
    if (user) {
      try {
        await addDoc(collection(db, "checkins"), {
          userId: user.uid,
          location: location,
          message: message,
          timestamp: new Date()
        });
        alert('Check-in successful!');
        navigate('/me'); // Redirect to personal dashboard
      } catch (error) {
        console.error("Error writing document: ", error);
        alert('An error occurred during check-in. Please try again.');
      }
    }
  };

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
          Check-in
        </Typography>
        <Box component="form" onSubmit={handleCheckin} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="location"
            label="Location"
            name="location"
            autoFocus
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="message"
            label="Message"
            id="message"
            multiline
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Check-in
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default Checkin;
