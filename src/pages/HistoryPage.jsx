import { useState } from 'react';
import { Trophy, Flag, Clock, Star, ChevronDown, ChevronUp } from 'lucide-react';

const timeline = [
    { year: 1898, title: 'Enzo Ferrari Born', description: 'Enzo Anselmo Giuseppe Maria Ferrari is born in Modena, Italy. At age 10, he watches a race that ignites his lifelong passion.', era: 'origins' },
    { year: 1929, title: 'Scuderia Ferrari Founded', description: 'Enzo founds Scuderia Ferrari as a racing team for Alfa Romeo drivers. The Prancing Horse is born.', era: 'origins' },
    { year: 1947, title: 'First Ferrari Car', description: 'The Ferrari 125 S becomes the first car to bear the Ferrari name. A 1.5L V12 engine powers the legend.', era: 'origins' },
    { year: 1950, title: 'F1 World Championship Begins', description: 'Ferrari enters Formula 1 at the Monaco Grand Prix. The only team to compete in every season since.', era: 'early' },
    { year: 1951, title: 'First F1 Victory', description: 'José Froilán González wins the British GP - Ferrari\'s first F1 win, beating Alfa Romeo!', era: 'early', highlight: true },
    { year: 1952, title: 'First World Championship', description: 'Alberto Ascari becomes Ferrari\'s first F1 World Champion. He wins again in 1953.', era: 'early', highlight: true },
    { year: 1956, title: 'Fangio\'s Title', description: 'Juan Manuel Fangio wins his 4th title with Ferrari. Peter Collins famously hands over his car.', era: 'early' },
    { year: 1975, title: 'Lauda\'s First Title', description: 'Niki Lauda brings the championship back to Ferrari after years of struggle.', era: 'lauda', highlight: true },
    { year: 1976, title: 'Lauda\'s Miracle Comeback', description: 'After a horrific crash at Nürburgring, Lauda returns just 42 days later. One of sport\'s greatest comebacks.', era: 'lauda', highlight: true },
    { year: 1977, title: 'Lauda\'s Second Title', description: 'Niki Lauda wins his second championship with Ferrari before moving to Brabham.', era: 'lauda' },
    { year: 1979, title: 'Scheckter\'s Championship', description: 'Jody Scheckter wins Ferrari\'s last Drivers\' Championship for 21 years.', era: 'drought' },
    { year: 1988, title: 'The Monza Miracle', description: 'Weeks after Enzo Ferrari\'s death, Berger & Alboreto score emotional 1-2 at Monza. The Tifosi weep.', era: 'drought', highlight: true },
    { year: 1996, title: 'Schumacher Arrives', description: 'Michael Schumacher joins Ferrari with one mission: bring back the championship.', era: 'schumacher' },
    { year: 1999, title: 'Constructors\' Title Returns', description: 'Ferrari wins the Constructors\' Championship for the first time since 1983.', era: 'schumacher' },
    { year: 2000, title: 'The Drought Ends', description: 'Schumacher wins the Drivers\' Championship at Suzuka. Ferrari\'s first since 1979. 21 years of waiting is over.', era: 'schumacher', highlight: true },
    { year: 2004, title: 'Ultimate Dominance', description: 'Schumacher wins 13 of 18 races. Ferrari wins both championships. The most dominant season ever.', era: 'schumacher', highlight: true },
    { year: 2007, title: 'Räikkönen\'s Title', description: 'Kimi Räikkönen wins the championship by 1 point. Ferrari\'s last Drivers\' Title to date.', era: 'modern' },
    { year: 2019, title: 'Leclerc Joins Ferrari', description: 'Charles Leclerc arrives at Ferrari and immediately impresses, winning at Spa and Monza.', era: 'modern' },
    { year: 2022, title: '9,000 Points Milestone', description: 'Ferrari becomes the first team to score 9,000 F1 points. A testament to their enduring legacy.', era: 'modern' },
    { year: 2024, title: 'Leclerc Wins Monaco', description: 'Charles Leclerc finally wins his home race in Monaco. Years of heartbreak end in tears of joy.', era: 'modern', highlight: true },
    { year: 2024, title: '10,000 Points', description: 'Ferrari reaches 10,000 championship points at the Belgian GP. No other team comes close.', era: 'modern' },
    { year: 2025, title: 'Hamilton Joins Ferrari', description: 'Lewis Hamilton fulfills a childhood dream, joining Ferrari for his final F1 chapter.', era: 'modern', highlight: true },
];

const legends = [
    {
        name: 'Michael Schumacher',
        era: '1996-2006',
        titles: 5,
        wins: 72,
        image: '🏎️',
        story: 'The greatest era in Ferrari history. Schumacher transformed the team from also-rans into the most dominant force F1 has ever seen. Five consecutive titles (2000-2004), 72 wins, and a legacy that defined what it means to be a Ferrari champion.',
        quote: '"I\'ve always believed that you should never, ever give up and you should always keep fighting even when there\'s only a slightest chance."',
    },
    {
        name: 'Niki Lauda',
        era: '1974-1977',
        titles: 2,
        wins: 15,
        image: '🧢',
        story: 'The most courageous comeback in motorsport history. After his terrifying crash at Nürburgring in 1976, Lauda returned just 42 days later with bandages still on his head. His analytical approach and fearless driving brought Ferrari back to the top.',
        quote: '"From success you learn absolutely nothing. From failure and setbacks you can learn everything."',
    },
    {
        name: 'Alberto Ascari',
        era: '1950-1953',
        titles: 2,
        wins: 13,
        image: '🏆',
        story: 'Ferrari\'s first true legend. Ascari dominated the early years of F1 with a perfectionist\'s approach. His 1952 season saw him win 6 consecutive races - a record that stood for decades.',
        quote: 'The master of precision, Ascari made winning look effortless.',
    },
    {
        name: 'Gilles Villeneuve',
        era: '1977-1982',
        titles: 0,
        wins: 6,
        image: '❤️',
        story: 'No titles, yet perhaps the most beloved Ferrari driver ever. Villeneuve raced with his heart, entertaining fans with his spectacular, all-or-nothing style. His tragic death at Zolder in 1982 left the F1 world in mourning.',
        quote: '"If you no longer go for a gap that exists, you are no longer a racing driver."',
    },
];

const records = [
    { label: 'Constructors\' Championships', value: 16, icon: Trophy },
    { label: 'Drivers\' Championships', value: 15, icon: Star },
    { label: 'Grand Prix Victories', value: '245+', icon: Flag },
    { label: 'Consecutive Seasons', value: 75, icon: Clock },
];

export default function HistoryPage() {
    const [expandedEra, setExpandedEra] = useState('all');

    const filteredTimeline = expandedEra === 'all'
        ? timeline
        : timeline.filter(item => item.era === expandedEra);

    const eras = [
        { key: 'all', label: 'All Eras' },
        { key: 'origins', label: 'Origins (1898-1949)' },
        { key: 'early', label: 'Early Glory (1950-1960)' },
        { key: 'lauda', label: 'Lauda Era (1974-1977)' },
        { key: 'drought', label: 'The Drought (1980-1995)' },
        { key: 'schumacher', label: 'Schumacher Era (1996-2006)' },
        { key: 'modern', label: 'Modern Era (2007-Now)' },
    ];

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        FERRARI <span className="text-[#DC0000]">LEGENDS</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        From Enzo's dream in 1929 to Hamilton in red - the greatest story in motorsport history.
                    </p>
                </div>

                {/* Enzo Quote */}
                <div className="glass rounded-2xl p-8 mb-16 text-center border-l-4 border-[#DC0000]">
                    <div className="text-5xl mb-4">🐴</div>
                    <blockquote className="text-xl sm:text-2xl text-white italic mb-4">
                        "I have never sold a car to a customer who didn't have the intelligence to buy horses."
                    </blockquote>
                    <cite className="text-[#DC0000]">— Enzo Ferrari, Founder</cite>
                </div>

                {/* Records */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {records.map((record) => (
                        <div key={record.label} className="glass rounded-xl p-6 text-center">
                            <record.icon className="text-[#DC0000] mx-auto mb-3" size={28} />
                            <div className="text-3xl font-bold text-white mb-1">{record.value}</div>
                            <div className="text-gray-400 text-sm">{record.label}</div>
                        </div>
                    ))}
                </div>

                {/* Legendary Drivers */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">👑 Legendary Drivers</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {legends.map((legend) => (
                            <div key={legend.name} className="glass rounded-xl p-6 hover:border-[#DC0000]/50 transition-all">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="text-4xl">{legend.image}</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{legend.name}</h3>
                                        <div className="text-[#DC0000] text-sm">{legend.era}</div>
                                        <div className="flex gap-4 mt-2 text-sm text-gray-400">
                                            <span>{legend.titles} Titles</span>
                                            <span>{legend.wins} Wins</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-300 mb-4">{legend.story}</p>
                                <blockquote className="text-gray-400 italic text-sm border-l-2 border-[#DC0000] pl-4">
                                    {legend.quote}
                                </blockquote>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline */}
                <div>
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">📅 The Complete Timeline</h2>

                    {/* Era Filter */}
                    <div className="flex flex-wrap justify-center gap-2 mb-8">
                        {eras.map((era) => (
                            <button
                                key={era.key}
                                onClick={() => setExpandedEra(era.key)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${expandedEra === era.key
                                        ? 'bg-[#DC0000] text-white'
                                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                    }`}
                            >
                                {era.label}
                            </button>
                        ))}
                    </div>

                    {/* Timeline Items */}
                    <div className="relative">
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#DC0000]/30" />

                        <div className="space-y-6">
                            {filteredTimeline.map((item, index) => (
                                <div
                                    key={`${item.year}-${item.title}`}
                                    className={`relative flex flex-col md:flex-row gap-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                                        }`}
                                >
                                    {/* Dot */}
                                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-[#DC0000] rounded-full transform -translate-x-1/2 mt-6 z-10" />

                                    {/* Content */}
                                    <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                        <div className={`glass rounded-xl p-5 ${item.highlight ? 'border-l-4 border-[#DC0000]' : ''}`}>
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="bg-[#DC0000] text-white text-sm font-bold px-3 py-1 rounded">
                                                    {item.year}
                                                </span>
                                                {item.highlight && <Star className="text-[#FFD700]" size={16} />}
                                            </div>
                                            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                            <p className="text-gray-400 text-sm">{item.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* The Prancing Horse Story */}
                <div className="mt-16 glass rounded-2xl p-8">
                    <h2 className="text-2xl font-bold text-white mb-6 text-center">🐴 The Prancing Horse</h2>
                    <div className="max-w-3xl mx-auto text-center">
                        <p className="text-gray-300 mb-4">
                            The famous Cavallino Rampante (Prancing Horse) was originally painted on the fighter plane of
                            Francesco Baracca, Italy's top World War I flying ace. After a race, Baracca's mother
                            suggested Enzo Ferrari use it on his cars for good luck.
                        </p>
                        <p className="text-gray-300">
                            The yellow background represents the color of Modena, Enzo's hometown. Today, it's
                            one of the most recognizable logos in the world - a symbol of speed, luxury, and
                            the relentless pursuit of excellence.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
