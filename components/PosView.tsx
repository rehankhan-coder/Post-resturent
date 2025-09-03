
import React, { useState, useMemo } from 'react';
import { Product, Table, Order, Category, OrderItem } from '../types';
import MenuGrid from './MenuGrid';
import OrderPanel from './OrderPanel';
import PaymentModal from './PaymentModal';

interface PosViewProps {
  products: Product[];
  tables: Table[];
  activeOrders: Order[];
  createOrder: (tableId: number) => string;
  updateOrder: (orderId: string, updatedItems: OrderItem[]) => void;
  processPayment: (orderId: string, tip: number) => void;
  submitOrderToKitchen: (orderId: string) => void;
}

const PosView: React.FC<PosViewProps> = ({ products, tables, activeOrders, createOrder, updateOrder, processPayment, submitOrderToKitchen }) => {
  const [selectedTableId, setSelectedTableId] = useState<number | null>(tables[0]?.id || null);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);

  const selectedTable = useMemo(() => tables.find(t => t.id === selectedTableId), [tables, selectedTableId]);
  
  const currentOrder = useMemo(() => {
    if (!selectedTable || !selectedTable.orderId) return null;
    return activeOrders.find(o => o.id === selectedTable.orderId) || null;
  }, [selectedTable, activeOrders]);
  
  const handleTableSelect = (tableId: number) => {
    setSelectedTableId(tableId);
    const table = tables.find(t => t.id === tableId);
    if (table?.status === 'available') {
      createOrder(tableId);
    }
  };

  const handleAddItem = (product: Product) => {
    if (!currentOrder) return;
    const existingItem = currentOrder.items.find(item => item.id === product.id);
    let newItems;
    if (existingItem) {
      newItems = currentOrder.items.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      newItems = [...currentOrder.items, { ...product, quantity: 1 }];
    }
    updateOrder(currentOrder.id, newItems);
  };

  const handleUpdateItemQuantity = (productId: number, newQuantity: number) => {
    if (!currentOrder) return;
    if (newQuantity <= 0) {
      const newItems = currentOrder.items.filter(item => item.id !== productId);
      updateOrder(currentOrder.id, newItems);
    } else {
      const newItems = currentOrder.items.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      );
      updateOrder(currentOrder.id, newItems);
    }
  };
  
  const handleOpenPayment = () => {
    if (currentOrder && currentOrder.items.length > 0) {
      setPaymentModalOpen(true);
    }
  };

  const handleProcessPayment = (tip: number) => {
    if (currentOrder) {
      processPayment(currentOrder.id, tip);
      setPaymentModalOpen(false);
      // Optional: switch to the next available table
      const nextAvailableTable = tables.find(t => t.status === 'available');
      setSelectedTableId(nextAvailableTable ? nextAvailableTable.id : null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6 h-[calc(100vh-100px)]">
      <div className="lg:col-span-2 xl:col-span-3 flex flex-col gap-4">
        {/* Table Selector */}
        <div className="bg-gray-800 p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-3 text-emerald-300">Tables</h2>
          <div className="flex flex-wrap gap-2">
            {tables.map(table => (
              <button
                key={table.id}
                onClick={() => handleTableSelect(table.id)}
                className={`px-4 py-2 rounded-md font-semibold transition-all duration-200 text-sm transform hover:scale-105 ${
                  selectedTableId === table.id
                    ? 'bg-emerald-500 text-white ring-2 ring-emerald-300 shadow-lg'
                    : table.status === 'occupied'
                    ? 'bg-red-700 text-white hover:bg-red-600'
                    : 'bg-gray-600 text-gray-200 hover:bg-gray-500'
                }`}
              >
                {table.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Menu Grid */}
        <div className="flex-grow bg-gray-800 p-4 rounded-lg shadow-md overflow-y-auto">
          {selectedTable ? (
            <MenuGrid products={products} onAddItem={handleAddItem} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-400 text-2xl">Please select a table to start an order.</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Order Panel */}
      <div className="bg-gray-800 rounded-lg shadow-md lg:col-span-1 xl:col-span-1">
        {selectedTable && currentOrder ? (
          <OrderPanel
            order={currentOrder}
            tableName={selectedTable.name}
            onUpdateQuantity={handleUpdateItemQuantity}
            onPay={handleOpenPayment}
            onSubmitToKitchen={() => submitOrderToKitchen(currentOrder.id)}
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400 text-center p-4">Select a table to view the order.</p>
          </div>
        )}
      </div>

      {isPaymentModalOpen && currentOrder && (
        <PaymentModal
          order={currentOrder}
          onClose={() => setPaymentModalOpen(false)}
          onConfirmPayment={handleProcessPayment}
        />
      )}
    </div>
  );
};

export default PosView;
