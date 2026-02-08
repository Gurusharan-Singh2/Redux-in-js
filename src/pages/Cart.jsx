
import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart } from '../Store/cartSlice';

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <a href="/" className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
          Start Shopping
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h2>

      <div className="flex flex-col lg:flex-row gap-8">

        <div className="lg:w-2/3">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col sm:flex-row items-center gap-4 transition-all hover:shadow-md">
                <div className="w-24 h-24 flex-shrink-0 bg-white p-2 rounded-md border border-gray-100 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-full max-h-full object-contain"
                  />
                </div>

                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-1 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm mb-2 capitalize">{item.category}</p>
                  <div className="font-bold text-lg text-blue-600">${item.price}</div>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg font-medium transition-colors text-sm w-full sm:w-auto"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 sticky top-24">
            <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Order Summary</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.length} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg text-gray-800">
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 focus:ring-4 focus:ring-blue-100">
              Proceed to Checkout
            </button>
            <div className="mt-4 text-center">
              <a href="/" className="text-sm text-gray-500 hover:text-blue-600 underline">
                Continue Shopping
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart