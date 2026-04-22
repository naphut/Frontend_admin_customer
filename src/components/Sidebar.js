import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  HomeIcon,
  ShoppingBagIcon,
  ShoppingCartIcon,
  UsersIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  TagIcon,
  BellIcon,
  MoonIcon,
  SunIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { 
      path: '/', 
      icon: HomeIcon, 
      label: 'Dashboard', 
      color: 'from-blue-400 to-cyan-400',
      activeColor: 'from-blue-500 to-cyan-500'
    },
    { 
      path: '/products', 
      icon: ShoppingBagIcon, 
      label: 'Products', 
      color: 'from-green-400 to-emerald-400',
      activeColor: 'from-green-500 to-emerald-500'
    },
    { 
      path: '/orders', 
      icon: ShoppingCartIcon, 
      label: 'Orders', 
      color: 'from-purple-400 to-pink-400',
      activeColor: 'from-purple-500 to-pink-500'
    },
    { 
      path: '/users', 
      icon: UsersIcon, 
      label: 'Users', 
      color: 'from-yellow-400 to-orange-400',
      activeColor: 'from-yellow-500 to-orange-500'
    },
    { 
      path: '/analytics', 
      icon: ChartBarIcon, 
      label: 'Analytics', 
      color: 'from-red-400 to-rose-400',
      activeColor: 'from-red-500 to-rose-500'
    },
    { 
      path: '/discounts', 
      icon: TagIcon, 
      label: 'Discounts', 
      color: 'from-indigo-400 to-purple-400',
      activeColor: 'from-indigo-500 to-purple-500'
    },
  ];

  const stats = {
    totalSales: '$124.5K',
    visitors: '45.2K',
    orders: '2,345'
  };

  return (
    <>
      <aside 
        className={`relative h-screen transition-all duration-500 ${
          isCollapsed ? 'w-20' : 'w-80'
        }`}
      >
        {/* Main sidebar container with glass effect */}
        <div className={`fixed h-full ${isCollapsed ? 'w-20' : 'w-80'} transition-all duration-500`}>
          {/* Background with gradient and blur */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-black">
            {/* Animated grid background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
            </div>
            
            {/* Glowing orbs */}
            <div className="absolute top-20 -left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-screen filter blur-[80px] opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 -right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-[80px] opacity-20 animate-pulse animation-delay-2000"></div>
          </div>

          {/* Main content */}
          <div className="relative h-full flex flex-col text-white">
            {/* Logo section with holographic effect */}
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} h-20 px-4 border-b border-white/10`}>
              {!isCollapsed && (
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur-md opacity-70 animate-pulse"></div>
                    <div className="relative w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-lg font-black">S</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-lg font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      STYLEHUB
                    </span>
                    <span className="block text-xs text-gray-500">Admin Portal</span>
                  </div>
                </div>
              )}
              
              {/* Collapse button */}
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 flex items-center justify-center group"
              >
                {isCollapsed ? (
                  <ChevronRightIcon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                ) : (
                  <ChevronLeftIcon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                )}
              </button>
            </div>

            {/* Admin Profile with holographic card */}
            <div className={`p-4 ${isCollapsed ? 'px-2' : 'px-4'}`}>
              <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/10 group">
                {/* Scanning line effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-white to-transparent opacity-10 transform -translate-y-full group-hover:translate-y-full transition-transform duration-1000"></div>
                </div>

                <div className="relative p-3">
                  <div className={`flex ${isCollapsed ? 'justify-center' : 'items-center space-x-3'}`}>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur-md opacity-50"></div>
                      <div className="relative w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                        <span className="text-white text-xl font-black">
                          {user?.full_name?.charAt(0) || 'A'}
                        </span>
                      </div>
                      {/* Online indicator */}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900">
                        <div className="absolute inset-0 bg-green-400 rounded-full animate-ping"></div>
                      </div>
                    </div>
                    
                    {!isCollapsed && (
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          {user?.full_name || 'Admin User'}
                        </p>
                        <p className="text-xs text-gray-400 truncate">
                          {user?.email || 'admin@stylehub.com'}
                        </p>
                        <p className="text-xs text-green-400 mt-1 flex items-center">
                          <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1"></span>
                          Online
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            {!isCollapsed && (
              <div className="px-4 mb-4">
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white/5 rounded-lg p-2 text-center border border-white/10">
                    <p className="text-xs text-gray-400">Sales</p>
                    <p className="text-sm font-bold text-green-400">{stats.totalSales}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 text-center border border-white/10">
                    <p className="text-xs text-gray-400">Visitors</p>
                    <p className="text-sm font-bold text-blue-400">{stats.visitors}</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 text-center border border-white/10">
                    <p className="text-xs text-gray-400">Orders</p>
                    <p className="text-sm font-bold text-purple-400">{stats.orders}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent px-3">
              <div className="space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `relative group block ${
                          isCollapsed ? 'px-0' : 'px-3'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <div className={`relative overflow-hidden rounded-xl transition-all duration-300 ${
                          isActive 
                            ? 'bg-gradient-to-r ' + item.activeColor
                            : 'hover:bg-white/5'
                        }`}>
                          {/* Glow effect on hover/active */}
                          <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                            isActive ? 'opacity-20' : ''
                          }`}></div>
                          
                          <div className={`relative flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} py-3 ${isCollapsed ? 'px-0' : 'px-4'}`}>
                            {/* Icon with gradient */}
                            <div className={`relative w-8 h-8 rounded-lg bg-gradient-to-r ${item.color} flex items-center justify-center`}>
                              <Icon className="w-4 h-4 text-white" />
                              {isActive && (
                                <div className={`absolute -inset-0.5 bg-gradient-to-r ${item.color} rounded-lg blur opacity-50 animate-pulse`}></div>
                              )}
                            </div>
                            
                            {!isCollapsed && (
                              <>
                                <span className={`flex-1 text-sm font-medium ${
                                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                                }`}>
                                  {item.label}
                                </span>
                                
                                {/* Active indicator */}
                                {isActive && (
                                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                                )}
                              </>
                            )}
                          </div>

                          {/* Active border effect */}
                          {isActive && !isCollapsed && (
                            <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-blue-400 to-purple-400"></div>
                          )}
                        </div>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </nav>

            {/* Bottom actions */}
            <div className="border-t border-white/10 p-4 space-y-2">
              {/* Notifications */}
              <button className={`relative flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} w-full px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-300 group`}>
                <div className="relative">
                  <BellIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full">
                    <span className="absolute inset-0 bg-red-400 rounded-full animate-ping"></span>
                  </span>
                </div>
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-sm text-gray-400 group-hover:text-white text-left">Notifications</span>
                    <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">3</span>
                  </>
                )}
              </button>

              {/* Settings */}
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  `flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} w-full px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-300 group ${
                    isActive ? 'bg-white/5' : ''
                  }`
                }
              >
                <Cog6ToothIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                {!isCollapsed && (
                  <span className="flex-1 text-sm text-gray-400 group-hover:text-white text-left">Settings</span>
                )}
              </NavLink>

              {/* Dark mode toggle */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} w-full px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-300 group`}
              >
                {isDarkMode ? (
                  <SunIcon className="w-5 h-5 text-yellow-400 group-hover:text-yellow-300 transition-colors" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                )}
                {!isCollapsed && (
                  <span className="flex-1 text-sm text-gray-400 group-hover:text-white text-left">
                    {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                  </span>
                )}
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className={`flex items-center ${isCollapsed ? 'justify-center' : 'space-x-3'} w-full px-4 py-3 rounded-xl hover:bg-red-500/10 transition-all duration-300 group`}
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5 text-red-400 group-hover:text-red-300 transition-colors" />
                {!isCollapsed && (
                  <span className="flex-1 text-sm text-red-400 group-hover:text-red-300 text-left">Logout</span>
                )}
              </button>

              {/* Version info */}
              {!isCollapsed && (
                <div className="text-center pt-4">
                  <p className="text-xs text-gray-600">© 2024 StyleHub Admin</p>
                  <p className="text-xs text-gray-700">Version 2.0.0</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Add custom scrollbar styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #374151;
          border-radius: 20px;
        }
        
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #4B5563;
        }
        
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        .animate-ping {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </>
  );
};

export default Sidebar;