import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Trophy, Zap, Timer, Flag, Calendar, Heart, BookOpen, Target } from 'lucide-react';

// Countdown logic
function getTimeUntilNextRace() {
    const nextRaceDate = new Date('2026-03-06T14:00:00');
    const now = new Date();
    const diff = nextRaceDate - now;

    if (diff < 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
}

export default function HomePage() {
    const [countdown, setCountdown] = useState(getTimeUntilNextRace());

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(getTimeUntilNextRace());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background with car image */}
                <div className="absolute inset-0">
                    <img
                        src="/sf25.png"
                        alt="Ferrari SF-25"
                        className="absolute inset-0 w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent" />
                </div>

                {/* Animated speed lines */}
                <div className="absolute inset-0 overflow-hidden opacity-20">
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute h-0.5 bg-gradient-to-r from-transparent via-[#DC0000] to-transparent"
                            style={{
                                top: `${20 + i * 15}%`,
                                left: '-100%',
                                width: '50%',
                                animation: `speed-lines ${1 + i * 0.2}s linear infinite`,
                                animationDelay: `${i * 0.3}s`
                            }}
                        />
                    ))}
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-slide-up">
                            <div className="inline-flex items-center gap-2 bg-[#DC0000]/20 border border-[#DC0000]/40 rounded-full px-4 py-2 mb-6">
                                <span className="w-2 h-2 bg-[#DC0000] rounded-full animate-pulse" />
                                <span className="text-[#DC0000] text-sm font-medium">2026 Season Starts March 6th!</span>
                            </div>

                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                                <span className="text-white">FERRARI</span>
                                <br />
                                <span className="text-[#DC0000]">INSIDER</span>
                            </h1>

                            <p className="text-gray-400 text-lg mb-8 max-w-lg">
                                Your ultimate destination for everything Ferrari F1. Driver lifestyles,
                                race calendars, legendary history, and behind-the-scenes stories no one else tells.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/calendar"
                                    className="inline-flex items-center justify-center gap-2 bg-[#DC0000] hover:bg-[#A80000] text-white px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg shadow-red-500/30"
                                >
                                    2026 Race Calendar
                                    <ChevronRight size={20} />
                                </Link>
                                <Link
                                    to="/lifestyle"
                                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-semibold transition-all border border-white/20"
                                >
                                    Driver Lifestyle
                                </Link>
                            </div>
                        </div>

                        {/* Countdown to Next Race */}
                        <div className="glass rounded-2xl p-6 border-2 border-[#DC0000]/30">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 bg-[#DC0000] rounded-full animate-pulse" />
                                <span className="text-[#DC0000] text-sm font-medium uppercase tracking-wider">Next Race: Australian GP</span>
                            </div>
                            <div className="text-white text-lg mb-4">Melbourne • March 6-8, 2026</div>

                            <div className="grid grid-cols-4 gap-3">
                                {[
                                    { value: countdown.days, label: 'Days' },
                                    { value: countdown.hours, label: 'Hours' },
                                    { value: countdown.minutes, label: 'Mins' },
                                    { value: countdown.seconds, label: 'Secs' },
                                ].map(({ value, label }) => (
                                    <div key={label} className="text-center">
                                        <div className="bg-[#DC0000] rounded-lg p-3 text-white text-2xl sm:text-3xl font-bold shadow-lg shadow-red-500/30">
                                            {String(value).padStart(2, '0')}
                                        </div>
                                        <div className="text-gray-400 text-xs mt-2 uppercase">{label}</div>
                                    </div>
                                ))}
                            </div>

                            <Link
                                to="/calendar"
                                className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-3 rounded-lg font-medium transition-all"
                            >
                                <Calendar size={18} />
                                View Full 2026 Calendar
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Explore Sections */}
            <section className="py-16 bg-gradient-to-b from-transparent to-[#DC0000]/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">EXPLORE FERRARI INSIDER</h2>
                        <p className="text-gray-400">Unique content you won't find anywhere else</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ExploreCard
                            to="/lifestyle"
                            icon={Heart}
                            title="Beyond The Helmet"
                            description="Where they live, what they wear, who they love. The real lives of Leclerc & Hamilton."
                            highlight
                        />
                        <ExploreCard
                            to="/history"
                            icon={BookOpen}
                            title="Ferrari Legends"
                            description="From Enzo's 1929 dream to Schumacher's dominance. Stories that shaped motorsport."
                        />
                        <ExploreCard
                            to="/journey"
                            icon={Target}
                            title="What It Takes"
                            description="From karting at age 4 to driving for Ferrari. The incredible journey to F1."
                        />
                        <ExploreCard
                            to="/calendar"
                            icon={Calendar}
                            title="2026 Calendar"
                            description="24 races across 5 continents. Live countdown and track guides."
                        />
                    </div>
                </div>
            </section>

            {/* Featured Drivers */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">2026 DRIVER LINEUP</h2>
                        <p className="text-gray-400">The most exciting duo in Formula 1</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <DriverCard
                            number="16"
                            name="Charles Leclerc"
                            country="Monaco"
                            image="/leclerc.png"
                            stats={{ position: 5, points: 242, podiums: 7 }}
                            fact="Plays piano & releases music on Spotify! 🎹"
                        />
                        <DriverCard
                            number="44"
                            name="Lewis Hamilton"
                            country="United Kingdom"
                            image="/hamilton.png"
                            stats={{ position: 6, points: 156, podiums: 0 }}
                            legend
                            fact="7x Champion, vegan, fashion designer 🦁"
                        />
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                        <Link
                            to="/drivers"
                            className="inline-flex items-center justify-center gap-2 text-[#DC0000] hover:text-white transition-colors"
                        >
                            View Driver Stats
                            <ChevronRight size={20} />
                        </Link>
                        <Link
                            to="/lifestyle"
                            className="inline-flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors"
                        >
                            Discover Their Lifestyles
                            <ChevronRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Legacy Stats */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <StatCard icon={Trophy} value="16" label="Constructors' Titles" />
                        <StatCard icon={Flag} value="245" label="Race Victories" />
                        <StatCard icon={Timer} value="256" label="Pole Positions" />
                        <StatCard icon={Zap} value="75" label="Consecutive Seasons" />
                    </div>

                    <div className="text-center mt-8">
                        <Link
                            to="/history"
                            className="inline-flex items-center gap-2 text-[#DC0000] hover:text-white transition-colors"
                        >
                            Explore Ferrari's Legendary History
                            <ChevronRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Video */}
            <section className="py-20 bg-gradient-to-b from-[#DC0000]/10 to-transparent">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-white mb-4">FEATURED VIDEO</h2>
                        <p className="text-gray-400">Hamilton's first days at Ferrari - Behind the scenes</p>
                    </div>
                    <div className="aspect-video rounded-2xl overflow-hidden glass">
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/NdKu3RjUfFk"
                            title="Hamilton's First Days at Ferrari"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="w-full h-full"
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-gradient-to-r from-[#DC0000] to-[#A80000] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
                        <div className="relative">
                            <div className="text-5xl mb-4">🏎️</div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                                JOIN THE TIFOSI
                            </h2>
                            <p className="text-white/80 mb-8 max-w-lg mx-auto">
                                Follow us for daily updates on driver lifestyles, race previews, historical stories,
                                and exclusive content from the world of Ferrari F1.
                            </p>
                            <div className="flex flex-col sm:flex-row justify-center gap-4">
                                <a
                                    href="#"
                                    className="inline-flex items-center justify-center gap-2 bg-white text-[#DC0000] px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                                >
                                    Follow on Instagram
                                </a>
                                <a
                                    href="#"
                                    className="inline-flex items-center justify-center gap-2 bg-white/20 text-white px-8 py-4 rounded-lg font-bold hover:bg-white/30 transition-colors border border-white/30"
                                >
                                    Follow on TikTok
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

function StatCard({ icon: Icon, value, label }) {
    return (
        <div className="glass rounded-xl p-6 hover:scale-105 transition-transform cursor-default group text-center">
            <Icon className="text-[#DC0000] mb-3 mx-auto group-hover:scale-110 transition-transform" size={28} />
            <div className="text-3xl font-bold text-white mb-1">{value}</div>
            <div className="text-gray-400 text-sm">{label}</div>
        </div>
    );
}

function ExploreCard({ to, icon: Icon, title, description, highlight }) {
    return (
        <Link
            to={to}
            className={`glass rounded-xl p-6 hover:scale-[1.02] transition-all group ${highlight ? 'border-2 border-[#DC0000]/50' : ''
                }`}
        >
            <Icon className="text-[#DC0000] mb-4 group-hover:scale-110 transition-transform" size={28} />
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-400 text-sm">{description}</p>
            <div className="mt-4 flex items-center gap-1 text-[#DC0000] text-sm font-medium group-hover:gap-2 transition-all">
                Explore <ChevronRight size={16} />
            </div>
        </Link>
    );
}

function DriverCard({ number, name, country, image, stats, legend, fact }) {
    return (
        <div className="glass rounded-2xl overflow-hidden hover:border-[#DC0000]/50 transition-all group">
            <div className="aspect-[16/9] relative overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 bg-[#DC0000] text-white text-xl font-bold px-3 py-1 rounded-lg">
                    #{number}
                </div>
                {legend && (
                    <div className="absolute top-4 left-4 bg-[#FFD700] text-black text-xs font-bold px-2 py-1 rounded">
                        7x CHAMPION
                    </div>
                )}
            </div>
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-white">{name}</h3>
                        <div className="text-sm text-gray-400">{country}</div>
                    </div>
                </div>

                {fact && (
                    <div className="bg-[#DC0000]/10 text-[#DC0000] text-sm px-3 py-2 rounded-lg mb-4">
                        {fact}
                    </div>
                )}

                <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                        <div className="text-xl font-bold text-[#DC0000]">P{stats.position}</div>
                        <div className="text-xs text-gray-400">2025</div>
                    </div>
                    <div>
                        <div className="text-xl font-bold text-white">{stats.points}</div>
                        <div className="text-xs text-gray-400">Points</div>
                    </div>
                    <div>
                        <div className="text-xl font-bold text-white">{stats.podiums}</div>
                        <div className="text-xs text-gray-400">Podiums</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
