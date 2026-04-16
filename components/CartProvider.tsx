"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CartItem } from "@/types/cart";
import { Product } from "@/types/product";

type AddToCartInput = {
  product: Product;
  size: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  total: number;
  isHydrated: boolean;
  addItem: (input: AddToCartInput) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "maison-adham-cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

function buildCartItemId(productId: string, size: string) {
  return `${productId}:${size}`;
}

function createCartItem({ product, size, quantity }: AddToCartInput): CartItem {
  const selectedSize =
    product.sizes.find((item) => item.label === size) || product.sizes[0];

  return {
    id: buildCartItemId(product.id, selectedSize.label),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    category: product.category,
    size: selectedSize.label,
    quantity,
    unitPrice: selectedSize.price,
    totalPrice: selectedSize.price * quantity,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);

      if (stored) {
        setItems(JSON.parse(stored) as CartItem[]);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [isHydrated, items]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const total = items.reduce((sum, item) => sum + item.totalPrice, 0);

    return {
      items,
      itemCount,
      total,
      isHydrated,
      addItem: ({ product, size, quantity }) => {
        const nextItem = createCartItem({ product, size, quantity });

        setItems((current) => {
          const existingItem = current.find((item) => item.id === nextItem.id);

          if (!existingItem) {
            return [...current, nextItem];
          }

          return current.map((item) =>
            item.id === nextItem.id
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                  totalPrice: item.unitPrice * (item.quantity + quantity),
                }
              : item,
          );
        });
      },
      updateQuantity: (id, quantity) => {
        setItems((current) =>
          current.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity,
                  totalPrice: item.unitPrice * quantity,
                }
              : item,
          ),
        );
      },
      removeItem: (id) => {
        setItems((current) => current.filter((item) => item.id !== id));
      },
      clearCart: () => {
        setItems([]);
      },
    };
  }, [isHydrated, items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within CartProvider.");
  }

  return context;
}
