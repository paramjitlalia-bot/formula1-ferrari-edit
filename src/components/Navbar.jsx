import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Users, Image, Calendar, Trophy, Heart, BookOpen, Target, ChevronDown, MessageSquare, Shield, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const mainNavItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/calendar', label: '2026 Calendar', icon: Calendar },
    { path: '/drivers', label: 'Drivers', icon: Users },
    { path: '/standings', label: 'Standings', icon: Trophy },
];

const moreNavItems = [
    { path: '/fan-messages', label: 'Message Drivers', icon: MessageSquare, description: 'Write to your hero' },
    { path: '/lifestyle', label: 'Lifestyle', icon: Heart, description: 'Beyond the helmet' },
    { path: '/history', label: 'Legends', icon: BookOpen, description: 'Ferrari history' },
    { path: '/journey', label: 'The Journey', icon: Target, description: 'What it takes' },
    { path: '/gallery', label: 'Gallery', icon: Image, description: 'Photos & videos' },
];

const adminNavItems = [
    { path: '/admin/messages', label: 'Admin Panel', icon: Shield, description: 'Manage messages' },
];

export default function Navbar() {
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [moreOpen, setMoreOpen] = useState(false);
    const { isAuthenticated, logout } = useAuth();

    const isMoreActive = moreNavItems.some(item => location.pathname === item.path) ||
        (isAuthenticated && adminNavItems.some(item => location.pathname === item.path));

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass racing-stripe">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-[#DC0000] rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
                            <span className="text-white font-bold text-xl">F1</span>
                        </div>
                        <div className="hidden sm:block">
                            <div className="text-white font-bold text-lg tracking-wider">FERRARI INSIDER</div>
                            <div className="text-[#DC0000] text-xs tracking-widest">THE ULTIMATE FAN HUB</div>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-1">
                        {mainNavItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${isActive
                                        ? 'bg-[#DC0000] text-white shadow-lg shadow-red-500/30'
                                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <Icon size={16} />
                                    {item.label}
                                </Link>
                            );
                        })}

                        {/* More Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setMoreOpen(!moreOpen)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${isMoreActive
                                    ? 'bg-[#DC0000] text-white shadow-lg shadow-red-500/30'
                                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                More
                                <ChevronDown size={14} className={`transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {moreOpen && (
                                <>
                                    {/* Invisible overlay to close dropdown when clicking outside */}
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setMoreOpen(false)}
                                    />
                                    <div className="absolute top-full right-0 mt-2 w-64 glass border border-[#DC0000]/50 rounded-xl py-2 shadow-2xl shadow-red-500/20 z-50 backdrop-blur-xl">
                                        {moreNavItems.map((item) => {
                                            const Icon = item.icon;
                                            const isActive = location.pathname === item.path;
                                            return (
                                                <Link
                                                    key={item.path}
                                                    to={item.path}
                                                    onClick={() => setMoreOpen(false)}
                                                    className={`flex items-center gap-3 px-4 py-3 hover:bg-[#DC0000]/10 transition-colors ${isActive ? 'bg-[#DC0000]/20' : ''
                                                        }`}
                                                >
                                                    <Icon size={18} className="text-[#DC0000]" />
                                                    <div>
                                                        <div className={`text-sm font-medium ${isActive ? 'text-[#DC0000]' : 'text-white'}`}>
                                                            {item.label}
                                                        </div>
                                                        <div className="text-xs text-gray-400">{item.description}</div>
                                                    </div>
                                                </Link>
                                            );
                                        })}

                                        {/* Admin Section */}
                                        <div className="border-t border-white/10 my-2"></div>

                                        {isAuthenticated ? (
                                            <>
                                                {adminNavItems.map((item) => {
                                                    const Icon = item.icon;
                                                    const isActive = location.pathname === item.path;
                                                    return (
                                                        <Link
                                                            key={item.path}
                                                            to={item.path}
                                                            onClick={() => setMoreOpen(false)}
                                                            className={`flex items-center gap-3 px-4 py-3 hover:bg-[#DC0000]/10 transition-colors ${isActive ? 'bg-[#DC0000]/20' : ''
                                                                }`}
                                                        >
                                                            <Icon size={18} className="text-[#DC0000]" />
                                                            <div>
                                                                <div className={`text-sm font-medium ${isActive ? 'text-[#DC0000]' : 'text-white'}`}>
                                                                    {item.label}
                                                                </div>
                                                                <div className="text-xs text-gray-400">{item.description}</div>
                                                            </div>
                                                        </Link>
                                                    );
                                                })}
                                                <button
                                                    onClick={() => {
                                                        logout();
                                                        setMoreOpen(false);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 transition-colors"
                                                >
                                                    <LogOut size={18} className="text-red-400" />
                                                    <div>
                                                        <div className="text-sm font-medium text-red-400">Logout</div>
                                                        <div className="text-xs text-gray-400">Sign out of admin</div>
                                                    </div>
                                                </button>
                                            </>
                                        ) : (
                                            <Link
                                                to="/admin/login"
                                                onClick={() => setMoreOpen(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-[#DC0000]/10 transition-colors"
                                            >
                                                <Shield size={18} className="text-[#DC0000]" />
                                                <div>
                                                    <div className="text-sm font-medium text-white">Admin Login</div>
                                                    <div className="text-xs text-gray-400">Access control panel</div>
                                                </div>
                                            </Link>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg"
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="lg:hidden bg-[#0D0D0D] border-t border-white/10 max-h-[80vh] overflow-y-auto">
                    <div className="px-4 py-3 space-y-2">
                        <div className="text-xs text-gray-500 uppercase tracking-wider px-4 py-2">Main</div>
                        {mainNavItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                        ? 'bg-[#DC0000] text-white'
                                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <Icon size={20} />
                                    {item.label}
                                </Link>
                            );
                        })}

                        <div className="text-xs text-gray-500 uppercase tracking-wider px-4 py-2 mt-4">Explore</div>
                        {moreNavItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                        ? 'bg-[#DC0000] text-white'
                                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <Icon size={20} />
                                    <div>
                                        <div>{item.label}</div>
                                        <div className="text-xs text-gray-400 font-normal">{item.description}</div>
                                    </div>
                                </Link>
                            );
                        })}

                        {/* Admin Section */}
                        <div className="text-xs text-gray-500 uppercase tracking-wider px-4 py-2 mt-4">Admin</div>
                        {isAuthenticated ? (
                            <>
                                {adminNavItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            onClick={() => setMobileOpen(false)}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                                ? 'bg-[#DC0000] text-white'
                                                : 'text-gray-300 hover:text-white hover:bg-white/10'
                                                }`}
                                        >
                                            <Icon size={20} />
                                            <div>
                                                <div>{item.label}</div>
                                                <div className="text-xs text-gray-400 font-normal">{item.description}</div>
                                            </div>
                                        </Link>
                                    );
                                })}
                                <button
                                    onClick={() => {
                                        logout();
                                        setMobileOpen(false);
                                    }}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all text-gray-300 hover:text-white hover:bg-red-500/10"
                                >
                                    <LogOut size={20} />
                                    <div>
                                        <div className="text-red-400">Logout</div>
                                        <div className="text-xs text-gray-400 font-normal">Sign out of admin</div>
                                    </div>
                                </button>
                            </>
                        ) : (
                            <Link
                                to="/admin/login"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all text-gray-300 hover:text-white hover:bg-white/10"
                            >
                                <Shield size={20} />
                                <div>
                                    <div>Admin Login</div>
                                    <div className="text-xs text-gray-400 font-normal">Access control panel</div>
                                </div>
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
