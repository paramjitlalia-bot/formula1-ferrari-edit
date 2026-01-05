import { useState } from 'react';
import { X, Play, Image as ImageIcon, Video, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';

const galleryItems = [
    { id: 1, type: 'image', title: 'Ferrari SF-25', category: 'Car', year: 2025, src: '/sf25.png' },
    { id: 2, type: 'image', title: 'Charles Leclerc', category: 'Drivers', year: 2025, src: '/leclerc.png' },
    { id: 3, type: 'image', title: 'Lewis Hamilton', category: 'Drivers', year: 2025, src: '/hamilton.png' },
    { id: 4, type: 'video', title: 'Hamilton\'s First Days at Ferrari', category: 'Highlights', year: 2025, youtubeId: 'NdKu3RjUfFk' },
    { id: 5, type: 'video', title: 'Ferrari SF-25 Revealed', category: 'Car Launch', year: 2025, youtubeId: 'ZWKp63JTvgE' },
    { id: 6, type: 'video', title: 'Ferrari 2024 Highlights', category: 'Highlights', year: 2024, youtubeId: 'AH3G4iLdtVc' },
    { id: 7, type: 'video', title: 'SF-25 Track Debut with Hamilton & Leclerc', category: 'Car', year: 2025, youtubeId: 'PMg1NMXykbU' },
    { id: 8, type: 'video', title: 'Leclerc Monaco Victory 2024', category: 'Race', year: 2024, youtubeId: 'qLfHg_tM9VQ' },
];

const categories = ['All', 'Drivers', 'Car', 'Car Launch', 'Highlights', 'Race'];

export default function GalleryPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedItem, setSelectedItem] = useState(null);
    const [mediaType, setMediaType] = useState('all');

    const filteredItems = galleryItems.filter(item => {
        const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
        const typeMatch = mediaType === 'all' || item.type === mediaType;
        return categoryMatch && typeMatch;
    });

    const openLightbox = (item) => {
        setSelectedItem(item);
    };

    const closeLightbox = () => {
        setSelectedItem(null);
    };

    const navigateLightbox = (direction) => {
        const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id);
        let newIndex;
        if (direction === 'next') {
            newIndex = (currentIndex + 1) % filteredItems.length;
        } else {
            newIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        }
        setSelectedItem(filteredItems[newIndex]);
    };

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                        MEDIA <span className="text-[#DC0000]">GALLERY</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Stunning imagery and videos from races, celebrations, and behind-the-scenes moments
                    </p>
                </div>

                {/* Filters */}
                <div className="mb-8 space-y-4">
                    {/* Media Type Toggle */}
                    <div className="flex justify-center gap-2">
                        {[
                            { key: 'all', label: 'All Media', icon: null },
                            { key: 'image', label: 'Images', icon: ImageIcon },
                            { key: 'video', label: 'Videos', icon: Video },
                        ].map(({ key, label, icon: Icon }) => (
                            <button
                                key={key}
                                onClick={() => setMediaType(key)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${mediaType === key
                                        ? 'bg-[#DC0000] text-white'
                                        : 'bg-white/10 text-gray-300 hover:bg-white/20'
                                    }`}
                            >
                                {Icon && <Icon size={16} />}
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Category Filters */}
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === category
                                        ? 'bg-[#DC0000] text-white'
                                        : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredItems.map((item, index) => (
                        <div
                            key={item.id}
                            onClick={() => openLightbox(item)}
                            className="group relative aspect-square glass rounded-xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-all duration-300"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            {/* Image/Video Thumbnail */}
                            {item.type === 'image' && item.src ? (
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                            ) : item.type === 'video' && item.youtubeId ? (
                                <div className="absolute inset-0">
                                    <img
                                        src={`https://img.youtube.com/vi/${item.youtubeId}/hqdefault.jpg`}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                        onError={(e) => {
                                            e.target.src = `https://img.youtube.com/vi/${item.youtubeId}/mqdefault.jpg`;
                                        }}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-[#DC0000] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                            <Play size={30} className="text-white ml-1" />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-[#DC0000]/20 to-[#1A1A1A] flex items-center justify-center">
                                    <ImageIcon size={40} className="text-white/30" />
                                </div>
                            )}

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                            {/* Info */}
                            <div className="absolute bottom-0 left-0 right-0 p-4">
                                <div className="text-white font-semibold text-sm">{item.title}</div>
                                <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                                    <span className="bg-[#DC0000]/30 px-2 py-0.5 rounded">{item.category}</span>
                                    <span>{item.year}</span>
                                </div>
                            </div>

                            {/* Type Badge */}
                            <div className="absolute top-3 right-3">
                                <div className="w-8 h-8 bg-black/50 backdrop-blur rounded-lg flex items-center justify-center">
                                    {item.type === 'video' ? (
                                        <Video size={16} className="text-[#DC0000]" />
                                    ) : (
                                        <ImageIcon size={16} className="text-white" />
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredItems.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-gray-400 text-lg">No items found for this filter combination</div>
                    </div>
                )}

                {/* Stats */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="glass rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-[#DC0000]">{galleryItems.filter(i => i.type === 'image').length}</div>
                        <div className="text-gray-400 text-sm">Photos</div>
                    </div>
                    <div className="glass rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-[#DC0000]">{galleryItems.filter(i => i.type === 'video').length}</div>
                        <div className="text-gray-400 text-sm">Videos</div>
                    </div>
                    <div className="glass rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-[#DC0000]">{categories.length - 1}</div>
                        <div className="text-gray-400 text-sm">Categories</div>
                    </div>
                    <div className="glass rounded-xl p-6 text-center">
                        <div className="text-3xl font-bold text-[#DC0000]">2025</div>
                        <div className="text-gray-400 text-sm">Current Season</div>
                    </div>
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedItem && (
                <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur flex items-center justify-center p-4">
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-10"
                    >
                        <X size={24} className="text-white" />
                    </button>

                    <button
                        onClick={() => navigateLightbox('prev')}
                        className="absolute left-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                        <ChevronLeft size={24} className="text-white" />
                    </button>

                    <button
                        onClick={() => navigateLightbox('next')}
                        className="absolute right-20 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                        <ChevronRight size={24} className="text-white" />
                    </button>

                    <div className="max-w-5xl w-full">
                        {selectedItem.type === 'video' && selectedItem.youtubeId ? (
                            <div className="aspect-video rounded-2xl overflow-hidden mb-4 bg-black">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/${selectedItem.youtubeId}?autoplay=1&rel=0`}
                                    title={selectedItem.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                    className="w-full h-full"
                                />
                            </div>
                        ) : selectedItem.src ? (
                            <div className="aspect-video bg-[#1A1A1A] rounded-2xl overflow-hidden mb-4 flex items-center justify-center">
                                <img
                                    src={selectedItem.src}
                                    alt={selectedItem.title}
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                        ) : null}
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-white">{selectedItem.title}</h3>
                            <div className="flex items-center justify-center gap-3 text-gray-400 text-sm mt-2">
                                <span className="bg-[#DC0000]/30 px-3 py-1 rounded">{selectedItem.category}</span>
                                <span>{selectedItem.year}</span>
                                {selectedItem.type === 'video' && selectedItem.youtubeId && (
                                    <a
                                        href={`https://www.youtube.com/watch?v=${selectedItem.youtubeId}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 text-[#DC0000] hover:text-white transition-colors"
                                    >
                                        <ExternalLink size={14} />
                                        Watch on YouTube
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
