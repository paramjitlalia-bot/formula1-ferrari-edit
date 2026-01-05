import { useState } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus, ChevronUp, ChevronDown } from 'lucide-react';

const driverStandings = [
    { pos: 1, name: 'Lando Norris', team: 'McLaren', points: 420, wins: 8, trend: 'same', nationality: 'GBR', champion: true },
    { pos: 2, name: 'Max Verstappen', team: 'Red Bull Racing', points: 418, wins: 7, trend: 'same', nationality: 'NED' },
    { pos: 3, name: 'Oscar Piastri', team: 'McLaren', points: 356, wins: 3, trend: 'same', nationality: 'AUS' },
    { pos: 4, name: 'George Russell', team: 'Mercedes', points: 268, wins: 2, trend: 'up', nationality: 'GBR' },
    { pos: 5, name: 'Charles Leclerc', team: 'Ferrari', points: 242, wins: 0, trend: 'same', ferrari: true, nationality: 'MON' },
    { pos: 6, name: 'Lewis Hamilton', team: 'Ferrari', points: 156, wins: 0, trend: 'down', ferrari: true, nationality: 'GBR' },
    { pos: 7, name: 'Sergio Perez', team: 'Red Bull Racing', points: 152, wins: 0, trend: 'down', nationality: 'MEX' },
    { pos: 8, name: 'Carlos Sainz', team: 'Williams', points: 148, wins: 0, trend: 'same', nationality: 'ESP' },
    { pos: 9, name: 'Fernando Alonso', team: 'Aston Martin', points: 94, wins: 0, trend: 'same', nationality: 'ESP' },
    { pos: 10, name: 'Kimi Antonelli', team: 'Mercedes', points: 87, wins: 0, trend: 'up', nationality: 'ITA' },
];

const constructorStandings = [
    { pos: 1, name: 'McLaren', points: 776, color: '#FF8700', trend: 'same', champion: true },
    { pos: 2, name: 'Mercedes', points: 469, color: '#00D2BE', trend: 'up' },
    { pos: 3, name: 'Red Bull Racing', points: 451, color: '#1E41FF', trend: 'down' },
    { pos: 4, name: 'Ferrari', points: 398, color: '#DC0000', trend: 'down', ferrari: true },
    { pos: 5, name: 'Williams', points: 142, color: '#005AFF', trend: 'up' },
    { pos: 6, name: 'Racing Bulls', points: 94, color: '#2B4562', trend: 'same' },
    { pos: 7, name: 'Aston Martin', points: 86, color: '#006F62', trend: 'down' },
    { pos: 8, name: 'Haas', points: 52, color: '#B6BABD', trend: 'up' },
    { pos: 9, name: 'Alpine', points: 38, color: '#0090FF', trend: 'same' },
    { pos: 10, name: 'Sauber', points: 6, color: '#52E252', trend: 'same' },
];

export default function StandingsPage() {
    const [activeTab, setActiveTab] = useState('drivers');

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        2025 <span className="text-[#DC0000]">STANDINGS</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Final championship standings for the 2025 season
                    </p>
                </div>

                {/* Ferrari Summary */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="glass rounded-2xl p-6 border-l-4 border-[#DC0000]">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 bg-[#DC0000] rounded-lg flex items-center justify-center">
                                <Trophy size={24} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg">Constructors' Championship</h3>
                                <p className="text-gray-400 text-sm">Scuderia Ferrari</p>
                            </div>
                        </div>
                        <div className="flex items-end gap-4">
                            <div className="text-5xl font-bold text-[#DC0000]">4th</div>
                            <div>
                                <div className="text-2xl font-bold text-white">398 pts</div>
                                <div className="text-gray-400 text-sm">378 behind champions</div>
                            </div>
                        </div>
                    </div>

                    <div className="glass rounded-2xl p-6">
                        <h3 className="text-white font-bold text-lg mb-4">Ferrari Drivers</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-[#DC0000] rounded-lg flex items-center justify-center text-white font-bold text-sm">16</div>
                                    <span className="text-white">Charles Leclerc</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-white font-bold">5th</div>
                                    <div className="text-gray-400 text-sm">242 pts</div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-[#DC0000] rounded-lg flex items-center justify-center text-white font-bold text-sm">44</div>
                                    <span className="text-white">Lewis Hamilton</span>
                                </div>
                                <div className="text-right">
                                    <div className="text-white font-bold">6th</div>
                                    <div className="text-gray-400 text-sm">156 pts</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Season Highlight */}
                <div className="glass rounded-2xl p-6 mb-12 border border-[#FF8700]/30">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#FF8700] rounded-lg flex items-center justify-center">
                            <Trophy size={24} className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">2025 World Champion</h3>
                            <p className="text-[#FF8700]">Lando Norris - McLaren (First Championship! 🏆)</p>
                        </div>
                    </div>
                </div>

                {/* Tab Selector */}
                <div className="flex justify-center mb-8">
                    <div className="bg-white/10 rounded-xl p-1 inline-flex">
                        <button
                            onClick={() => setActiveTab('drivers')}
                            className={`px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'drivers'
                                    ? 'bg-[#DC0000] text-white'
                                    : 'text-gray-300 hover:text-white'
                                }`}
                        >
                            Drivers Championship
                        </button>
                        <button
                            onClick={() => setActiveTab('constructors')}
                            className={`px-6 py-3 rounded-lg font-medium transition-all ${activeTab === 'constructors'
                                    ? 'bg-[#DC0000] text-white'
                                    : 'text-gray-300 hover:text-white'
                                }`}
                        >
                            Constructors Championship
                        </button>
                    </div>
                </div>

                {/* Standings Table */}
                <div className="glass rounded-2xl overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-white/5">
                            <tr>
                                <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">Pos</th>
                                <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm">
                                    {activeTab === 'drivers' ? 'Driver' : 'Team'}
                                </th>
                                {activeTab === 'drivers' && (
                                    <th className="text-left py-4 px-6 text-gray-400 font-medium text-sm hidden md:table-cell">Team</th>
                                )}
                                <th className="text-center py-4 px-6 text-gray-400 font-medium text-sm">Points</th>
                                {activeTab === 'drivers' && (
                                    <th className="text-center py-4 px-6 text-gray-400 font-medium text-sm hidden sm:table-cell">Wins</th>
                                )}
                                <th className="text-center py-4 px-6 text-gray-400 font-medium text-sm">Trend</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(activeTab === 'drivers' ? driverStandings : constructorStandings).map((item, index) => (
                                <tr
                                    key={item.name}
                                    className={`border-t border-white/10 hover:bg-white/5 transition-colors ${item.ferrari ? 'bg-[#DC0000]/10' : ''
                                        } ${item.champion ? 'bg-[#FFD700]/10' : ''}`}
                                >
                                    <td className="py-4 px-6">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${item.pos === 1 ? 'bg-[#FFD700] text-black' :
                                                item.pos === 2 ? 'bg-[#C0C0C0] text-black' :
                                                    item.pos === 3 ? 'bg-[#CD7F32] text-black' :
                                                        'bg-white/10 text-white'
                                            }`}>
                                            {item.pos}
                                        </div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex items-center gap-3">
                                            {activeTab === 'constructors' && (
                                                <div
                                                    className="w-1 h-8 rounded-full"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                            )}
                                            <div>
                                                <div className={`font-semibold flex items-center gap-2 ${item.ferrari ? 'text-[#DC0000]' : 'text-white'}`}>
                                                    {item.name}
                                                    {item.champion && <span className="text-[#FFD700]">🏆</span>}
                                                </div>
                                                {activeTab === 'drivers' && (
                                                    <div className="text-gray-400 text-xs md:hidden">{item.team}</div>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    {activeTab === 'drivers' && (
                                        <td className="py-4 px-6 text-gray-400 hidden md:table-cell">{item.team}</td>
                                    )}
                                    <td className="py-4 px-6 text-center">
                                        <span className="text-white font-bold text-lg">{item.points}</span>
                                    </td>
                                    {activeTab === 'drivers' && (
                                        <td className="py-4 px-6 text-center hidden sm:table-cell">
                                            <span className="text-white">{item.wins}</span>
                                        </td>
                                    )}
                                    <td className="py-4 px-6">
                                        <div className="flex justify-center">
                                            {item.trend === 'up' && <ChevronUp className="text-green-500" size={20} />}
                                            {item.trend === 'down' && <ChevronDown className="text-red-500" size={20} />}
                                            {item.trend === 'same' && <Minus className="text-gray-500" size={20} />}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Legend */}
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                        <span className="text-[#FFD700]">🏆</span>
                        <span className="text-gray-400">2025 Champion</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ChevronUp className="text-green-500" size={16} />
                        <span className="text-gray-400">Position gained</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <ChevronDown className="text-red-500" size={16} />
                        <span className="text-gray-400">Position lost</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[#DC0000]/30 rounded" />
                        <span className="text-gray-400">Ferrari</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
