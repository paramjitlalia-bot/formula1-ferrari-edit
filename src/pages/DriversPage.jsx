import { Trophy, Flag, Timer, Award, MapPin, Calendar } from 'lucide-react';

const drivers = [
    {
        number: 16,
        name: "Charles Leclerc",
        country: "Monaco",
        birthDate: "October 16, 1997",
        image: "/leclerc.png",
        bio: "The Monegasque prince of Ferrari, Charles Leclerc has been with the Scuderia since 2019. Known for his qualifying pace and racecraft, he continues to be the team leader heading into the 2026 regulations era.",
        stats: {
            wins: 8,
            poles: 27,
            podiums: 50,
            fastestLaps: 10,
            championships: 0,
            careerPoints: 1914
        },
        season2025: {
            position: 5,
            points: 242,
            wins: 0,
            poles: 1,
            podiums: 7
        },
        achievements: [
            "2024 Monaco GP Winner",
            "7 Podiums in 2025",
            "Most Poles for Ferrari since Schumacher",
            "2017 F2 Champion"
        ]
    },
    {
        number: 44,
        name: "Lewis Hamilton",
        country: "United Kingdom",
        birthDate: "January 7, 1985",
        image: "/hamilton.png",
        bio: "The 7-time World Champion made his historic move to Ferrari in 2025, fulfilling a childhood dream. Despite a challenging adaptation year, the legendary driver brings unmatched experience to Maranello.",
        stats: {
            wins: 105,
            poles: 104,
            podiums: 202,
            fastestLaps: 67,
            championships: 7,
            careerPoints: 4906
        },
        season2025: {
            position: 6,
            points: 156,
            wins: 0,
            poles: 0,
            podiums: 0
        },
        achievements: [
            "7x World Champion",
            "Most Wins in F1 History (105)",
            "Most Poles in F1 History (104)",
            "First Season with Ferrari in 2025"
        ]
    }
];

export default function DriversPage() {
    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        OUR <span className="text-[#DC0000]">DRIVERS</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Meet the warriors in red who represent the Prancing Horse on circuits around the world
                    </p>
                </div>

                {/* Driver Profiles */}
                <div className="space-y-16">
                    {drivers.map((driver, index) => (
                        <div key={driver.number} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8`}>
                            {/* Driver Image */}
                            <div className="lg:w-1/2">
                                <div className="relative aspect-[4/3] glass rounded-2xl overflow-hidden group">
                                    <img
                                        src={driver.image}
                                        alt={driver.name}
                                        className="absolute inset-0 w-full h-full object-cover object-top"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute top-4 right-4 bg-[#DC0000] text-white text-3xl font-bold px-4 py-2 rounded-lg">
                                        #{driver.number}
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <div className="text-4xl font-bold text-white">{driver.name}</div>
                                        <div className="flex items-center gap-2 text-[#DC0000] mt-2">
                                            <MapPin size={16} />
                                            {driver.country}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Driver Info */}
                            <div className="lg:w-1/2 space-y-6">
                                <div className="glass rounded-xl p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-16 h-16 bg-[#DC0000] rounded-lg flex items-center justify-center">
                                            <span className="text-white font-bold text-2xl">#{driver.number}</span>
                                        </div>
                                        <div>
                                            <h2 className="text-2xl font-bold text-white">{driver.name}</h2>
                                            <div className="flex items-center gap-2 text-gray-400 text-sm">
                                                <Calendar size={14} />
                                                {driver.birthDate}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-gray-300">{driver.bio}</p>
                                </div>

                                {/* 2025 Season Stats */}
                                <div className="glass rounded-xl p-6 border-l-4 border-[#DC0000]">
                                    <h3 className="text-white font-semibold mb-4">2025 Season</h3>
                                    <div className="grid grid-cols-3 gap-4 text-center">
                                        <div>
                                            <div className="text-2xl font-bold text-[#DC0000]">P{driver.season2025.position}</div>
                                            <div className="text-xs text-gray-400">Championship</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-white">{driver.season2025.points}</div>
                                            <div className="text-xs text-gray-400">Points</div>
                                        </div>
                                        <div>
                                            <div className="text-2xl font-bold text-white">{driver.season2025.podiums}</div>
                                            <div className="text-xs text-gray-400">Podiums</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Career Stats Grid */}
                                <div>
                                    <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Career Stats</h4>
                                    <div className="grid grid-cols-3 gap-4">
                                        <StatBox icon={Trophy} value={driver.stats.wins} label="Wins" />
                                        <StatBox icon={Flag} value={driver.stats.poles} label="Poles" />
                                        <StatBox icon={Award} value={driver.stats.podiums} label="Podiums" />
                                        <StatBox icon={Timer} value={driver.stats.fastestLaps} label="Fastest Laps" />
                                        <StatBox value={driver.stats.careerPoints} label="Career Points" />
                                        <StatBox value={driver.stats.championships} label="Championships" highlight={driver.stats.championships > 0} />
                                    </div>
                                </div>

                                {/* Achievements */}
                                <div className="glass rounded-xl p-6">
                                    <h3 className="text-white font-semibold mb-4">Key Achievements</h3>
                                    <ul className="space-y-2">
                                        {driver.achievements.map((achievement, i) => (
                                            <li key={i} className="flex items-center gap-3 text-gray-300">
                                                <span className="w-2 h-2 bg-[#DC0000] rounded-full" />
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Team Principal Section */}
                <div className="mt-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-white mb-4">TEAM LEADERSHIP</h2>
                    </div>

                    <div className="glass rounded-2xl p-8 max-w-2xl mx-auto text-center">
                        <div className="w-24 h-24 bg-[#DC0000]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="text-3xl">👨‍💼</span>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Frédéric Vasseur</h3>
                        <p className="text-[#DC0000] mb-4">Team Principal</p>
                        <p className="text-gray-400">
                            Leading Scuderia Ferrari since 2023, bringing decades of motorsport experience
                            and guiding the team through the exciting Hamilton era.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatBox({ icon: Icon, value, label, highlight }) {
    return (
        <div className={`glass rounded-xl p-4 text-center ${highlight ? 'border-[#FFD700] bg-[#FFD700]/10' : ''}`}>
            {Icon && <Icon className="text-[#DC0000] mx-auto mb-2" size={20} />}
            <div className="text-2xl font-bold text-white">{value}</div>
            <div className="text-gray-400 text-xs">{label}</div>
        </div>
    );
}
