
import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, getDoc } from "firebase/firestore";
import { Card, CardContent, Typography, Container, Grid, Box, CircularProgress, Avatar } from '@mui/material';

function Dashboard({ db }) { // Accept db as a prop
  const [checkins, setCheckins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "checkins"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, async (querySnapshot) => {
      const checkinsData = await Promise.all(querySnapshot.docs.map(async (doc) => {
        const checkin = { ...doc.data(), id: doc.id };
        const userDocRef = doc(db, "users", checkin.userId);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          checkin.user = userDoc.data();
        }
        return checkin;
      }));
      setCheckins(checkinsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [db]);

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
          Dashboard
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom>
          Alla incheckningar
        </Typography>
        {checkins.length === 0 ? (
          <Typography>No check-ins to display.</Typography>
        ) : (
          <Grid container spacing={3}>
            {checkins.map((checkin) => (
              <Grid item xs={12} sm={6} md={4} key={checkin.id}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                      <Avatar sx={{ mr: 2 }}>{checkin.user ? checkin.user.displayName.charAt(0) : 'A'}</Avatar>
                      <Typography variant="h6" component="div">
                        {checkin.user ? checkin.user.displayName : 'Anonymous'}
                      </Typography>
                    </Box>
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

export default Dashboard;
