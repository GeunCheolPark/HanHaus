import React from 'react';
import { Grid, Alert } from '@mui/material';
import ListingCard from '../ListingCard/ListingCard';
import { type Listing } from '../../types';

interface ListPageProps {
  listings: Listing[];
}

const ListPage: React.FC<ListPageProps> = ({ listings }) => {
  return (
    <Grid container spacing={4}>
      {listings.length === 0 ? (
        <Grid item xs={12}>
          <Alert severity="warning">
            검색 결과가 없습니다. 필터를 조정하거나, 서버 상태를 확인하세요.
          </Alert>
        </Grid>
      ) : (
        listings.map((listing) => (
          <Grid item xs={12} md={6} lg={3} key={listing.id}>
            <ListingCard listing={listing} />
          </Grid>
        ))
      )}
    </Grid>
  );
};

export default ListPage;