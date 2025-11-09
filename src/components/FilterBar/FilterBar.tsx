import React from 'react';
import {
  Paper,
  Typography,
  Grid,
  TextField,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
} from '@mui/material';
import { ListingType, type FilterState } from '../../types';

interface FilterBarProps {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  handleFetchListings: () => void;
}

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  setFilters,
  handleFetchListings,
}) => {
  return (
    <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
        방 검색 필터
      </Typography>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} sm={4}>
          <TextField
            fullWidth
            label="도시 (City)"
            placeholder="예: Berlin"
            value={filters.city}
            onChange={(e) => setFilters({ ...filters, city: e.target.value })}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Typography gutterBottom>최대 가격: €{filters.maxPrice}</Typography>
          <Slider
            value={filters.maxPrice}
            onChange={(_, value) =>
              setFilters({ ...filters, maxPrice: value as number })
            }
            min={0}
            max={3000}
            step={50}
            valueLabelDisplay="auto"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <FormControl fullWidth>
            <InputLabel>임대 유형 (Type)</InputLabel>
            <Select
              label="임대 유형 (Type)"
              value={filters.type}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  type: e.target.value as ListingType | '',
                })
              }
            >
              <MenuItem value="">전체</MenuItem>
              <MenuItem value={ListingType.SHORT_TERM}>
                단기 임대 (Zwischenmiete)
              </MenuItem>
              <MenuItem value={ListingType.LONG_TERM}>
                장기 임대 (WG/Apartment)
              </MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <Box display="flex" justifyContent="flex-end">
            <Button
              variant="text"
              onClick={() => setFilters({ city: '', type: '', maxPrice: 2000 })}
              sx={{ mr: 2 }}
            >
              필터 초기화
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleFetchListings}
            >
              방 검색
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default FilterBar;
