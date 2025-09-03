
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Order, Product } from '../types';
import { CashIcon, ClockIcon, ShoppingCartIcon } from './IconComponents';

interface DashboardViewProps {
  products: Product[];
  orders: Order[];
}

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex items-center space-x-4">
        <div className="bg-emerald-500 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    </div>
);

const DashboardView: React.FC<DashboardViewProps> = ({ products, orders }) => {
    
    const paidOrders = useMemo(() => orders.filter(o => o.status === 'Paid'), [orders]);

    const totalRevenue = useMemo(() => paidOrders.reduce((sum, order) => sum + order.total, 0), [paidOrders]);
    const totalOrders = paidOrders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    const bestSellingItems = useMemo(() => {
        const itemSales: { [key: string]: { name: string; quantity: number; revenue: number } } = {};
        paidOrders.forEach(order => {
            order.items.forEach(item => {
                if (!itemSales[item.id]) {
                    itemSales[item.id] = { name: item.name, quantity: 0, revenue: 0 };
                }
                itemSales[item.id].quantity += item.quantity;
                itemSales[item.id].revenue += item.quantity * item.price;
            });
        });
        return Object.values(itemSales)
            .sort((a, b) => b.quantity - a.quantity)
            .slice(0, 5);
    }, [paidOrders]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={<CashIcon />} />
                <StatCard title="Total Orders" value={totalOrders.toString()} icon={<ShoppingCartIcon />} />
                <StatCard title="Average Order Value" value={`$${averageOrderValue.toFixed(2)}`} icon={<ClockIcon />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-emerald-300">Best Selling Items (by Quantity)</h3>
                    <div style={{ width: '100%', height: 300 }}>
                      <ResponsiveContainer>
                          <BarChart data={bestSellingItems} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                              <XAxis dataKey="name" stroke="#A0AEC0" />
                              <YAxis stroke="#A0AEC0" />
                              <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: 'none' }} cursor={{fill: '#4A5568'}}/>
                              <Legend />
                              <Bar dataKey="quantity" fill="#34D399" />
                          </BarChart>
                      </ResponsiveContainer>
                    </div>
                </div>

                <div className="lg:col-span-2 bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-emerald-300">Recent Transactions</h3>
                    <div className="space-y-3 overflow-y-auto max-h-[280px]">
                        {paidOrders.slice(0, 10).map(order => (
                            <div key={order.id} className="flex justify-between items-center bg-gray-700 p-3 rounded-md">
                                <div>
                                    <p className="font-semibold">{order.id}</p>
                                    <p className="text-xs text-gray-400">{new Date(order.timestamp).toLocaleString()}</p>
                                </div>
                                <p className="font-bold text-emerald-400">${order.total.toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
