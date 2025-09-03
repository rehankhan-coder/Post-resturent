
import React from 'react';
import { Order, OrderStatus } from '../types';

interface KitchenViewProps {
  orders: Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const KitchenOrderCard: React.FC<{ order: Order, updateOrderStatus: (orderId:string, status: OrderStatus) => void }> = ({ order, updateOrderStatus }) => {
    const getStatusColor = (status: OrderStatus) => {
        switch(status) {
            case OrderStatus.SentToKitchen: return 'border-blue-500';
            case OrderStatus.Preparing: return 'border-yellow-500';
            case OrderStatus.Ready: return 'border-green-500';
            default: return 'border-gray-600';
        }
    }
    
    return (
        <div className={`bg-gray-800 rounded-lg shadow-lg p-4 border-l-4 ${getStatusColor(order.status)} flex flex-col`}>
            <div className="flex justify-between items-start mb-2">
                <div>
                    <h3 className="font-bold text-lg text-emerald-300">Table {order.tableId}</h3>
                    <p className="text-xs text-gray-400">{new Date(order.timestamp).toLocaleTimeString()}</p>
                </div>
                <span className="font-semibold text-sm">{order.status}</span>
            </div>
            <ul className="space-y-1 my-2 flex-grow text-sm">
                {order.items.map(item => (
                    <li key={item.id} className="flex justify-between">
                        <span>{item.quantity} x {item.name}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-4 flex gap-2">
                {order.status === OrderStatus.SentToKitchen && (
                    <button onClick={() => updateOrderStatus(order.id, OrderStatus.Preparing)} className="w-full bg-yellow-600 hover:bg-yellow-500 text-white font-bold py-2 px-4 rounded transition-colors">Start Preparing</button>
                )}
                {order.status === OrderStatus.Preparing && (
                    <button onClick={() => updateOrderStatus(order.id, OrderStatus.Ready)} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded transition-colors">Mark as Ready</button>
                )}
            </div>
        </div>
    );
}

export const KitchenView: React.FC<KitchenViewProps> = ({ orders, updateOrderStatus }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-emerald-300">Kitchen Orders</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {orders.length === 0 ? (
          <p className="text-gray-400 col-span-full text-center mt-8">No active orders for the kitchen.</p>
        ) : (
          orders.map(order => <KitchenOrderCard key={order.id} order={order} updateOrderStatus={updateOrderStatus} />)
        )}
      </div>
    </div>
  );
};
