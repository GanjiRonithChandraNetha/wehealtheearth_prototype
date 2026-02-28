const mockEvents = [
    { id: '1', name: 'Global Climate Summit 2026', time: 'Oct 24, 2026 - 08:00 PM', location: 'Geneva Eco Center', registered: 3250, image: 'https://images.unsplash.com/photo-1569131653896-189ca85e4beb?w=800&q=80', category: 'Environment' },
    { id: '2', name: 'GreenTech Innovate', time: 'Nov 12, 2026 - 10:00 AM', location: 'Stockholm Hub', registered: 1840, image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80', category: 'Green Tech' },
    { id: '3', name: 'Zero Waste Living Pitch', time: 'Oct 30, 2026 - 06:30 PM', location: 'Amsterdam Gardens', registered: 920, image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80', category: 'Sustainability' },
    { id: '4', name: 'Renewable Horizons', time: 'Dec 05, 2026 - 09:00 AM', location: 'Copenhagen EXPO', registered: 4100, image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80', category: 'Renewable Energy' },
    { id: '5', name: 'Ocean Conservation Workshop', time: 'Oct 20, 2026 - 02:00 PM', location: 'Sydney Harbor', registered: 850, image: 'https://images.unsplash.com/photo-1621451537084-3c12140a7a0b?w=800&q=80', category: 'Conservation' },
    { id: '6', name: 'Eco-Architecture Summit', time: 'Nov 22, 2026 - 11:00 AM', location: 'Singapore Green City', registered: 2100, image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80', category: 'Green Tech' },
    { id: '7', name: 'Circular Economy 101', time: 'Oct 28, 2026 - 09:00 AM', location: 'London Life Center', registered: 1150, image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80', category: 'Sustainability' },
    { id: '8', name: 'Forest Guardians Connect', time: 'Jan 15, 2027 - 05:00 PM', location: 'Vancouver', registered: 495, image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80', category: 'Conservation' }
];

export const fetchEventsData = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const allEventCards = [...mockEvents];

    // highlightedEventCards randomly selects 6 indices, but the API maxes at 5 used. 
    // Let's pass 6 indexes to show we handle the requirement "if more then 5 discard indexes after 5"
    const hilightedEventCards = [0, 3, 5, 1, 2, 6, 7];

    return {
        data: {
            allEventCards,
            hilightedEventCards
        }
    };
};
