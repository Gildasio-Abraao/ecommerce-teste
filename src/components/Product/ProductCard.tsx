import { IProduct } from '@/types/IProduct';
import Image from 'next/image';

export function ProductCard(product: IProduct) {
  return (
    <div
      key={product.id}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
      data-product-id={product.id}
      data-product-name={product.title}
    >
      <div className="relative h-64 overflow-hidden bg-gray-200">
        <Image
          src={product.image}
          alt={product.title}
          fill
          priority
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{product.title}</h3>

        <p className="text-sm text-gray-500 mb-3">{product.category}</p>

        <div className="mt-auto">
          <p className="text-2xl font-bold text-black-600 mb-4">
            R$ {product.price.toFixed(2).replace('.', ',')}
          </p>

          <button className="w-full bg-[#53a08e] hover:bg-[#4c8f7f] text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 active:scale-95 transform cursor-pointer">
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
}
