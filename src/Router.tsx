import { Routes, Route } from 'react-router-dom';
import ListPage from './components/ListPage/ListPage';
import DetailPage from './components/DetailPage/DetailPage';
import FormPage from './components/FormPage/FormPage';
import { useListings } from './context/ListingsContext';

const AppRouter = () => {
  const { listings, newListing, setNewListing, handleCreateListing } = useListings();
  return (
    <Routes>
      <Route path="/" element={<ListPage listings={listings} />} />
      <Route path="/listing/:id" element={<DetailPage />} />
      <Route
        path="/new"
        element={
          <FormPage
            newListing={newListing}
            setNewListing={setNewListing}
            handleCreateListing={handleCreateListing}
          />
        }
      />
    </Routes>
  );
};

export default AppRouter;