
import React, { useState, useEffect } from 'react';
import { AppView, UserRole } from '../types';
import { BarChartIcon, CashRegisterIcon, UserIcon, UtensilsCrossedIcon } from './IconComponents';

interface HeaderProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  currentUserRole: UserRole;
  setCurrentUserRole: (role: UserRole) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView, currentUserRole, setCurrentUserRole }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timerId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timerId);
  }, []);

  const navItems = [
    { view: AppView.POS, label: 'POS', icon: <CashRegisterIcon />, roles: [UserRole.Manager, UserRole.Cashier] },
    { view: AppView.Dashboard, label: 'Dashboard', icon: <BarChartIcon />, roles: [UserRole.Manager] },
    { view: AppView.Kitchen, label: 'Kitchen View', icon: <UtensilsCrossedIcon />, roles: [UserRole.Manager, UserRole.Kitchen] },
  ];

  return (
    <header className="bg-gray-800 shadow-lg p-4 flex justify-between items-center">
      <div className="flex items-center space-x-6">
        <h1 className="text-2xl font-bold text-emerald-400">Zenith POS</h1>
        <nav className="flex space-x-2">
          {navItems.filter(item => item.roles.includes(currentUserRole)).map(item => (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                currentView === item.view
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <div className="font-mono text-lg">{time.toLocaleTimeString()}</div>
          <div className="text-xs text-gray-400">{time.toLocaleDateString()}</div>
        </div>
        <div className="relative">
          <div className="flex items-center space-x-2 p-2 bg-gray-700 rounded-md">
            <UserIcon />
            <select
              value={currentUserRole}
              onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
              className="bg-transparent border-none text-white focus:ring-0"
            >
              {Object.values(UserRole).map(role => (
                <option key={role} value={role} className="bg-gray-800">{role}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
