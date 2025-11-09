// src/context/ListingsContext.tsx

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';
import axios, { type AxiosResponse } from 'axios';
import {
  type Listing,
  type FilterState,
  type CreateListingForm,
} from '../types';

const API_BASE_URL = 'http://localhost:3000';

// --- CONTEXT SHAPE ---
interface ListingsContextType {
  listings: Listing[];
  message: string;
  token: string | null;
  filters: FilterState;
  newListing: CreateListingForm;
  isDialogOpen: boolean;
  isLoginModal: boolean;
  setListings: (listings: Listing[]) => void;
  setMessage: (message: string) => void;
  setToken: (token: string | null) => void;
  setFilters: (filters: FilterState) => void;
  setNewListing: (form: CreateListingForm) => void;
  setIsDialogOpen: (isOpen: boolean) => void;
  setIsLoginModal: (isLogin: boolean) => void;
  handleFetchListings: (
    initialToken?: string,
    currentFilters?: FilterState,
  ) => Promise<void>;
  handleCreateListing: () => Promise<Listing | void>;
  handleAuthSuccess: (newToken: string, msg: string) => void;
  handleLogout: () => void;
  openLoginModal: () => void;
  openRegisterModal: () => void;
}

// --- CREATE CONTEXT ---
const ListingsContext = createContext<ListingsContextType | undefined>(
  undefined,
);

// --- PROVIDER COMPONENT ---
export const ListingsProvider = ({ children }: { children: ReactNode }) => {
  const [listings, setListings] = useState<Listing[]>([]);
  const [message, setMessage] = useState<string>('');
  const [token, setToken] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoginModal, setIsLoginModal] = useState(true);

  const [filters, setFilters] = useState<FilterState>({
    city: '',
    type: '',
    maxPrice: 2000,
  });

  const [newListing, setNewListing] = useState<CreateListingForm>({
    title: '',
    city: '',
    district: '',
    price: '',
    type: '',
    description: '',
  });

  const handleFetchListings = useCallback(
    async (
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      initialToken: string | undefined = undefined,
      currentFilters: FilterState = filters,
    ) => {
      setMessage('');

      const params = new URLSearchParams();
      if (currentFilters.city) params.append('city', currentFilters.city);
      if (currentFilters.type) params.append('type', currentFilters.type);
      params.append('minPrice', '0');

      const queryString = params.toString();

      try {
        const response: AxiosResponse<Listing[]> = await axios.get(
          `${API_BASE_URL}/listings?${queryString}`,
        );

        const filteredListings = response.data.filter(
          (listing) => listing.price <= currentFilters.maxPrice,
        );

        setListings(filteredListings);
        setMessage(`목록 ${filteredListings.length}개 조회 성공`);

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        setMessage(
          '목록 조회 실패. 서버 상태를 확인하거나 필터 조건을 확인하세요.',
        );
        setListings([]);
      }
    },
    [filters],
  );

  useEffect(() => {
    const storedToken = localStorage.getItem('access_token');
    setToken(storedToken);
    handleFetchListings(storedToken || undefined, filters);
  }, [handleFetchListings, filters]);

  const handleAuthSuccess = (newToken: string, msg: string) => {
    if (newToken) {
      localStorage.setItem('access_token', newToken);
      setToken(newToken);
    }
    setMessage(msg);
    handleFetchListings();
  };

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
    setMessage('로그아웃 되었습니다. 다시 로그인 해주세요.');
  };

  const openLoginModal = () => {
    setIsLoginModal(true);
    setIsDialogOpen(true);
  };

  const openRegisterModal = () => {
    setIsLoginModal(false);
    setIsDialogOpen(true);
  };

  const handleCreateListing = async () => {
    if (!token) {
      setMessage('에러: 방을 등록하려면 먼저 로그인해야 합니다.');
      return;
    }
    const { title, city, district, price, type, description } = newListing;

    if (!title || !city || !district || !price || !type || !description) {
      setMessage('에러: 모든 필드를 채워주세요.');
      return;
    }

    try {
      const response = await axios.post<Listing>(
        `${API_BASE_URL}/listings`,
        {
          ...newListing,
          price: Number(price),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setMessage(`'${title}' 등록 성공!`);
      setNewListing({
        title: '',
        city: '',
        district: '',
        price: '',
        type: '',
        description: '',
      });
      handleFetchListings();
      return response.data;
    } catch (error) {
      const errorMsg =
        axios.isAxiosError(error) && error.response
          ? error.response.data.message || '유효성 검사 실패 또는 서버 오류'
          : '네트워크 오류';
      setMessage(`글 등록 실패: ${errorMsg}`);
      console.error('Create Error:', error);
    }
  };

  const value = {
    listings,
    message,
    token,
    filters,
    newListing,
    isDialogOpen,
    isLoginModal,
    setListings,
    setMessage,
    setToken,
    setFilters,
    setNewListing,
    setIsDialogOpen,
    setIsLoginModal,
    handleFetchListings,
    handleCreateListing,
    handleAuthSuccess,
    handleLogout,
    openLoginModal,
    openRegisterModal,
  };

  return (
    <ListingsContext.Provider value={value}>
      {children}
    </ListingsContext.Provider>
  );
};

// --- CUSTOM HOOK ---
// eslint-disable-next-line react-refresh/only-export-components
export const useListings = () => {
  const context = useContext(ListingsContext);
  if (context === undefined) {
    throw new Error('useListings must be used within a ListingsProvider');
  }
  return context;
};
