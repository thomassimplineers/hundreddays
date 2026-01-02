# Project Blueprint

## Overview

This project is a "Check-in" application that allows users to track their progress in a 365-day challenge. Users can create an account, log in, and "check-in" by providing a location and a message. The application features a dashboard that displays all check-ins from all users and a personal page where users can see their own check-ins.

## Implemented Features

### Authentication

*   **Email/Password & Google Sign-In:** Users can sign up or log in using their email and password or with their Google account.
*   **User Data Storage:** Upon registration, user information (displayName and email) is stored in a `users` collection in Firestore.

### Core Functionality

*   **Check-in:** Authenticated users can submit a check-in with their location and a message.
*   **Dashboard:** A public dashboard displays all check-ins from all users in real-time. It shows the user's name, avatar, location, message, and timestamp for each check-in.
*   **Personal Page ("Min Sida"):** A private page that displays all the check-ins for the currently logged-in user, sorted by the most recent.

### Technical Enhancements

*   **Centralized Firebase Configuration:** A single `firebase.js` file manages the initialization of all Firebase services (Auth and Firestore), promoting code reuse and simplifying maintenance.
*   **Component-Based Routing:** The application uses `react-router-dom` for navigation, with a clear separation between public and private routes.
*   **Lazy Loading:** Page components are lazy-loaded to improve the application's initial performance.
*   **Improved User Experience:**
    *   **Loading Indicators:** Loading spinners are displayed while data is being fetched.
    *   **Empty State Messages:** Clear messages are shown when there is no data to display (e.g., no check-ins).
*   **Styling:** The application uses Material-UI for a clean and modern user interface, with a consistent theme.

## Project Structure

```
/src
|-- /components
|-- /pages
|   |-- App.jsx
|   |-- Checkin.jsx
|   |-- Dashboard.jsx
|   |-- Home.jsx
|   |-- Login.jsx
|   |-- Me.jsx
|-- App.css
|-- firebase.js
|-- index.css
|-- main.jsx
|-- theme.js
```

## Future Improvements

*   **User Profiles:** Allow users to edit their profiles and upload a profile picture.
*   **Social Features:** Add the ability for users to follow each other and comment on check-ins.
*   **Notifications:** Implement push notifications to remind users to check in.
