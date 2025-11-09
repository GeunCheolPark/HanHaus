import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Container,
  Toolbar,
  IconButton,
  Typography,
  Card,
  CardMedia,
  Grid,
  CardContent,
  Chip,
  Box,
  CircularProgress,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Euro as EuroIcon,
  Bed as BedIcon,
} from '@mui/icons-material';
import { useListings } from '../../context/ListingsContext';
import { ListingType } from '../../types';

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { listings } = useListings();

  const listing = listings.find((l) => l.id === Number(id));

  if (!listing) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading listing...</Typography>
      </Box>
    );
  }

  const typeLabel =
    listing.type === ListingType.SHORT_TERM
      ? '단기 임대 (Zwischenmiete)'
      : '장기 임대 (WG/Apartment)';

  return (
    <>
      <AppBar position="sticky" color="inherit" elevation={1}>
        <Container maxWidth={false}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => navigate(-1)}
              aria-label="back"
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Listing Details
            </Typography>
          </Toolbar>
        </Container>
      </AppBar>
      <Container maxWidth={false} sx={{ py: 4 }}>
        <Card>
          <CardMedia
            component="img"
            height="450"
            image={'https://placehold.co/800x450/cccccc/ffffff?text=No+Image'}
            alt={`Photo of ${listing.title}`}
          />
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>
              {listing.title}
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {listing.city} - {listing.district}
            </Typography>
            <Grid container spacing={2} sx={{ my: 2 }}>
              <Grid item xs={6} sm={4}>
                <Chip
                  icon={<EuroIcon />}
                  label={`${listing.price}€`}
                  sx={{ width: '100%' }}
                />
              </Grid>
              <Grid item xs={6} sm={4}>
                <Chip
                  icon={<BedIcon />}
                  label={typeLabel}
                  sx={{ width: '100%' }}
                />
              </Grid>
            </Grid>

            <Typography variant="h6" sx={{ mt: 4, mb: 1 }}>
              Description
            </Typography>
            <Typography
              paragraph
              sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.7 }}
            >
              {listing.description}
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default DetailPage;