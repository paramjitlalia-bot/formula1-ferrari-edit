import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#0D0D0D] border-t border-white/10 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-[#DC0000] rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-2xl">F1</span>
                            </div>
                            <div>
                                <div className="text-white font-bold text-xl tracking-wider">SCUDERIA FERRARI</div>
                                <div className="text-[#DC0000] text-sm tracking-widest">FORMULA 1 TEAM</div>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm max-w-md">
                            The oldest and most successful Formula One team in history.
                            Racing since 1950 with passion, precision, and the iconic red.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-4 mt-6">
                            {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#DC0000] transition-colors"
                                >
                                    <Icon size={18} className="text-white" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
                        <div className="space-y-2">
                            {['Drivers', 'Gallery', 'Races', 'Standings'].map((link) => (
                                <Link
                                    key={link}
                                    to={`/${link.toLowerCase()}`}
                                    className="block text-gray-400 hover:text-[#DC0000] text-sm transition-colors"
                                >
                                    {link}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Stats */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Legacy</h4>
                        <div className="space-y-3">
                            <div>
                                <div className="text-2xl font-bold text-[#DC0000]">16</div>
                                <div className="text-gray-400 text-xs">Constructors' Championships</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-[#DC0000]">15</div>
                                <div className="text-gray-400 text-xs">Drivers' Championships</div>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-[#DC0000]">245</div>
                                <div className="text-gray-400 text-xs">Grand Prix Wins</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} Ferrari F1 Fan Edit. Not affiliated with Ferrari S.p.A.
                    </p>
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                        <span>🏎️ Forza Ferrari!</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
