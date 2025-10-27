import { useEffect, useMemo, useState } from 'react';
import { IProduct } from '@/types/IProduct';
import * as api from '@/utils/ApiClient';

export function useProducts(initialProducts: IProduct[] = []) {
  const [allProducts, setAllProducts] = useState<IProduct[]>(initialProducts);
  const [displayCount, setDisplayCount] = useState(6);
  const [category, setCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    async function load() {
      if (initialProducts.length === 0) {
        setLoading(true);

        try {
          const products = await api.fetchProducts('/products');

          setAllProducts(products);
        } finally {
          setLoading(false);
        }
      }
    }

    load();
  }, [initialProducts.length]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const productsCategories = await api.fetchCategories('/products/categories');

        setCategories(productsCategories);
      } catch (e) {
        console.error(e);
      }
    }

    loadCategories();
  }, []);

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      if (category && category !== 'Todas' && p.category !== category) return false;
      return true;
    });
  }, [allProducts, category]);
  const visible = filtered.slice(0, displayCount);
  const loadMore = () => setDisplayCount((prev) => prev + 6);

  return {
    products: visible,
    total: filtered.length,
    loadMore,
    hasMore: visible.length < filtered.length,
    loading,
    categories: ['Todas', ...categories],
    setCategory,
    category,
  };
}
