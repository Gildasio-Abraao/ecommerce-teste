'use client';
import Banner from '@/components/Banner';
import { FilterBar } from '@/components/FilterBar';
import { Layout } from '@/components/Layout';
import { Loading } from '@/components/Loading';
import ProductGrid from '@/components/Product/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { ReactElement } from 'react';

export default function Ofertas(): ReactElement {
  const { products, total, loadMore, hasMore, loading, categories, setCategory, category } = useProducts([]);

  return (
    <Layout>
      <Banner
        imageURL="/banner-moda.jpg"
        title="Ofertas da Semana"
        description="Até 50% de desconto em produtos selecionados"
        alt="Moda"
      />

      <div className="text-right mb-2">
        <div className="text-sm text-gray-500 font-bold">{total} produtos</div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {loading ? (
          <Loading />
        ) : (
          <>
            <FilterBar
              categories={categories}
              onSelect={setCategory}
              current={category ? category : 'Todas'}
            />
            <ProductGrid products={products} />
          </>
        )}
      </div>

      {hasMore ? (
        <div className="mt-6 flex items-center justify-center">
          <button
            onClick={loadMore}
            className="px-4 py-2 bg-[#7ebea3] text-white rounded-md hover:bg-[#7ebea3] focus:outline-none cursor-pointer"
          >
            Carregar mais
          </button>
        </div>
      ) : null}
    </Layout>
  );
}
