import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Trash2, Eye, EyeOff, Star, Copy, Filter, Search, Calendar, User, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const drivers = [
    { id: 'leclerc', name: 'Charles Leclerc', number: 16, emoji: '👑' },
    { id: 'hamilton', name: 'Lewis Hamilton', number: 44, emoji: '🦁' },
];

export default function AdminMessagesPage() {
    const navigate = useNavigate();
    const { isAuthenticated, isLoading } = useAuth();
    const [messages, setMessages] = useState([]);
    const [filteredMessages, setFilteredMessages] = useState([]);
    const [filters, setFilters] = useState({
        driver: 'all',
        visibility: 'all',
        search: '',
    });
    const [stats, setStats] = useState({
        total: 0,
        thisMonth: 0,
        public: 0,
        private: 0,
        leclerc: 0,
        hamilton: 0,
    });

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate('/admin/login');
        }
    }, [isAuthenticated, isLoading, navigate]);

    // Load messages from localStorage
    useEffect(() => {
        loadMessages();
    }, []);

    // Apply filters whenever messages or filters change
    useEffect(() => {
        applyFilters();
    }, [messages, filters]);

    const loadMessages = () => {
        const stored = localStorage.getItem('fanMessages');
        if (stored) {
            const parsed = JSON.parse(stored);
            setMessages(parsed);
            calculateStats(parsed);
        }
    };

    const calculateStats = (msgs) => {
        const now = new Date();
        const thisMonth = msgs.filter(m => {
            const msgDate = new Date(m.date);
            return msgDate.getMonth() === now.getMonth() && msgDate.getFullYear() === now.getFullYear();
        });

        setStats({
            total: msgs.length,
            thisMonth: thisMonth.length,
            public: msgs.filter(m => m.public).length,
            private: msgs.filter(m => !m.public).length,
            leclerc: msgs.filter(m => m.driver === 'leclerc').length,
            hamilton: msgs.filter(m => m.driver === 'hamilton').length,
        });
    };

    const applyFilters = () => {
        let filtered = [...messages];

        // Filter by driver
        if (filters.driver !== 'all') {
            filtered = filtered.filter(m => m.driver === filters.driver);
        }

        // Filter by visibility
        if (filters.visibility === 'public') {
            filtered = filtered.filter(m => m.public);
        } else if (filters.visibility === 'private') {
            filtered = filtered.filter(m => !m.public);
        }

        // Search filter
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(m =>
                m.fanName.toLowerCase().includes(searchLower) ||
                m.message.toLowerCase().includes(searchLower) ||
                m.email?.toLowerCase().includes(searchLower)
            );
        }

        setFilteredMessages(filtered);
    };

    const toggleVisibility = (messageId) => {
        const updated = messages.map(m =>
            m.id === messageId ? { ...m, public: !m.public } : m
        );
        setMessages(updated);
        localStorage.setItem('fanMessages', JSON.stringify(updated));
        calculateStats(updated);
    };

    const deleteMessage = (messageId) => {
        if (!confirm('Are you sure you want to delete this message? This cannot be undone.')) return;

        const updated = messages.filter(m => m.id !== messageId);
        setMessages(updated);
        localStorage.setItem('fanMessages', JSON.stringify(updated));
        calculateStats(updated);
    };

    const copyMessage = (message) => {
        const text = `From: ${message.fanName}${message.email ? ` (${message.email})` : ''}\nTo: ${drivers.find(d => d.id === message.driver)?.name}\nDate: ${new Date(message.date).toLocaleString()}\n\n${message.message}`;
        navigator.clipboard.writeText(text);
        alert('Message copied to clipboard!');
    };

    const clearFilters = () => {
        setFilters({ driver: 'all', visibility: 'all', search: '' });
    };

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-[#DC0000] rounded-xl flex items-center justify-center">
                        <Shield size={32} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">Admin Panel</h1>
                        <p className="text-gray-400">Manage and review fan messages</p>
                    </div>
                </div>

                {/* Stats Dashboard */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                    <div className="glass rounded-xl p-4">
                        <div className="text-2xl font-bold text-[#DC0000]">{stats.total}</div>
                        <div className="text-gray-400 text-sm">Total Messages</div>
                    </div>
                    <div className="glass rounded-xl p-4">
                        <div className="text-2xl font-bold text-[#DC0000]">{stats.thisMonth}</div>
                        <div className="text-gray-400 text-sm">This Month</div>
                    </div>
                    <div className="glass rounded-xl p-4">
                        <div className="text-2xl font-bold text-green-500">{stats.public}</div>
                        <div className="text-gray-400 text-sm">Public</div>
                    </div>
                    <div className="glass rounded-xl p-4">
                        <div className="text-2xl font-bold text-yellow-500">{stats.private}</div>
                        <div className="text-gray-400 text-sm">Private</div>
                    </div>
                    <div className="glass rounded-xl p-4">
                        <div className="text-2xl font-bold text-white">{stats.leclerc}</div>
                        <div className="text-gray-400 text-sm">👑 Leclerc</div>
                    </div>
                    <div className="glass rounded-xl p-4">
                        <div className="text-2xl font-bold text-white">{stats.hamilton}</div>
                        <div className="text-gray-400 text-sm">🦁 Hamilton</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="glass rounded-xl p-6 mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Filter size={20} className="text-[#DC0000]" />
                        <h2 className="text-lg font-bold text-white">Filters</h2>
                    </div>
                    <div className="grid md:grid-cols-4 gap-4">
                        {/* Driver Filter */}
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Driver</label>
                            <select
                                value={filters.driver}
                                onChange={(e) => setFilters({ ...filters, driver: e.target.value })}
                                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#DC0000]"
                            >
                                <option value="all">All Drivers</option>
                                <option value="leclerc">👑 Charles Leclerc</option>
                                <option value="hamilton">🦁 Lewis Hamilton</option>
                            </select>
                        </div>

                        {/* Visibility Filter */}
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Visibility</label>
                            <select
                                value={filters.visibility}
                                onChange={(e) => setFilters({ ...filters, visibility: e.target.value })}
                                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#DC0000]"
                            >
                                <option value="all">All Messages</option>
                                <option value="public">Public Only</option>
                                <option value="private">Private Only</option>
                            </select>
                        </div>

                        {/* Search */}
                        <div className="md:col-span-2">
                            <label className="block text-gray-400 text-sm mb-2">Search</label>
                            <div className="relative">
                                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    value={filters.search}
                                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                                    placeholder="Search by name, email, or message..."
                                    className="w-full bg-white/10 border border-white/20 rounded-lg pl-10 pr-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-[#DC0000]"
                                />
                            </div>
                        </div>
                    </div>
                    {(filters.driver !== 'all' || filters.visibility !== 'all' || filters.search) && (
                        <button
                            onClick={clearFilters}
                            className="mt-4 text-[#DC0000] text-sm hover:underline"
                        >
                            Clear all filters
                        </button>
                    )}
                </div>

                {/* Messages List */}
                <div className="glass rounded-xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-white">
                            Messages ({filteredMessages.length})
                        </h2>
                    </div>

                    {filteredMessages.length === 0 ? (
                        <div className="text-center py-12">
                            <Mail size={48} className="text-gray-600 mx-auto mb-4" />
                            <p className="text-gray-400">No messages found</p>
                            {(filters.driver !== 'all' || filters.visibility !== 'all' || filters.search) && (
                                <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredMessages.map((msg) => {
                                const driver = drivers.find(d => d.id === msg.driver);
                                return (
                                    <div
                                        key={msg.id}
                                        className="bg-white/5 border border-white/10 rounded-lg p-4 hover:bg-white/10 transition-colors"
                                    >
                                        {/* Header */}
                                        <div className="flex items-start justify-between mb-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-[#DC0000]/20 rounded-full flex items-center justify-center text-xl">
                                                    {driver?.emoji}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-white font-medium">{msg.fanName}</span>
                                                        {msg.public ? (
                                                            <span className="inline-flex items-center gap-1 bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded">
                                                                <Eye size={12} /> Public
                                                            </span>
                                                        ) : (
                                                            <span className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-400 text-xs px-2 py-0.5 rounded">
                                                                <EyeOff size={12} /> Private
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-gray-400 text-sm">
                                                        To {driver?.name} • {new Date(msg.date).toLocaleString()}
                                                    </div>
                                                    {msg.email && (
                                                        <div className="text-gray-500 text-xs mt-1">
                                                            📧 {msg.email}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => copyMessage(msg)}
                                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                                    title="Copy message"
                                                >
                                                    <Copy size={16} className="text-gray-400" />
                                                </button>
                                                <button
                                                    onClick={() => toggleVisibility(msg.id)}
                                                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                                    title={msg.public ? 'Make private' : 'Make public'}
                                                >
                                                    {msg.public ? (
                                                        <EyeOff size={16} className="text-green-400" />
                                                    ) : (
                                                        <Eye size={16} className="text-yellow-400" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => deleteMessage(msg.id)}
                                                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                                                    title="Delete message"
                                                >
                                                    <Trash2 size={16} className="text-red-400" />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Message Content */}
                                        <div className="bg-black/30 rounded-lg p-3 ml-13">
                                            <p className="text-gray-300 text-sm leading-relaxed">
                                                "{msg.message}"
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Info Box */}
                <div className="mt-6 glass rounded-xl p-6">
                    <h3 className="text-white font-bold mb-2">ℹ️ Admin Notes</h3>
                    <ul className="text-gray-400 text-sm space-y-1">
                        <li>• Toggle visibility to control which messages appear on the public fan messages page</li>
                        <li>• Use the copy button to easily share messages with team contacts</li>
                        <li>• All messages are stored locally in the browser (localStorage)</li>
                        <li>• This admin panel has no authentication - keep the URL private</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
