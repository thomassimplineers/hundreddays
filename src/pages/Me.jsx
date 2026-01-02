
import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { Card, CardContent, Typography, Container, Grid, Box, CircularProgress } from '@mui/material';

function Me({ db, user }) { // Accept db and user as props
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const q = query(collection(db, "checkins"), where("userId", "==", user.uid), orderBy("timestamp", "desc"));
      const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const checkinsData = [];
        querySnapshot.forEach((doc) => {
          checkinsData.push({ ...doc.data(), id: doc.id });
        });
        setCheckins(checkinsData);
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      setCheckins([]);
      setLoading(false);
    }
  }, [user, db]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Min Sida
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          Mina incheckningar
        </Typography>
        {checkins.length === 0 ? (
          <Typography>You have no check-ins yet.</Typography>
        ) : (
          <Grid container spacing={3}>
            {checkins.map((checkin) => (
              <Grid item xs={12} sm={6} md={4} key={checkin.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" component="div">
                      {checkin.location}
                    </Typography>
                    <Typography sx={{ mb: 1.5 }} color="text.secondary">
                      {checkin.timestamp.seconds ? new Date(checkin.timestamp.seconds * 1000).toLocaleString() : 'No date'}
                    </Typography>
                    <Typography variant="body2">
                      {checkin.message}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Container>
  );
}

export default Me;
