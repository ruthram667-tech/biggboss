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
  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
  updateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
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
      { name: 'Beige Linen Pants', size: '32', color: 'Beige', quantity: 1, price: 1099 },
    ],
  },
];

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [lang, setLangState] = useState<Lang>('en');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on client
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('bb_cart');
      const savedWishlist = localStorage.getItem('bb_wishlist');
      const savedLang = localStorage.getItem('bb_lang') as Lang | null;
      const savedUser = localStorage.getItem('bb_user');
      const savedProducts = localStorage.getItem('bb_products');
      const savedOrders = localStorage.getItem('bb_orders');

      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
      if (savedLang === 'en' || savedLang === 'ta') setLangState(savedLang);
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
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
    localStorage.setItem('bb_products', JSON.stringify(products));
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem('bb_orders', JSON.stringify(orders));
  }, [orders, hydrated]);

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
  const logout = useCallback(() => setUser(null), []);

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
        orders,
        addOrder,
        updateOrderStatus,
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
