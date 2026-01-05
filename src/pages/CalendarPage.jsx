import { useState, useEffect } from 'react';
import { Calendar, MapPin, Flag, Clock, Zap, Trophy, ChevronRight } from 'lucide-react';

const races2026 = [
    { round: 1, name: 'Australian GP', circuit: 'Albert Park', location: 'Melbourne', date: '2026-03-06', endDate: '2026-03-08', sprint: false, special: 'Season Opener' },
    { round: 2, name: 'Chinese GP', circuit: 'Shanghai International', location: 'Shanghai', date: '2026-03-13', endDate: '2026-03-15', sprint: true },
    { round: 3, name: 'Japanese GP', circuit: 'Suzuka Circuit', location: 'Suzuka', date: '2026-03-27', endDate: '2026-03-29', sprint: false },
    { round: 4, name: 'Bahrain GP', circuit: 'Bahrain International', location: 'Sakhir', date: '2026-04-10', endDate: '2026-04-12', sprint: false },
    { round: 5, name: 'Saudi Arabian GP', circuit: 'Jeddah Corniche', location: 'Jeddah', date: '2026-04-17', endDate: '2026-04-19', sprint: false },
    { round: 6, name: 'Miami GP', circuit: 'Miami Int\'l Autodrome', location: 'Miami', date: '2026-05-01', endDate: '2026-05-03', sprint: true },
    { round: 7, name: 'Canadian GP', circuit: 'Circuit Gilles Villeneuve', location: 'Montreal', date: '2026-05-22', endDate: '2026-05-24', sprint: true },
    { round: 8, name: 'Monaco GP', circuit: 'Circuit de Monaco', location: 'Monaco', date: '2026-06-05', endDate: '2026-06-07', sprint: false, special: "Leclerc's Home Race! 🏠" },
    { round: 9, name: 'Spanish GP', circuit: 'Barcelona-Catalunya', location: 'Barcelona', date: '2026-06-12', endDate: '2026-06-14', sprint: false },
    { round: 10, name: 'Austrian GP', circuit: 'Red Bull Ring', location: 'Spielberg', date: '2026-06-26', endDate: '2026-06-28', sprint: false },
    { round: 11, name: 'British GP', circuit: 'Silverstone', location: 'Silverstone', date: '2026-07-03', endDate: '2026-07-05', sprint: true, special: "Hamilton's Home Race! 🦁" },
    { round: 12, name: 'Belgian GP', circuit: 'Spa-Francorchamps', location: 'Stavelot', date: '2026-07-17', endDate: '2026-07-19', sprint: false },
    { round: 13, name: 'Hungarian GP', circuit: 'Hungaroring', location: 'Budapest', date: '2026-07-24', endDate: '2026-07-26', sprint: false },
    { round: 14, name: 'Dutch GP', circuit: 'Circuit Zandvoort', location: 'Zandvoort', date: '2026-08-21', endDate: '2026-08-23', sprint: true },
    { round: 15, name: 'Italian GP', circuit: 'Monza', location: 'Monza', date: '2026-09-04', endDate: '2026-09-06', sprint: false, special: "Ferrari's Home Race! 🏎️" },
    { round: 16, name: 'Madrid GP', circuit: 'Madrid Circuit', location: 'Madrid', date: '2026-09-11', endDate: '2026-09-13', sprint: false, special: 'NEW CIRCUIT! 🆕' },
    { round: 17, name: 'Azerbaijan GP', circuit: 'Baku City Circuit', location: 'Baku', date: '2026-09-24', endDate: '2026-09-26', sprint: false, special: 'Saturday Race' },
    { round: 18, name: 'Singapore GP', circuit: 'Marina Bay', location: 'Singapore', date: '2026-10-09', endDate: '2026-10-11', sprint: true },
    { round: 19, name: 'United States GP', circuit: 'Circuit of the Americas', location: 'Austin', date: '2026-10-23', endDate: '2026-10-25', sprint: false },
    { round: 20, name: 'Mexican GP', circuit: 'Autódromo Hermanos Rodríguez', location: 'Mexico City', date: '2026-10-30', endDate: '2026-11-01', sprint: false },
    { round: 21, name: 'São Paulo GP', circuit: 'Interlagos', location: 'São Paulo', date: '2026-11-06', endDate: '2026-11-08', sprint: false },
    { round: 22, name: 'Las Vegas GP', circuit: 'Las Vegas Strip', location: 'Las Vegas', date: '2026-11-19', endDate: '2026-11-21', sprint: false, special: 'Saturday Night Race 🎰' },
    { round: 23, name: 'Qatar GP', circuit: 'Lusail Circuit', location: 'Lusail', date: '2026-11-27', endDate: '2026-11-29', sprint: false },
    { round: 24, name: 'Abu Dhabi GP', circuit: 'Yas Marina', location: 'Abu Dhabi', date: '2026-12-04', endDate: '2026-12-06', sprint: false, special: 'Season Finale 🏁' },
];

function getTimeUntil(dateString) {
    const now = new Date();
    const raceDate = new Date(dateString + 'T14:00:00');
    const diff = raceDate - now;

    if (diff < 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
}

function getNextRace() {
    const now = new Date();
    return races2026.find(race => new Date(race.endDate) > now) || races2026[0];
}

export default function CalendarPage() {
    const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const [nextRace, setNextRace] = useState(getNextRace());

    useEffect(() => {
        const timer = setInterval(() => {
            const next = getNextRace();
            setNextRace(next);
            const time = getTimeUntil(next.date);
            if (time) setCountdown(time);
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        2026 <span className="text-[#DC0000]">RACE CALENDAR</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        24 races across 5 continents. Follow every step of Ferrari's 2026 campaign.
                    </p>
                </div>

                {/* Next Race Countdown */}
                <div className="glass rounded-2xl p-8 mb-12 border-2 border-[#DC0000]/50 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#DC0000] via-[#FF6B6B] to-[#DC0000]" />

                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-3 h-3 bg-[#DC0000] rounded-full animate-pulse" />
                                <span className="text-[#DC0000] text-sm font-medium uppercase tracking-wider">Next Race</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">{nextRace.name}</h2>
                            <div className="flex items-center gap-4 text-gray-400">
                                <span className="flex items-center gap-1">
                                    <MapPin size={16} />
                                    {nextRace.circuit}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Calendar size={16} />
                                    {formatDate(nextRace.date)} - {formatDate(nextRace.endDate)}
                                </span>
                            </div>
                            {nextRace.special && (
                                <div className="mt-3 inline-block bg-[#DC0000]/20 text-[#DC0000] px-3 py-1 rounded-full text-sm font-medium">
                                    {nextRace.special}
                                </div>
                            )}
                        </div>

                        {/* Countdown Timer */}
                        <div className="flex gap-4">
                            {[
                                { value: countdown.days, label: 'Days' },
                                { value: countdown.hours, label: 'Hours' },
                                { value: countdown.minutes, label: 'Mins' },
                                { value: countdown.seconds, label: 'Secs' },
                            ].map(({ value, label }) => (
                                <div key={label} className="text-center">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#DC0000] rounded-xl flex items-center justify-center text-white text-2xl sm:text-3xl font-bold shadow-lg shadow-red-500/30">
                                        {String(value).padStart(2, '0')}
                                    </div>
                                    <div className="text-gray-400 text-xs mt-2 uppercase tracking-wider">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    <div className="glass rounded-xl p-4 text-center">
                        <Flag className="text-[#DC0000] mx-auto mb-2" size={24} />
                        <div className="text-2xl font-bold text-white">24</div>
                        <div className="text-gray-400 text-sm">Races</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center">
                        <Zap className="text-[#DC0000] mx-auto mb-2" size={24} />
                        <div className="text-2xl font-bold text-white">6</div>
                        <div className="text-gray-400 text-sm">Sprint Weekends</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center">
                        <MapPin className="text-[#DC0000] mx-auto mb-2" size={24} />
                        <div className="text-2xl font-bold text-white">21</div>
                        <div className="text-gray-400 text-sm">Countries</div>
                    </div>
                    <div className="glass rounded-xl p-4 text-center">
                        <Trophy className="text-[#DC0000] mx-auto mb-2" size={24} />
                        <div className="text-2xl font-bold text-white">3</div>
                        <div className="text-gray-400 text-sm">Home Races</div>
                    </div>
                </div>

                {/* Full Calendar */}
                <div className="space-y-4">
                    {races2026.map((race, index) => {
                        const isPast = new Date(race.endDate) < new Date();
                        const isNext = race.round === nextRace.round;

                        return (
                            <div
                                key={race.round}
                                className={`glass rounded-xl p-4 sm:p-6 transition-all hover:scale-[1.01] ${isNext ? 'border-2 border-[#DC0000] bg-[#DC0000]/10' : ''
                                    } ${isPast ? 'opacity-50' : ''}`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg ${isNext ? 'bg-[#DC0000] text-white' : 'bg-white/10 text-white'
                                            }`}>
                                            {race.round}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-lg font-bold text-white">{race.name}</h3>
                                                {race.sprint && (
                                                    <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-0.5 rounded-full">
                                                        SPRINT
                                                    </span>
                                                )}
                                                {isNext && (
                                                    <span className="bg-[#DC0000] text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                                                        NEXT
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-3 text-gray-400 text-sm mt-1">
                                                <span className="flex items-center gap-1">
                                                    <MapPin size={14} />
                                                    {race.location}
                                                </span>
                                                <span>•</span>
                                                <span>{race.circuit}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        {race.special && (
                                            <span className="text-[#DC0000] text-sm font-medium hidden md:block">
                                                {race.special}
                                            </span>
                                        )}
                                        <div className="text-right">
                                            <div className="text-white font-medium">
                                                {formatDate(race.date)} - {formatDate(race.endDate)}
                                            </div>
                                            <div className="text-gray-400 text-sm">2026</div>
                                        </div>
                                        <ChevronRight className="text-gray-500" size={20} />
                                    </div>
                                </div>

                                {race.special && (
                                    <div className="mt-3 md:hidden text-[#DC0000] text-sm font-medium">
                                        {race.special}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Ferrari Key Races */}
                <div className="mt-16">
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">🔥 Key Races for Ferrari</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="glass rounded-xl p-6 border-l-4 border-[#DC0000]">
                            <div className="text-3xl mb-3">🏠</div>
                            <h3 className="text-lg font-bold text-white mb-2">Monaco GP</h3>
                            <p className="text-gray-400 text-sm">Charles Leclerc's home race. He won here in 2024 after years of heartbreak!</p>
                            <div className="text-[#DC0000] text-sm mt-3">June 5-7, 2026</div>
                        </div>
                        <div className="glass rounded-xl p-6 border-l-4 border-[#DC0000]">
                            <div className="text-3xl mb-3">🏎️</div>
                            <h3 className="text-lg font-bold text-white mb-2">Italian GP</h3>
                            <p className="text-gray-400 text-sm">Ferrari's home race at Monza. The Tifosi create an atmosphere like no other!</p>
                            <div className="text-[#DC0000] text-sm mt-3">September 4-6, 2026</div>
                        </div>
                        <div className="glass rounded-xl p-6 border-l-4 border-[#DC0000]">
                            <div className="text-3xl mb-3">🦁</div>
                            <h3 className="text-lg font-bold text-white mb-2">British GP</h3>
                            <p className="text-gray-400 text-sm">Lewis Hamilton's home race. Now wearing red, expect huge crowds!</p>
                            <div className="text-[#DC0000] text-sm mt-3">July 3-5, 2026</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
