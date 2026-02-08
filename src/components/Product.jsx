import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../Store/cartSlice'

const Product = ({ data }) => {
  const { title, price, image, category, rating, description } = data;
  const dispatch = useDispatch();
  const handleAdd = (i) => {
    dispatch(addToCart(i));

  }

  return (
    <div className="group flex flex-col justify-between h-full bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">

      <div className="relative w-full h-64 p-4 flex items-center justify-center bg-white group-hover:scale-105 transition-transform duration-300">
        <img
          src={image}
          alt={title}
          className="max-h-full max-w-full object-contain"
        />
      </div>


      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs text-gray-500 uppercase tracking-wider mb-1">{category}</span>
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-2" title={title}>
          {title}
        </h3>


        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className={`w-4 h-4 ${i < Math.round(rating.rate) ? 'fill-current' : 'text-gray-300 fill-current'}`} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({rating.count})</span>
        </div>


        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-lg font-bold text-gray-900">${price}</span>
          <button onClick={() => handleAdd(data)} className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-4 py-2 text-center transition-colors cursor-pointer">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Product;