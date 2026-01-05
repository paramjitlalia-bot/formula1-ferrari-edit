import { Target, Brain, Dumbbell, Timer, Car, Heart, TrendingUp, Users, Zap, Award } from 'lucide-react';

const journeySteps = [
    {
        age: '3-7',
        title: 'Karting Begins',
        icon: Car,
        description: 'Most F1 drivers start karting between ages 3-7. Charles Leclerc started at 4 in Monaco. This is where they learn racecraft, car control, and the fundamentals of racing.',
        keyPoints: [
            'First karts are often just 2-3 horsepower',
            'Parents spend weekends at karting tracks',
            'Local championships teach competition',
            'Already giving up "normal" childhood',
        ],
    },
    {
        age: '8-15',
        title: 'Karting Championships',
        icon: Award,
        description: 'Serious karting begins. National and international championships. This is where talent scouts start watching. Racing almost every weekend across Europe.',
        keyPoints: [
            'Traveling across countries for races',
            'Costs can reach €100,000+ per year',
            'Balancing school with racing',
            'First taste of media attention',
        ],
    },
    {
        age: '15-18',
        title: 'Formula Career Begins',
        icon: TrendingUp,
        description: 'The jump to single-seaters. Formula 4, Formula 3, then Formula 2. Each step is a filter - only the best progress. Charles Leclerc won F2 in 2017 at just 19.',
        keyPoints: [
            'Budgets jump to €1-3 million per season',
            'Need sponsors or academy backing',
            'Moving away from home',
            'Intense competition against global talent',
        ],
    },
    {
        age: '18-22',
        title: 'F1 Dream Realized',
        icon: Target,
        description: 'Only ~20 drivers in the world hold an F1 seat. Getting here requires talent, timing, funding, and luck. The average F1 driver arrives around age 21.',
        keyPoints: [
            'Super License requires 40 points',
            'Must pass FIA medical exams',
            'Factory visits, simulator tests',
            'Contract negotiations begin',
        ],
    },
];

const physicalRequirements = [
    { stat: '5g', label: 'Cornering Forces', description: 'Drivers experience up to 5g in corners - like 5x your body weight pushing on your neck' },
    { stat: '150+', label: 'Heart Rate (BPM)', description: 'Heart rate during a race averages 150-170 BPM, similar to running a marathon' },
    { stat: '3-4kg', label: 'Weight Loss', description: 'Drivers can lose 3-4kg of fluid during a hot race through sweating' },
    { stat: '25kg', label: 'Neck Strength', description: 'Neck muscles must support 25kg+ of force from the head and helmet in corners' },
];

const mentalSkills = [
    { name: 'Reaction Time', value: '0.2s', description: 'Elite drivers react in under 0.2 seconds - faster than most humans can blink' },
    { name: 'Focus Duration', value: '2hrs', description: 'Maintaining perfect concentration for 2+ hours at 350km/h with zero mistakes' },
    { name: 'Decision Making', value: '50+/lap', description: 'Making 50+ split-second decisions every single lap of every race' },
    { name: 'Pressure Handling', value: '∞', description: 'Performing under the pressure of millions watching, millions of dollars on the line' },
];

const dailyRoutine = [
    { time: '6:00 AM', activity: 'Wake up, hydration, light stretching' },
    { time: '7:00 AM', activity: 'Cardio training (running, cycling, swimming)' },
    { time: '9:00 AM', activity: 'Breakfast: High protein, complex carbs' },
    { time: '10:00 AM', activity: 'Simulator session or factory work' },
    { time: '1:00 PM', activity: 'Lunch: Lean proteins, vegetables' },
    { time: '2:00 PM', activity: 'Strength training: Neck, core, legs' },
    { time: '4:00 PM', activity: 'Reaction training, cognitive exercises' },
    { time: '6:00 PM', activity: 'Recovery: Massage, physio, ice baths' },
    { time: '8:00 PM', activity: 'Dinner: Light, easy to digest' },
    { time: '9:00 PM', activity: 'Data review, race preparation' },
    { time: '10:00 PM', activity: 'Sleep (8+ hours essential)' },
];

const sacrifices = [
    { icon: Users, title: 'Missing Family Events', description: 'Birthdays, holidays, weddings - the race calendar doesn\'t stop for personal life' },
    { icon: Heart, title: 'Relationship Strains', description: 'Being away 200+ days per year makes maintaining relationships incredibly difficult' },
    { icon: Brain, title: 'Constant Pressure', description: 'One bad season and your seat could be gone. The mental toll is enormous' },
    { icon: Zap, title: 'No "Off" Days', description: 'Even on rest days, there are sponsor events, media duties, and physical maintenance' },
];

export default function JourneyPage() {
    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        WHAT IT <span className="text-[#DC0000]">TAKES</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        The journey from karting kid to Ferrari driver. Years of sacrifice, millions invested,
                        and superhuman dedication. Only 20 seats exist in F1 - here's what it takes to earn one.
                    </p>
                </div>

                {/* The Path */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">🛤️ The Path to F1</h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {journeySteps.map((step, index) => (
                            <div key={step.age} className="glass rounded-xl p-6 relative">
                                <div className="absolute -top-3 left-6 bg-[#DC0000] text-white text-sm font-bold px-3 py-1 rounded-full">
                                    Age {step.age}
                                </div>
                                <step.icon className="text-[#DC0000] mt-4 mb-4" size={32} />
                                <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
                                <p className="text-gray-400 text-sm mb-4">{step.description}</p>
                                <ul className="space-y-2">
                                    {step.keyPoints.map((point, i) => (
                                        <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                                            <span className="text-[#DC0000] mt-1">•</span>
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                                {index < journeySteps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-[#DC0000]/50" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Physical Requirements */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">💪 Physical Demands</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {physicalRequirements.map((req) => (
                            <div key={req.label} className="glass rounded-xl p-6 text-center">
                                <div className="text-4xl font-bold text-[#DC0000] mb-2">{req.stat}</div>
                                <div className="text-white font-medium mb-2">{req.label}</div>
                                <p className="text-gray-400 text-sm">{req.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mental Skills */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">🧠 Mental Superhuman</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {mentalSkills.map((skill) => (
                            <div key={skill.name} className="glass rounded-xl p-6">
                                <div className="text-3xl font-bold text-white mb-2">{skill.value}</div>
                                <div className="text-[#DC0000] font-medium mb-2">{skill.name}</div>
                                <p className="text-gray-400 text-sm">{skill.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Daily Routine */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">📅 A Day in the Life (Non-Race Week)</h2>
                    <div className="glass rounded-xl p-6 max-w-3xl mx-auto">
                        <div className="space-y-4">
                            {dailyRoutine.map((item) => (
                                <div key={item.time} className="flex items-center gap-4 py-2 border-b border-white/10 last:border-0">
                                    <div className="w-20 text-[#DC0000] font-mono font-bold">{item.time}</div>
                                    <div className="text-gray-300">{item.activity}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sacrifices */}
                <div className="mb-20">
                    <h2 className="text-2xl font-bold text-white mb-8 text-center">😔 The Sacrifices</h2>
                    <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {sacrifices.map((item) => (
                            <div key={item.title} className="glass rounded-xl p-6 border-l-4 border-[#DC0000]">
                                <item.icon className="text-[#DC0000] mb-3" size={24} />
                                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Reality Check */}
                <div className="glass rounded-2xl p-8 text-center max-w-4xl mx-auto">
                    <div className="text-5xl mb-4">🎯</div>
                    <h2 className="text-2xl font-bold text-white mb-4">The Reality</h2>
                    <div className="grid sm:grid-cols-3 gap-8 mb-6">
                        <div>
                            <div className="text-4xl font-bold text-[#DC0000]">~500,000</div>
                            <div className="text-gray-400 text-sm">Kids start karting each year</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-[#DC0000]">~100</div>
                            <div className="text-gray-400 text-sm">Make it to F2/F3 level</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-[#DC0000]">2-3</div>
                            <div className="text-gray-400 text-sm">Reach F1 each year</div>
                        </div>
                    </div>
                    <p className="text-gray-300">
                        The odds are astronomical. But for those who make it - like Leclerc and Hamilton -
                        they've dedicated their entire lives to this single pursuit. It's not a career choice.
                        It's an all-consuming passion that starts before you can tie your shoes.
                    </p>
                </div>

                {/* Leclerc Quote */}
                <div className="mt-16 glass rounded-2xl p-8 text-center border-l-4 border-[#DC0000] max-w-3xl mx-auto">
                    <blockquote className="text-xl text-white italic mb-4">
                        "I remember being 4 years old, sitting in a kart, and knowing this was what I wanted to do forever.
                        Everything since then has been about this dream."
                    </blockquote>
                    <cite className="text-[#DC0000]">— Charles Leclerc</cite>
                </div>
            </div>
        </div>
    );
}
