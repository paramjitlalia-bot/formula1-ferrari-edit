import { useState } from 'react';
import { MapPin, Calendar, Clock, Trophy, Flag, ChevronDown } from 'lucide-react';

const races = [
    { id: 1, name: 'Bahrain Grand Prix', circuit: 'Bahrain International Circuit', country: 'Bahrain', date: 'Mar 2, 2024', leclerc: 3, sainz: 4, points: 27, status: 'completed' },
    { id: 2, name: 'Saudi Arabian Grand Prix', circuit: 'Jeddah Corniche Circuit', country: 'Saudi Arabia', date: 'Mar 9, 2024', leclerc: 2, sainz: 5, points: 28, status: 'completed' },
    { id: 3, name: 'Australian Grand Prix', circuit: 'Albert Park Circuit', country: 'Australia', date: 'Mar 24, 2024', leclerc: 'DNF', sainz: 1, points: 25, status: 'completed', highlight: true },
    { id: 4, name: 'Japanese Grand Prix', circuit: 'Suzuka International Racing Course', country: 'Japan', date: 'Apr 7, 2024', leclerc: 4, sainz: 3, points: 27, status: 'completed' },
    { id: 5, name: 'Chinese Grand Prix', circuit: 'Shanghai International Circuit', country: 'China', date: 'Apr 21, 2024', leclerc: 4, sainz: 6, points: 20, status: 'completed' },
    { id: 6, name: 'Miami Grand Prix', circuit: 'Miami International Autodrome', country: 'USA', date: 'May 5, 2024', leclerc: 3, sainz: 4, points: 27, status: 'completed' },
    { id: 7, name: 'Emilia Romagna Grand Prix', circuit: 'Autodromo Enzo e Dino Ferrari', country: 'Italy', date: 'May 19, 2024', leclerc: 2, sainz: 5, points: 28, status: 'completed' },
    { id: 8, name: 'Monaco Grand Prix', circuit: 'Circuit de Monaco', country: 'Monaco', date: 'May 26, 2024', leclerc: 1, sainz: 3, points: 40, status: 'completed', highlight: true },
    { id: 9, name: 'Canadian Grand Prix', circuit: 'Circuit Gilles Villeneuve', country: 'Canada', date: 'Jun 9, 2024', leclerc: 'DNF', sainz: 'DNF', points: 0, status: 'completed' },
    { id: 10, name: 'Spanish Grand Prix', circuit: 'Circuit de Barcelona-Catalunya', country: 'Spain', date: 'Jun 23, 2024', leclerc: 5, sainz: 6, points: 18, status: 'completed' },
    { id: 11, name: 'Austrian Grand Prix', circuit: 'Red Bull Ring', country: 'Austria', date: 'Jun 30, 2024', leclerc: 'TBD', sainz: 'TBD', points: null, status: 'upcoming' },
    { id: 12, name: 'British Grand Prix', circuit: 'Silverstone Circuit', country: 'United Kingdom', date: 'Jul 7, 2024', leclerc: 'TBD', sainz: 'TBD', points: null, status: 'upcoming' },
];

export default function RacesPage() {
    const [filter, setFilter] = useState('all');
    const [expandedRace, setExpandedRace] = useState(null);

    const filteredRaces = races.filter(race => {
        if (filter === 'all') return true;
        return race.status === filter;
    });

    const totalPoints = races.filter(r => r.points !== null).reduce((sum, r) => sum + r.points, 0);
    const wins = races.filter(r => r.leclerc === 1 || r.sainz === 1).length;
    const podiums = races.filter(r =>
        (typeof r.leclerc === 'number' && r.leclerc <= 3) ||
        (typeof r.sainz === 'number' && r.sainz <= 3)
    ).length;

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        2024 <span className="text-[#DC0000]">RACE RESULTS</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Track Ferrari's performance throughout the season
                    </p>
                </div>

                {/* Season Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    <StatCard icon={Trophy} value={wins} label="Race Wins" />
                    <StatCard icon={Flag} value={podiums} label="Podiums" />
                    <StatCard value={totalPoints} label="Total Points" />
                    <StatCard value={races.length} label="Races" />
                </div>

                {/* Filters */}
                <div className="flex justify-center gap-2 mb-8">
                    {[
                        { key: 'all', label: 'All Races' },
                        { key: 'completed', label: 'Completed' },
                        { key: 'upcoming', label: 'Upcoming' },
                    ].map(({ key, label }) => (
                        <button
                            key={key}
                            onClick={() => setFilter(key)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === key
                                    ? 'bg-[#DC0000] text-white'
                                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Race List */}
                <div className="space-y-4">
                    {filteredRaces.map((race, index) => (
                        <div
                            key={race.id}
                            className={`glass rounded-xl overflow-hidden transition-all ${race.highlight ? 'border-[#DC0000] ring-1 ring-[#DC0000]/30' : ''
                                }`}
                        >
                            <div
                                onClick={() => setExpandedRace(expandedRace === race.id ? null : race.id)}
                                className="p-6 cursor-pointer hover:bg-white/5 transition-colors"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#DC0000]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                            <span className="text-[#DC0000] font-bold">{index + 1}</span>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-lg font-semibold text-white">{race.name}</h3>
                                                {race.highlight && (
                                                    <span className="bg-[#FFF200] text-black text-xs px-2 py-0.5 rounded font-bold">
                                                        WIN
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-4 text-gray-400 text-sm mt-1">
                                                <span className="flex items-center gap-1">
                                                    <MapPin size={14} />
                                                    {race.country}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar size={14} />
                                                    {race.date}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        {race.status === 'completed' ? (
                                            <>
                                                <div className="text-center">
                                                    <div className="text-xs text-gray-400">Leclerc</div>
                                                    <div className={`font-bold text-lg ${race.leclerc === 1 ? 'text-[#FFF200]' :
                                                            race.leclerc === 'DNF' ? 'text-red-400' : 'text-white'
                                                        }`}>
                                                        {race.leclerc === 1 ? '🏆' : ''}{race.leclerc}
                                                    </div>
                                                </div>
                                                <div className="text-center">
                                                    <div className="text-xs text-gray-400">Sainz</div>
                                                    <div className={`font-bold text-lg ${race.sainz === 1 ? 'text-[#FFF200]' :
                                                            race.sainz === 'DNF' ? 'text-red-400' : 'text-white'
                                                        }`}>
                                                        {race.sainz === 1 ? '🏆' : ''}{race.sainz}
                                                    </div>
                                                </div>
                                                <div className="text-center min-w-[60px]">
                                                    <div className="text-xs text-gray-400">Points</div>
                                                    <div className="font-bold text-lg text-[#DC0000]">{race.points}</div>
                                                </div>
                                            </>
                                        ) : (
                                            <span className="px-4 py-2 bg-white/10 rounded-lg text-gray-400 text-sm">
                                                Upcoming
                                            </span>
                                        )}
                                        <ChevronDown
                                            size={20}
                                            className={`text-gray-400 transition-transform ${expandedRace === race.id ? 'rotate-180' : ''}`}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Expanded Details */}
                            {expandedRace === race.id && (
                                <div className="px-6 pb-6 pt-0 border-t border-white/10">
                                    <div className="grid md:grid-cols-2 gap-6 pt-4">
                                        <div>
                                            <h4 className="text-white font-semibold mb-2">Circuit Information</h4>
                                            <p className="text-gray-400 text-sm">{race.circuit}</p>
                                            <div className="mt-4 grid grid-cols-2 gap-4">
                                                <div className="glass p-3 rounded-lg">
                                                    <div className="text-xs text-gray-400">Location</div>
                                                    <div className="text-white font-medium">{race.country}</div>
                                                </div>
                                                <div className="glass p-3 rounded-lg">
                                                    <div className="text-xs text-gray-400">Date</div>
                                                    <div className="text-white font-medium">{race.date}</div>
                                                </div>
                                            </div>
                                        </div>
                                        {race.status === 'completed' && (
                                            <div>
                                                <h4 className="text-white font-semibold mb-2">Race Summary</h4>
                                                <div className="glass p-4 rounded-lg">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-gray-400">Team Points</span>
                                                        <span className="text-[#DC0000] font-bold text-xl">{race.points}</span>
                                                    </div>
                                                    {race.highlight && (
                                                        <p className="text-gray-400 text-sm mt-2">
                                                            🏆 A memorable victory for Scuderia Ferrari!
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, value, label }) {
    return (
        <div className="glass rounded-xl p-6 text-center">
            {Icon && <Icon className="text-[#DC0000] mx-auto mb-2" size={24} />}
            <div className="text-3xl font-bold text-white">{value}</div>
            <div className="text-gray-400 text-sm">{label}</div>
        </div>
    );
}
