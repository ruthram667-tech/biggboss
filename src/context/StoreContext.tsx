'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { SAMPLE_PRODUCTS, type Product } from '@/lib/constants';
import { TRANSLATIONS, type Lang } from '@/lib/i18n';

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isAdmin?: boolean;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  town: string;
  paymentMethod: 'UPI / Razorpay' | 'Cash on Delivery';
  total: number;
  status: 'Pending' | 'Packed' | 'Shipped' | 'Delivered';
  createdAt: string;
  items: { name: string; size: string; color: string; quantity: number; price: number }[];
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;

  user: UserProfile | null;
  login: (user: UserProfile) => void;
  logout: () => void;

  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;

  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
  updateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;

  visitorCount: number;
  folderViews: Record<string, number>;
  trackProductView: (productId: string) => void;
  trackFolderView: (folderName: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'BB-1042',
    customerName: 'Karthik Raja',
    phone: '+91 98421 11223',
    address: '14 Gandhi Nagar, Near Bus Stand',
    town: 'Periyakulam',
    paymentMethod: 'UPI / Razorpay',
    total: 1499,
    status: 'Packed',
    createdAt: '2026-11-28 11:20 AM',
    items: [{ name: 'Rust Bomber Jacket', size: 'L', color: 'Rust', quantity: 1, price: 1499 }],
  },
  {
    id: 'BB-1041',
    customerName: 'Surya Prakash',
    phone: '+91 97890 44556',
    address: '82 Bazaar Street',
    town: 'Batlagundu',
    paymentMethod: 'Cash on Delivery',
    total: 1698,
    status: 'Delivered',
    createdAt: '2026-11-27 04:45 PM',
    items: [
      { name: 'Neon Yellow Oversized Tee', size: 'M', color: 'Yellow', quantity: 1, price: 599 },
      { name: 'Beige Linen Cotton Pants', size: '32', color: 'Beige', quantity: 1, price: 1099 },
    ],
  },
  {
    id: 'BB-1040',
    customerName: 'Aravind Kumar',
    phone: '+91 99440 22331',
    address: '5 Anna Nagar Main Road',
    town: 'Theni',
    paymentMethod: 'UPI / Razorpay',
    total: 1848,
    status: 'Shipped',
    createdAt: '2026-11-26 02:15 PM',
    items: [
      { name: 'Classic Black Plain Shirt', size: 'L', color: 'Black', quantity: 1, price: 899 },
      { name: 'Navy Checked Casual Shirt', size: 'L', color: 'Navy', quantity: 1, price: 949 },
    ],
  },
];

const INITIAL_FOLDER_VIEWS: Record<string, number> = {
  'plain-shirts': 241,
  'checked-shirts': 112,
  'striped-shirts': 89,
  'printed-tie-dye-shirts': 74,
  'normal-pants': 68,
  'cotton-pants': 118,
  'lycra-pants': 81,
  'baggy-pants': 104,
  jeans: 92,
};

const DATA_VERSION = '3';
const PRODUCTS_STORAGE_KEY = 'bb_products_v3';
const FOLDER_VIEWS_STORAGE_KEY = 'bb_folder_views_v3';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [lang, setLangState] = useState<Lang>('en');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [visitorCount, setVisitorCount] = useState<number>(1248);
  const [folderViews, setFolderViews] = useState<Record<string, number>>(INITIAL_FOLDER_VIEWS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const savedVersion = localStorage.getItem('bb_data_version');
        if (savedVersion !== DATA_VERSION) {
          localStorage.removeItem('bb_products');
          localStorage.removeItem('bb_products_v2');
          localStorage.removeItem('bb_folder_views');
          localStorage.setItem('bb_data_version', DATA_VERSION);
        }

        const savedCart = localStorage.getItem('bb_cart');
        const savedWishlist = localStorage.getItem('bb_wishlist');
        const savedLang = localStorage.getItem('bb_lang') as Lang | null;
        const savedUser = localStorage.getItem('bb_user');
        const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
        const savedOrders = localStorage.getItem('bb_orders');
        const savedVisitors = localStorage.getItem('bb_visitors');
        const savedFolderViews = localStorage.getItem(FOLDER_VIEWS_STORAGE_KEY);

        if (savedCart) setCart(JSON.parse(savedCart));
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        if (savedLang === 'en' || savedLang === 'ta') setLangState(savedLang);
        if (savedUser) setUser(JSON.parse(savedUser));
        if (savedProducts) setProducts(JSON.parse(savedProducts));
        if (savedOrders) setOrders(JSON.parse(savedOrders));
        if (savedFolderViews) setFolderViews(JSON.parse(savedFolderViews));

        const baseVisitors = savedVisitors ? Number(savedVisitors) : 1248;
        if (!sessionStorage.getItem('bb_visited')) {
          sessionStorage.setItem('bb_visited', '1');
          const nextVisitors = baseVisitors + 1;
          setVisitorCount(nextVisitors);
          localStorage.setItem('bb_visitors', String(nextVisitors));
        } else {
          setVisitorCount(baseVisitors);
        }
      } catch {
        // Ignore storage errors
      } finally {
        if (!cancelled) setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('bb_cart', JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('bb_wishlist', JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('bb_lang', lang);
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (user) localStorage.setItem('bb_user', JSON.stringify(user));
    else localStorage.removeItem('bb_user');
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('bb_orders', JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(FOLDER_VIEWS_STORAGE_KEY, JSON.stringify(folderViews));
  }, [folderViews, hydrated]);

  const addToCart = useCallback(
    (product: Product, size: string, color: string, quantity = 1) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.product.id === product.id && item.size === size && item.color === color
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
          return updated;
        }
        return [...prev, { product, size, color, quantity }];
      });
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.size === size && item.color === color)
      )
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, size, color);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.product.id === productId && item.size === size && item.color === color
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const setLang = useCallback((nextLang: Lang) => setLangState(nextLang), []);

  const t = useCallback(
    (key: string) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key,
    [lang]
  );

  const login = useCallback((profile: UserProfile) => setUser(profile), []);
  const logout = useCallback(() => {
    setUser(null);
    fetch('/api/admin/session', { method: 'DELETE' }).catch(() => {});
  }, []);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const updateProduct = useCallback((updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const addOrder = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderRecord['status']) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
    },
    []
  );

  const trackProductView = useCallback((productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, views: (p.views ?? 0) + 1 } : p))
    );
  }, []);

  const trackFolderView = useCallback((folderName: string) => {
    if (!folderName) return;
    setFolderViews((prev) => ({
      ...prev,
      [folderName]: (prev[folderName] ?? 0) + 1,
    }));
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        wishlist,
        toggleWishlist,
        isWishlisted,
        isSearchOpen,
        setIsSearchOpen,
        lang,
        setLang,
        t,
        user,
        login,
        logout,
        products,
        setProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        orders,
        addOrder,
        updateOrderStatus,
        visitorCount,
        folderViews,
        trackProductView,
        trackFolderView,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }
  return ctx;
}
