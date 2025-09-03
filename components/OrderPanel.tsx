
import React from 'react';
import { Order, OrderStatus } from '../types';
import { TAX_RATE } from '../constants';
import { SendIcon } from './IconComponents';

interface OrderPanelProps {
  order: Order;
  tableName: string;
  onUpdateQuantity: (productId: number, newQuantity: number) => void;
  onPay: () => void;
  onSubmitToKitchen: () => void;
}

const OrderPanel: React.FC<OrderPanelProps> = ({ order, tableName, onUpdateQuantity, onPay, onSubmitToKitchen }) => {
  const tax = order.subtotal * TAX_RATE;
  const total = order.subtotal + tax;
  const canSubmit = order.status === OrderStatus.Pending && order.items.length > 0;

  const getStatusChip = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.Pending: return <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-gray-700 text-gray-300">Pending</span>;
      case OrderStatus.SentToKitchen: return <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-blue-900 text-blue-300">In Kitchen</span>;
      case OrderStatus.Preparing: return <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-yellow-900 text-yellow-300">Preparing</span>;
      case OrderStatus.Ready: return <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-green-900 text-green-300">Ready</span>;
      default: return <span className="text-xs font-medium px-2.5 py-0.5 rounded bg-gray-700 text-gray-300">{status}</span>;
    }
  }

  return (
    <div className="flex flex-col h-full bg-gray-800 text-white">
      <div className="p-4 border-b border-gray-700">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-emerald-300">{tableName}</h2>
          {getStatusChip(order.status)}
        </div>
        <p className="text-xs text-gray-400">Order ID: {order.id}</p>
      </div>

      <div className="flex-grow p-4 overflow-y-auto">
        {order.items.length === 0 ? (
          <p className="text-gray-400 text-center mt-8">No items in this order yet.</p>
        ) : (
          <ul className="space-y-3">
            {order.items.map(item => (
              <li key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-400">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 rounded-full bg-gray-600 hover:bg-gray-500">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 rounded-full bg-gray-600 hover:bg-gray-500">+</button>
                  <span className="w-16 text-right font-bold text-emerald-400">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="p-4 border-t border-gray-700 bg-gray-900">
        <div className="space-y-2 text-sm mb-4">
          <div className="flex justify-between">
            <span className="text-gray-400">Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Tax ({ (TAX_RATE * 100).toFixed(1) }%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-emerald-400">${total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
              onClick={onSubmitToKitchen}
              disabled={!canSubmit}
              className={`w-full flex justify-center items-center gap-2 py-3 rounded-lg font-semibold transition-colors duration-200 ${
                  canSubmit
                  ? 'bg-blue-600 text-white hover:bg-blue-500'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              <SendIcon />
              Send to Kitchen
            </button>
            <button
              onClick={onPay}
              disabled={order.items.length === 0}
              className={`w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${
                  order.items.length > 0
                  ? 'bg-emerald-500 text-white hover:bg-emerald-400'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              Pay
            </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPanel;
