import React, { useState } from 'react';
import axios, { type AxiosResponse } from 'axios';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { type LoginResponse } from '../../types';

const API_BASE_URL = 'http://localhost:3000';

interface AuthDialogProps {
  open: boolean;
  onClose: () => void;
  isLogin: boolean;
  onSuccess: (token: string, message: string) => void;
  setMessage: (msg: string) => void;
}

const AuthDialog: React.FC<AuthDialogProps> = ({
  open,
  onClose,
  isLogin,
  onSuccess,
  setMessage,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleAction = async () => {
    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    try {
      const response: AxiosResponse<LoginResponse> = await axios.post(
        `${API_BASE_URL}${endpoint}`,
        {
          email,
          password,
        },
      );

      if (isLogin) {
        onSuccess(response.data.access_token, '로그인 성공!');
      } else {
        onSuccess('', '회원가입 성공! 이제 로그인하세요.'); // 회원가입은 토큰 반환 X
      }
      onClose();
    } catch (error) {
      const msg =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message || '요청 실패'
          : '네트워크 오류';
      setMessage(isLogin ? `로그인 실패: ${msg}` : `회원가입 실패: ${msg}`);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>
        {isLogin ? '로그인' : '회원가입'}
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          label="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          margin="normal"
        />
        <TextField
          fullWidth
          label="비밀번호"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          margin="normal"
        />
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleAction}
          sx={{ mt: 2 }}
        >
          {isLogin ? '로그인' : '회원가입'}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
