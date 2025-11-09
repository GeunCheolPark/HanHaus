import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

interface HeaderProps {
  token: string | null;
  handleLogout: () => void;
  openLoginModal: () => void;
  openRegisterModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ token, handleLogout, openLoginModal, openRegisterModal }) => {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="primary" elevation={2}>
      <Toolbar>
        <HomeIcon sx={{ mr: 1 }} />
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: 'bold' }}
        >
          HomeShare Korea DE (HanHaus)
        </Typography>

        {token ? (
          <Box>
            <Button
              color="inherit"
              onClick={() => navigate('/')}
              sx={{ mr: 1 }}
              variant="outlined"
            >
              Home
            </Button>
            <Button
              color="inherit"
              onClick={handleLogout}
              sx={{ mr: 1 }}
              variant="outlined"
            >
              로그아웃
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => navigate('/new')}
              sx={{ ml: 1 }}
            >
              + 방 등록
            </Button>
          </Box>
        ) : (
          <Box>
            <Button
              color="inherit"
              startIcon={<PersonAddIcon />}
              onClick={openRegisterModal}
            >
              회원가입
            </Button>
            <Button
              color="inherit"
              startIcon={<LoginIcon />}
              onClick={openLoginModal}
            >
              로그인
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;