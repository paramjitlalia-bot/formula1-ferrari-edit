import { Heart, Home, Music, Palette, Utensils, Shirt, MapPin, Gem, Dog, Camera, Dumbbell } from 'lucide-react';

const drivers = [
    {
        name: 'Charles Leclerc',
        nickname: 'The Monaco Prince',
        emoji: '👑',
        number: 16,
        image: '/leclerc.png',
        personal: {
            born: 'October 16, 1997',
            from: 'Monte Carlo, Monaco',
            status: 'Engaged 💍',
            partner: 'Alexandra Saint Mleux',
            partnerInfo: 'Art history student from Italy, studied at École du Louvre in Paris. They got engaged in November 2025!',
            pet: 'Leo (miniature dachshund) 🐕',
        },
        homes: [
            { location: 'Monte Carlo, Monaco', type: 'Primary', description: 'Luxurious apartment with Mediterranean views, white grand piano, sim racing room' },
            { location: 'Maranello, Italy', type: 'Near Ferrari HQ', description: 'Close to the factory for testing and development' },
            { location: 'Miami, USA', type: 'Waterfront', description: 'For the American races and off-season relaxation' },
        ],
        hobbies: [
            { icon: Music, name: 'Piano & Music', description: 'Releases original songs on Spotify! Started during COVID lockdowns.' },
            { icon: Palette, name: 'Chess', description: 'Plays competitively with Lewis Hamilton and other drivers.' },
            { icon: Shirt, name: 'Fashion', description: 'Modeled for Giorgio Armani, dreams of launching his own streetwear brand.' },
            { icon: Camera, name: 'Photography', description: 'Loves architecture and the works of Jean-Michel Basquiat.' },
            { icon: Dumbbell, name: 'Sports', description: 'Skiing, surfing, golf, and padel tennis in his free time.' },
        ],
        style: 'Minimalist luxury - white walls, striking artwork, elegant marble spaces. His Monaco apartment has a dedicated gaming/sim racing room.',
        funFacts: [
            'His full name is Charles Marc Hervé Perceval Leclerc',
            'His brother Arthur also races in motorsport',
            'He visits Monaco Top Cars Collection museum for racing inspiration',
            'He plays chess with Lewis Hamilton between races!',
        ],
    },
    {
        name: 'Lewis Hamilton',
        nickname: 'The GOAT in Red',
        emoji: '🦁',
        number: 44,
        image: '/hamilton.png',
        personal: {
            born: 'January 7, 1985',
            from: 'Stevenage, United Kingdom',
            status: 'Single',
            lifestyle: 'Vegan since 2017 🌱',
        },
        homes: [
            { location: 'London, UK', type: 'Primary', description: 'Chose this home specifically because it\'s close to his favorite Indian restaurant!' },
            { location: 'Monaco', type: 'Tax residence', description: 'Like most F1 drivers, for the favorable tax situation' },
            { location: 'Colorado, USA', type: 'Mountain retreat', description: 'For snowboarding and outdoor activities' },
        ],
        hobbies: [
            { icon: Music, name: 'Music Production', description: 'Plays guitar since age 13, piano, and DJs. Recorded as "XNDA" on Christina Aguilera\'s album!' },
            { icon: Shirt, name: 'Fashion Design', description: 'Designed for Dior menswear, has his own brand "+44", collaborated with Tommy Hilfiger.' },
            { icon: Utensils, name: 'Vegan Cuisine', description: 'Founded Neat Burger chain. Loves Indian food and Mexican vegan tacos.' },
            { icon: Palette, name: 'Art & Culture', description: 'Deeply interested in African art and conscious fashion choices.' },
        ],
        diet: {
            title: 'Vegan Lifestyle',
            description: 'Went vegan in 2017 and credits it with improving his energy, sleep, skin, and mental clarity.',
            meals: [
                { time: 'Breakfast', food: 'Plant-based smoothie with protein, or avocado toast with fruit' },
                { time: 'Lunch', food: 'Big salads with lots of avocado and vegetables' },
                { time: 'Dinner', food: 'Plant-based curries or Middle Eastern dishes like falafel' },
                { time: 'Snacks', food: 'Nuts and vegan protein bars throughout the day' },
            ],
        },
        style: 'Bold and experimental - known for pushing fashion boundaries in F1. Diamond jewelry, unique silhouettes, layered pieces.',
        funFacts: [
            'He chose his London home because it\'s near an Indian restaurant!',
            'His fashion brand "+44" is named after his driver number',
            'He\'s a huge fan of reggae, hip hop, Beatles, and Jimi Hendrix',
            'He recorded secretly as "XNDA" before anyone knew it was him',
        ],
    },
];

export default function LifestylePage() {
    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        BEYOND THE <span className="text-[#DC0000]">HELMET</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Who are Ferrari's drivers when they're not racing at 350 km/h?
                        Discover their homes, hobbies, fashion, and the lives they lead off the track.
                    </p>
                </div>

                {/* Driver Lifestyle Sections */}
                {drivers.map((driver, index) => (
                    <div key={driver.name} className={`mb-20 ${index > 0 ? 'pt-12 border-t border-white/10' : ''}`}>
                        {/* Driver Header */}
                        <div className="flex flex-col lg:flex-row gap-8 mb-12">
                            <div className="lg:w-1/3">
                                <div className="relative aspect-square glass rounded-2xl overflow-hidden">
                                    <img
                                        src={driver.image}
                                        alt={driver.name}
                                        className="absolute inset-0 w-full h-full object-cover object-top"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                                    <div className="absolute top-4 right-4 bg-[#DC0000] text-white text-2xl font-bold px-3 py-1 rounded-lg">
                                        #{driver.number}
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <div className="text-4xl mb-2">{driver.emoji}</div>
                                        <div className="text-2xl font-bold text-white">{driver.name}</div>
                                        <div className="text-[#DC0000]">{driver.nickname}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="lg:w-2/3 space-y-6">
                                {/* Personal Info */}
                                <div className="glass rounded-xl p-6">
                                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                        <Heart className="text-[#DC0000]" size={20} />
                                        Personal Life
                                    </h3>
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <div className="text-gray-400 text-sm">Born</div>
                                            <div className="text-white">{driver.personal.born}</div>
                                        </div>
                                        <div>
                                            <div className="text-gray-400 text-sm">From</div>
                                            <div className="text-white">{driver.personal.from}</div>
                                        </div>
                                        <div>
                                            <div className="text-gray-400 text-sm">Status</div>
                                            <div className="text-white">{driver.personal.status}</div>
                                        </div>
                                        {driver.personal.partner && (
                                            <div>
                                                <div className="text-gray-400 text-sm">Partner</div>
                                                <div className="text-white">{driver.personal.partner}</div>
                                            </div>
                                        )}
                                        {driver.personal.pet && (
                                            <div className="sm:col-span-2">
                                                <div className="text-gray-400 text-sm">Pet</div>
                                                <div className="text-white">{driver.personal.pet}</div>
                                            </div>
                                        )}
                                    </div>
                                    {driver.personal.partnerInfo && (
                                        <div className="mt-4 p-4 bg-[#DC0000]/10 rounded-lg">
                                            <div className="flex items-center gap-2 text-[#DC0000] font-medium mb-2">
                                                <Gem size={16} />
                                                About {driver.personal.partner}
                                            </div>
                                            <p className="text-gray-300 text-sm">{driver.personal.partnerInfo}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Style */}
                                <div className="glass rounded-xl p-6">
                                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                                        <Shirt className="text-[#DC0000]" size={20} />
                                        Style & Aesthetic
                                    </h3>
                                    <p className="text-gray-300">{driver.style}</p>
                                </div>
                            </div>
                        </div>

                        {/* Homes */}
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Home className="text-[#DC0000]" size={24} />
                                Where They Live
                            </h3>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {driver.homes.map((home, i) => (
                                    <div key={i} className="glass rounded-xl p-5">
                                        <div className="flex items-center gap-2 mb-2">
                                            <MapPin className="text-[#DC0000]" size={16} />
                                            <span className="text-white font-medium">{home.location}</span>
                                        </div>
                                        <div className="text-[#DC0000] text-sm mb-2">{home.type}</div>
                                        <p className="text-gray-400 text-sm">{home.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Hobbies */}
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-white mb-4">🎯 Hobbies & Interests</h3>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {driver.hobbies.map((hobby, i) => (
                                    <div key={i} className="glass rounded-xl p-5 hover:border-[#DC0000]/50 transition-all">
                                        <hobby.icon className="text-[#DC0000] mb-3" size={24} />
                                        <div className="text-white font-medium mb-2">{hobby.name}</div>
                                        <p className="text-gray-400 text-sm">{hobby.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Diet (Hamilton only) */}
                        {driver.diet && (
                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <Utensils className="text-[#DC0000]" size={24} />
                                    {driver.diet.title}
                                </h3>
                                <div className="glass rounded-xl p-6">
                                    <p className="text-gray-300 mb-6">{driver.diet.description}</p>
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {driver.diet.meals.map((meal, i) => (
                                            <div key={i} className="bg-white/5 rounded-lg p-4">
                                                <div className="text-[#DC0000] font-medium mb-2">{meal.time}</div>
                                                <p className="text-gray-300 text-sm">{meal.food}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Fun Facts */}
                        <div>
                            <h3 className="text-xl font-bold text-white mb-4">✨ Did You Know?</h3>
                            <div className="glass rounded-xl p-6">
                                <ul className="space-y-3">
                                    {driver.funFacts.map((fact, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-300">
                                            <span className="text-[#DC0000] mt-1">•</span>
                                            {fact}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}

                {/* CTA */}
                <div className="text-center mt-16">
                    <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
                        <div className="text-4xl mb-4">💫</div>
                        <h3 className="text-2xl font-bold text-white mb-4">Want More Insider Content?</h3>
                        <p className="text-gray-400 mb-6">
                            Follow us for daily updates on driver lifestyles, behind-the-scenes moments, and exclusive insights from the paddock.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a href="#" className="bg-[#DC0000] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#A80000] transition-colors">
                                Follow on Instagram
                            </a>
                            <a href="#" className="bg-white/10 text-white px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-colors">
                                Follow on TikTok
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
