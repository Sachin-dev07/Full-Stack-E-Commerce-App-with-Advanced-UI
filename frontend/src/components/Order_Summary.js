import React from 'react';
import { ArrowRight, Truck, ShieldCheck } from 'lucide-react';

const OrderSummary = ({ subtotal, shipping, tax, total }) => {
  return (
    <div className="w-full max-w-md space-y-4">
      {/* Main Summary Card */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>
        
        {/* Price Breakdown */}
        <div className="space-y-4 mb-8">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Estimated Shipping</span>
            <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax (8%)</span>
            <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
          </div>
          
          <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg flex items-center justify-center transition-colors">
            Proceed to Checkout
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
          <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-900 font-semibold py-4 rounded-lg transition-colors border border-gray-200">
            Continue Shopping
          </button>
        </div>

        {/* Promo Code Section */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Promo Code
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Enter code" 
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="bg-gray-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-black transition-colors">
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50/50 p-4 rounded-lg flex flex-col items-center text-center space-y-2 border border-gray-100">
          <Truck className="h-6 w-6 text-blue-600" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Free Delivery Over $500</span>
        </div>
        <div className="bg-gray-50/50 p-4 rounded-lg flex flex-col items-center text-center space-y-2 border border-gray-100">
          <ShieldCheck className="h-6 w-6 text-blue-600" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500">Secure Payment</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;