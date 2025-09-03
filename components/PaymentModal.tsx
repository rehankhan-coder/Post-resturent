
import React, { useState } from 'react';
import { Order } from '../types';
import { TAX_RATE } from '../constants';

interface PaymentModalProps {
  order: Order;
  onClose: () => void;
  onConfirmPayment: (tip: number) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ order, onClose, onConfirmPayment }) => {
  const [tipPercentage, setTipPercentage] = useState(18);
  const [customTip, setCustomTip] = useState<number | string>('');

  const tax = order.subtotal * TAX_RATE;
  
  let tipAmount: number;
  if (customTip !== '') {
    tipAmount = typeof customTip === 'string' ? parseFloat(customTip) || 0 : customTip;
  } else {
    tipAmount = order.subtotal * (tipPercentage / 100);
  }

  const total = order.subtotal + tax + tipAmount;

  const handleConfirm = () => {
    onConfirmPayment(tipAmount);
  };
  
  const tipOptions = [15, 18, 20];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-md m-4">
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-emerald-300">Payment</h2>
          <p className="text-gray-400">Order ID: {order.id}</p>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="bg-gray-900 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Order Summary</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Tax</span><span>${tax.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Tip</span><span>${tipAmount.toFixed(2)}</span></div>
              <hr className="border-gray-600 my-2"/>
              <div className="flex justify-between text-xl font-bold"><span className="text-emerald-300">Total</span><span className="text-emerald-300">${total.toFixed(2)}</span></div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Add a Tip</h3>
            <div className="flex gap-2">
              {tipOptions.map(p => (
                <button
                  key={p}
                  onClick={() => { setTipPercentage(p); setCustomTip(''); }}
                  className={`flex-1 py-2 rounded-md transition-colors ${tipPercentage === p && customTip === '' ? 'bg-emerald-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
                >
                  {p}%
                </button>
              ))}
               <input
                  type="number"
                  placeholder="Custom"
                  value={customTip}
                  onChange={(e) => { setCustomTip(e.target.value); setTipPercentage(0); }}
                  className="flex-1 py-2 rounded-md bg-gray-700 text-center focus:ring-emerald-500 focus:border-emerald-500"
                />
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-900 rounded-b-lg flex gap-4">
          <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-600 text-gray-200 hover:bg-gray-500 transition-colors">
            Cancel
          </button>
          <button onClick={handleConfirm} className="w-full py-3 rounded-lg font-semibold bg-emerald-500 text-white hover:bg-emerald-400 transition-colors">
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
