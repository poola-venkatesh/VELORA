import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '@/data/products';
import { readStorage, STORAGE_KEYS, writeStorage } from '@/services/storageService';
import { CartItem, Product } from '@/types';
import { useToast } from './ToastContext';

export const FREE_SHIPPING_THRESHOLD = 4999;
export const STANDARD_SHIPPING_FEE = 249;

export interface DetailedCartItem extends CartItem {
  product: Product;
  lineTotal: number;
}

interface StoreContextValue {
  cart: CartItem[];
  detailedCart: DetailedCartItem[];
  wishlist: string[];
  wishlistProducts: Product[];
  itemCount: number;
  subtotal: number;
  estimatedDelivery: number;
  totalAmount: number;
  isCartDrawerOpen: boolean;
  isSearchOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  addToCart: (productId: string, variant?: string, quantity?: number, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, variant: string) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(STORAGE_KEYS.WISHLIST, []));
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  const addToCart = useCallback(
    (productId: string, variant?: string, quantity = 1, openDrawer = false) => {
      const product = getProductById(productId);
      if (!product) return;

      const resolvedVariant = variant ?? product.defaultVariant;

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.variant === resolvedVariant
        );
        if (existingIndex >= 0) {
          const next = [...prev];
          next[existingIndex] = {
            ...next[existingIndex],
            quantity: Math.min(20, next[existingIndex].quantity + quantity),
          };
          return next;
        }
        return [
          ...prev,
          {
            productId,
            variant: resolvedVariant,
            quantity: Math.max(1, Math.min(20, quantity)),
            addedAt: new Date().toISOString(),
          },
        ];
      });

      showToast('Added to bag', `${product.name} (${resolvedVariant})`, 'success');
      if (openDrawer) {
        setCartDrawerOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, variant: string) => {
      const product = getProductById(productId);
      setCart((prev) => prev.filter((item) => !(item.productId === productId && item.variant === variant)));
      if (product) {
        showToast('Removed from bag', product.name, 'info');
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback(
    (productId: string, variant: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, variant);
        return;
      }
      const clamped = Math.min(20, Math.max(1, quantity));
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: clamped }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          if (product) showToast('Removed from wishlist', product.name, 'info');
          return prev.filter((id) => id !== productId);
        }
        if (product) showToast('Saved to wishlist', product.name, 'success');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const detailedCart = useMemo<DetailedCartItem[]>(() => {
    return cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
          lineTotal: product.price * item.quantity,
        };
      })
      .filter((item): item is DetailedCartItem => item !== null);
  }, [cart]);

  const wishlistProducts = useMemo<Product[]>(() => {
    return wishlist
      .map((id) => getProductById(id))
      .filter((p): p is Product => p !== undefined);
  }, [wishlist]);

  const itemCount = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.quantity, 0),
    [detailedCart]
  );

  const subtotal = useMemo(
    () => detailedCart.reduce((acc, item) => acc + item.lineTotal, 0),
    [detailedCart]
  );

  const estimatedDelivery = useMemo(() => {
    if (subtotal === 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [subtotal]);

  const totalAmount = subtotal + estimatedDelivery;

  return (
    <StoreContext.Provider
      value={{
        cart,
        detailedCart,
        wishlist,
        wishlistProducts,
        itemCount,
        subtotal,
        estimatedDelivery,
        totalAmount,
        isCartDrawerOpen,
        isSearchOpen,
        setCartDrawerOpen,
        setSearchOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
