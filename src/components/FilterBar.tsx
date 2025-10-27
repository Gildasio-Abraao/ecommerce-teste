import { IFilterBarProps } from '@/types/components/IFilterBarProps';
import { ReactElement, useState } from 'react';

export function FilterBar({ categories, current, onSelect }: IFilterBarProps): ReactElement {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (category: string) => {
    onSelect(category);
    setIsOpen(false);
  };

  return (
    <>
      <div className="block md:hidden mb-4">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="filter-categories-mobile"
          onClick={() => setIsOpen((s) => !s)}
          className="w-full bg-white rounded-lg shadow-md p-4 flex items-center justify-between"
        >
          <span className="text-lg font-bold text-gray-800">Categorias</span>
          <svg
            className={`w-5 h-5 text-gray-600 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {
          isOpen && (
            <div id="filter-categories-mobile" className="bg-white rounded-b-lg shadow-md p-4 mt-2">
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleSelect(category)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer 
                    ${current === category
                        ? 'bg-[#7ebea3] text-white font-semibold'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )
        }
      </div>

      <aside className="hidden md:block w-full lg:w-64 flex-shrink-0">
        <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Categorias</h2>
          <div className="space-y-2">
            {
              categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onSelect(category)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer 
                  ${current === category
                      ? 'bg-[#7ebea3] text-white font-semibold'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {category}
                </button>
              ))
            }
          </div>
        </div>
      </aside>
    </>
  );
}
