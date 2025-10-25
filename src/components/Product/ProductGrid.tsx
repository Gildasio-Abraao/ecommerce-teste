import { IProduct } from '@/types/IProduct';
import { ReactElement } from 'react';
import { ProductCard } from './ProductCard';

export default function ProductGrid({ products }: { products: IProduct[] }): ReactElement {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">
      {products.map((product) => (
        <ProductCard
          category={product.category}
          description={product.description}
          id={product.id}
          image={product.image}
          price={product.price}
          title={product.title}
          key={product.id}
        />
      ))}
    </div>
  );
}
