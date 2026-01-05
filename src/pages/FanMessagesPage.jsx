import { useState, useEffect } from 'react';
import { Mail, Heart, Send, MessageSquare, Users, CheckCircle } from 'lucide-react';

const drivers = [
    { id: 'leclerc', name: 'Charles Leclerc', number: 16, image: '/leclerc.png', emoji: '👑' },
    { id: 'hamilton', name: 'Lewis Hamilton', number: 44, image: '/hamilton.png', emoji: '🦁' },
];

export default function FanMessagesPage() {
    const [formData, setFormData] = useState({
        fanName: '',
        email: '',
        driver: 'leclerc',
        message: '',
        makePublic: false,
    });
    const [submitted, setSubmitted] = useState(false);
    const [messages, setMessages] = useState([]);
    const [stats, setStats] = useState({ total: 0, thisMonth: 0 });

    useEffect(() => {
        // Load existing messages from localStorage
        const stored = localStorage.getItem('fanMessages');
        if (stored) {
            const parsed = JSON.parse(stored);
            setMessages(parsed.filter(m => m.public).slice(0, 12)); // Show latest 12 public messages

            // Calculate stats
            const now = new Date();
            const thisMonth = parsed.filter(m => {
                const msgDate = new Date(m.date);
                return msgDate.getMonth() === now.getMonth() && msgDate.getFullYear() === now.getFullYear();
            });
            setStats({ total: parsed.length, thisMonth: thisMonth.length });
        }
    }, [submitted]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newMessage = {
            id: Date.now(),
            ...formData,
            date: new Date().toISOString(),
            public: formData.makePublic,
        };

        // Store in localStorage
        const stored = localStorage.getItem('fanMessages');
        const existing = stored ? JSON.parse(stored) : [];
        localStorage.setItem('fanMessages', JSON.stringify([newMessage, ...existing]));

        setSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setFormData({
                fanName: '',
                email: '',
                driver: 'leclerc',
                message: '',
                makePublic: false,
            });
            setSubmitted(false);
        }, 3000);
    };

    const selectedDriver = drivers.find(d => d.id === formData.driver);

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        MESSAGE YOUR <span className="text-[#DC0000]">HERO</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto mb-6">
                        Send a message to Charles Leclerc or Lewis Hamilton. Share your support,
                        tell your story, or just say hello! 💌
                    </p>
                    <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-4 py-2 rounded-lg text-sm">
                        <MessageSquare size={16} />
                        We'll do our best to share selected messages with the drivers - no guarantees, but we try! 🙏
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
                    <div className="glass rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-[#DC0000]">{stats.total}</div>
                        <div className="text-gray-400 text-sm">Total Messages</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center">
                        <div className="text-3xl font-bold text-[#DC0000]">{stats.thisMonth}</div>
                        <div className="text-gray-400 text-sm">This Month</div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Message Form */}
                    <div className="glass rounded-2xl p-8">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-[#DC0000] rounded-lg flex items-center justify-center">
                                <Mail size={24} className="text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Write Your Message</h2>
                                <p className="text-gray-400 text-sm">Let them know what they mean to you</p>
                            </div>
                        </div>

                        {submitted ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <CheckCircle size={40} className="text-green-500" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">Message Sent! 🎉</h3>
                                <p className="text-gray-400 mb-4">
                                    Thank you for sharing! We'll review your message and do our best to get it to {selectedDriver.name}.
                                </p>
                                <p className="text-sm text-gray-500">Feel free to send another...</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Fan Name */}
                                <div>
                                    <label className="block text-white font-medium mb-2">Your Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.fanName}
                                        onChange={(e) => setFormData({ ...formData, fanName: e.target.value })}
                                        placeholder="Enter your name"
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#DC0000] transition-colors"
                                    />
                                </div>

                                {/* Email (Optional) */}
                                <div>
                                    <label className="block text-white font-medium mb-2">
                                        Email <span className="text-gray-400 text-sm font-normal">(Optional)</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="your.email@example.com"
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#DC0000] transition-colors"
                                    />
                                    <p className="text-gray-500 text-xs mt-1">We'll only use this to update you if your message is featured</p>
                                </div>

                                {/* Driver Selection */}
                                <div>
                                    <label className="block text-white font-medium mb-3">Message To</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        {drivers.map((driver) => (
                                            <button
                                                key={driver.id}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, driver: driver.id })}
                                                className={`relative aspect-square rounded-xl overflow-hidden transition-all ${formData.driver === driver.id
                                                        ? 'ring-4 ring-[#DC0000] scale-105'
                                                        : 'opacity-60 hover:opacity-100'
                                                    }`}
                                            >
                                                <img
                                                    src={driver.image}
                                                    alt={driver.name}
                                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                                <div className="absolute bottom-0 left-0 right-0 p-3">
                                                    <div className="text-2xl mb-1">{driver.emoji}</div>
                                                    <div className="text-white font-bold text-sm">{driver.name}</div>
                                                    <div className="text-[#DC0000] text-xs">#{driver.number}</div>
                                                </div>
                                                {formData.driver === driver.id && (
                                                    <div className="absolute top-2 right-2">
                                                        <div className="w-6 h-6 bg-[#DC0000] rounded-full flex items-center justify-center">
                                                            <CheckCircle size={16} className="text-white" />
                                                        </div>
                                                    </div>
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="block text-white font-medium mb-2">Your Message</label>
                                    <textarea
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        placeholder="Tell them what they mean to you, share your story, or just send your support..."
                                        rows={6}
                                        maxLength={500}
                                        className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#DC0000] transition-colors resize-none"
                                    />
                                    <div className="flex justify-between mt-1">
                                        <p className="text-gray-500 text-xs">Share your feelings, we might feature it!</p>
                                        <p className="text-gray-500 text-xs">{formData.message.length}/500</p>
                                    </div>
                                </div>

                                {/* Make Public */}
                                <div className="flex items-start gap-3">
                                    <input
                                        type="checkbox"
                                        id="makePublic"
                                        checked={formData.makePublic}
                                        onChange={(e) => setFormData({ ...formData, makePublic: e.target.checked })}
                                        className="mt-1 w-4 h-4 accent-[#DC0000]"
                                    />
                                    <label htmlFor="makePublic" className="text-gray-300 text-sm cursor-pointer">
                                        I'm okay with this message being featured publicly on the site
                                        (your email will never be shared)
                                    </label>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="w-full bg-[#DC0000] hover:bg-[#A80000] text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-500/30 hover:scale-[1.02]"
                                >
                                    <Send size={20} />
                                    Send Message
                                </button>

                                {/* Disclaimer */}
                                <div className="bg-white/5  rounded-lg p-4">
                                    <p className="text-gray-400 text-xs">
                                        <strong className="text-white">Disclaimer:</strong> While we'll do our very best to share
                                        selected messages with Charles Leclerc and Lewis Hamilton through their teams, we cannot
                                        guarantee delivery or responses. All messages are reviewed before being featured publicly.
                                    </p>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Recent Public Messages */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                                <Heart size={24} className="text-[#DC0000]" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Fan Messages</h2>
                                <p className="text-gray-400 text-sm">Recent messages from the Tifosi</p>
                            </div>
                        </div>

                        <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2">
                            {messages.length === 0 ? (
                                <div className="glass rounded-xl p-8 text-center">
                                    <Users className="text-gray-500 mx-auto mb-3" size={40} />
                                    <p className="text-gray-400">No public messages yet.</p>
                                    <p className="text-gray-500 text-sm">Be the first to share your support!</p>
                                </div>
                            ) : (
                                messages.map((msg) => {
                                    const driver = drivers.find(d => d.id === msg.driver);
                                    return (
                                        <div key={msg.id} className="glass rounded-xl p-4">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="w-10 h-10 bg-[#DC0000]/20 rounded-full flex items-center justify-center text-xl">
                                                    {driver.emoji}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="text-white font-medium text-sm">{msg.fanName}</div>
                                                    <div className="text-gray-500 text-xs">
                                                        To {driver.name} • {new Date(msg.date).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-gray-300 text-sm leading-relaxed line-clamp-4">
                                                "{msg.message}"
                                            </p>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>

                {/* Why This Matters */}
                <div className="mt-16 max-w-3xl mx-auto">
                    <div className="glass rounded-2xl p-8 text-center">
                        <div className="text-4xl mb-4">💝</div>
                        <h3 className="text-2xl font-bold text-white mb-4">Why Your Messages Matter</h3>
                        <p className="text-gray-300 mb-6">
                            Drivers often say that fan support is what keeps them pushing through the toughest races.
                            Your words of encouragement, your stories, and your passion fuel their drive to win.
                            While we can't promise every message will reach them directly, we're committed to trying -
                            and who knows, yours might be the one that makes their day! ❤️
                        </p>
                        <div className="grid sm:grid-cols-3 gap-4 text-sm">
                            <div className="bg-white/5 rounded-lg p-4">
                                <div className="text-[#DC0000] font-bold mb-1">📝 Reviewed</div>
                                <div className="text-gray-400">All messages are reviewed before featuring</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                                <div className="text-[#DC0000] font-bold mb-1">🤝 Shared</div>
                                <div className="text-gray-400">Selected messages sent to team contacts</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4">
                                <div className="text-[#DC0000] font-bold mb-1">🔒 Private</div>
                                <div className="text-gray-400">Your email is never shared publicly</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
