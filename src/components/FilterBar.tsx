import { IFilterBarProps } from '@/types/components/IFilterBarProps';
import { ReactElement } from 'react';

export function FilterBar({ categories, current, onSelect }: IFilterBarProps): ReactElement {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Categorias</h2>
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onSelect(category)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer 
                  ${
                    current === category
                      ? 'bg-gray-400 text-white font-semibold'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
