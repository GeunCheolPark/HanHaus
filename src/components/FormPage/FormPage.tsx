import React from 'react';
import {
  Paper,
  Typography,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ListingType, type CreateListingForm, type Listing } from '../../types';

interface FormPageProps {
  newListing: CreateListingForm;
  setNewListing: (form: CreateListingForm) => void;
  handleCreateListing: () => Promise<Listing | void>;
}

const FormPage: React.FC<FormPageProps> = ({
  newListing,
  setNewListing,
  handleCreateListing,
}) => {
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const result = await handleCreateListing();
    if (result) {
      navigate('/');
    }
  };

  return (
    <Paper
      elevation={3}
      sx={{ p: 4, mb: 4, borderRadius: 2 }}
      id="post-listing-section"
    >
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
        새 임대 목록 등록
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="제목 (Title)"
            value={newListing.title}
            onChange={(e) =>
              setNewListing({ ...newListing, title: e.target.value })
            }
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="도시 (City)"
            placeholder="예: Berlin"
            value={newListing.city}
            onChange={(e) =>
              setNewListing({ ...newListing, city: e.target.value })
            }
            required
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="구역 (District)"
            placeholder="예: Mitte"
            value={newListing.district}
            onChange={(e) =>
              setNewListing({ ...newListing, district: e.target.value })
            }
            required
          />
        </Grid>
        <Grid item xs={12} sm={3}>
          <TextField
            fullWidth
            label="월세 (€ Price)"
            type="number"
            value={newListing.price}
            onChange={(e) => {
              const value = e.target.value;
              setNewListing({
                ...newListing,
                price: value === '' ? '' : parseFloat(value),
              });
            }}
            required
          />
        </Grid>
        <Grid item xs={12} sm={3}>
          <FormControl fullWidth required>
            <InputLabel>임대 유형</InputLabel>
            <Select
              label="임대 유형"
              value={newListing.type}
              onChange={(e) =>
                setNewListing({
                  ...newListing,
                  type: e.target.value as ListingType | '',
                })
              }
            >
              <MenuItem value={ListingType.SHORT_TERM}>단기 임대</MenuItem>
              <MenuItem value={ListingType.LONG_TERM}>장기 임대</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="상세 설명 (Description)"
            multiline
            rows={3}
            value={newListing.description}
            onChange={(e) =>
              setNewListing({
                ...newListing,
                description: e.target.value,
              })
            }
            required
          />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="secondary" onClick={handleSubmit}>
            임대 정보 등록
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default FormPage;
