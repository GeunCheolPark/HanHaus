// src/App.tsx

import { useLocation } from 'react-router-dom';
import { Container, Typography, Box, Alert } from '@mui/material';
import AuthDialog from './components/AuthDialog/AuthDialog';
import Header from './components/Header/Header';
import FilterBar from './components/FilterBar/FilterBar';
import { useListings } from './context/ListingsContext';
import AppRouter from './Router';

function App() {
  const {
    message,
    token,
    filters,
    isDialogOpen,
    isLoginModal,
    setMessage,
    setFilters,
    setIsDialogOpen,
    handleFetchListings,
    handleAuthSuccess,
    handleLogout,
    openLoginModal,
    openRegisterModal,
  } = useListings();

  const location = useLocation();
  const showFilterBar = location.pathname === '/';

  return (
    <>
      <AuthDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        isLogin={isLoginModal}
        onSuccess={handleAuthSuccess}
        setMessage={setMessage}
      />

      <Header
        token={token}
        handleLogout={handleLogout}
        openLoginModal={openLoginModal}
        openRegisterModal={openRegisterModal}
      />

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Box textAlign="center" sx={{ mb: 5 }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Find Your Next Home in Germany
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            The perfect place for the Korean community.
          </Typography>
        </Box>

        {message && showFilterBar && (
          <Alert
            severity={message.includes('성공') ? 'success' : 'error'}
            sx={{ mb: 2 }}
          >
            {message}
          </Alert>
        )}

        {showFilterBar && (
          <FilterBar
            filters={filters}
            setFilters={setFilters}
            handleFetchListings={handleFetchListings}
          />
        )}

        <AppRouter />
      </Container>
    </>
  );
}

export default App;
