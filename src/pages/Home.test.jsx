import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Home from './Home';

test('renders welcome message', () => {
  render(
    <Router>
      <Home />
    </Router>
  );
  const welcomeElement = screen.getByText(/Welcome to the 100 Days of Code Challenge!/i);
  expect(welcomeElement).toBeInTheDocument();
});
