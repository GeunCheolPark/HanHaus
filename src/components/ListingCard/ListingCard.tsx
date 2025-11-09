import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from '@mui/material';
import { ListingType, type Listing } from '../../types';

interface ListingCardProps {
  listing: Listing;
}

const cardColors = {
  [ListingType.LONG_TERM]: '#2196f3', // Blue
  [ListingType.SHORT_TERM]: '#f44336', // Red
};

const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  return (
    <Card
      sx={{ borderRadius: 2, overflow: 'hidden', height: '100%' }}
      elevation={4}
    >
      <Box
        sx={{
          backgroundColor:
            listing.type === ListingType.LONG_TERM
              ? cardColors[ListingType.LONG_TERM]
              : cardColors[ListingType.SHORT_TERM],
          color: 'white',
          p: 2,
          height: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
          {listing.title.substring(0, 20)}
        </Typography>
      </Box>

      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 1 }}
        >
          <Typography
            variant="h6"
            color="text.primary"
            sx={{ fontWeight: 'bold' }}
          >
            {listing.city}, {listing.district}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              bgcolor:
                listing.type === ListingType.LONG_TERM
                  ? 'success.main'
                  : 'error.main',
              color: 'white',
              p: '2px 8px',
              borderRadius: 1,
            }}
          >
            {listing.type === ListingType.LONG_TERM
              ? '장기 임대'
              : '단기 임대'}
          </Typography>
        </Box>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          월세:{' '}
          <span style={{ fontWeight: 'bold' }}>
            €{listing.price} (Warmmiete)
          </span>
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          작성자 ID: {listing.userId}
        </Typography>

        <Link to={`/listing/${listing.id}`} style={{ textDecoration: 'none' }}>
          <Button size="small" variant="outlined" fullWidth>
            View Details
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ListingCard;