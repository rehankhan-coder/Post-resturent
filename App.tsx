
import React, { useState, useCallback, useMemo } from 'react';
import { Product, Table, Order, UserRole, AppView, OrderItem, OrderStatus } from './types';
import { INITIAL_PRODUCTS, INITIAL_TABLES, TAX_RATE } from './constants';
import Header from './components/Header';
import PosView from './components/PosView';
import DashboardView from './components/DashboardView';
import { KitchenView } from './components/KitchenView';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [tables, setTables] = useState<Table[]>(INITIAL_TABLES);
  const [activeOrders, setActiveOrders] = useState<Order[]>([]);
  const [completedOrders, setCompletedOrders] = useState<Order[]>([]);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>(UserRole.Manager);
  const [currentView, setCurrentView] = useState<AppView>(AppView.POS);

  const createOrder = useCallback((tableId: number) => {
    const newOrderId = `ORD-${Date.now()}`;
    const newOrder: Order = {
      id: newOrderId,
      tableId,
      items: [],
      subtotal: 0,
      tip: 0,
      tax: 0,
      total: 0,
      status: OrderStatus.Pending,
      timestamp: new Date(),
    };

    setActiveOrders(prev => [...prev, newOrder]);
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status: 'occupied', orderId: newOrderId } : t));
    return newOrderId;
  }, []);

  const updateOrder = useCallback((orderId: string, updatedItems: OrderItem[]) => {
    setActiveOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const subtotal = updatedItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
        return { ...order, items: updatedItems, subtotal };
      }
      return order;
    }));
  }, []);
  
  const submitOrderToKitchen = useCallback((orderId: string) => {
    setActiveOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: OrderStatus.SentToKitchen } : order
    ));
  }, []);
  
  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
     setActiveOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status } : order
    ));
  }, []);


  const processPayment = useCallback((orderId: string, tip: number) => {
    const orderToProcess = activeOrders.find(o => o.id === orderId);
    if (!orderToProcess) return;

    const subtotal = orderToProcess.subtotal;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax + tip;
    
    const completedOrder: Order = {
      ...orderToProcess,
      tip,
      tax,
      total,
      status: OrderStatus.Paid,
      timestamp: new Date(),
    };

    // Update stock
    setProducts(prevProducts => {
      const newProducts = [...prevProducts];
      completedOrder.items.forEach(item => {
        const productIndex = newProducts.findIndex(p => p.id === item.id);
        if (productIndex !== -1) {
          newProducts[productIndex].stock -= item.quantity;
        }
      });
      return newProducts;
    });

    setCompletedOrders(prev => [completedOrder, ...prev]);
    setActiveOrders(prev => prev.filter(o => o.id !== orderId));
    setTables(prev => prev.map(t => t.id === completedOrder.tableId ? { ...t, status: 'available', orderId: null } : t));
  }, [activeOrders]);
  
  const activeOrdersForKitchen = useMemo(() => activeOrders.filter(o => o.status !== OrderStatus.Pending && o.status !== OrderStatus.Paid), [activeOrders]);

  const renderView = () => {
    switch (currentView) {
      case AppView.Dashboard:
        return <DashboardView products={products} orders={[...completedOrders, ...activeOrders]} />;
      case AppView.Kitchen:
        return <KitchenView orders={activeOrdersForKitchen} updateOrderStatus={updateOrderStatus} />;
      case AppView.POS:
      default:
        return (
          <PosView
            products={products}
            tables={tables}
            activeOrders={activeOrders}
            createOrder={createOrder}
            updateOrder={updateOrder}
            processPayment={processPayment}
            submitOrderToKitchen={submitOrderToKitchen}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100 font-sans">
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentUserRole={currentUserRole}
        setCurrentUserRole={setCurrentUserRole}
      />
      <main className="flex-grow p-4 lg:p-6">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
