import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, getDocs, addDoc, where } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

// Helper: race a promise against a timeout
const withTimeout = (promise, ms = 10000) => {
    const timeout = new Promise((_, reject) =>
        setTimeout(() => reject(new Error(
            'Request timed out. Check your Firestore security rules in Firebase Console → Firestore → Rules.'
        )), ms)
    );
    return Promise.race([promise, timeout]);
};

const Dashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const q = query(collection(db, "events"));
                const querySnapshot = await withTimeout(getDocs(q));
                const eventsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setEvents(eventsData);
            } catch (error) {
                console.error("Error fetching events:", error);
                setMessage({ type: 'error', text: "Failed to load events: " + error.message });
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const handleJoinEvent = async (eventId) => {
        if (!currentUser) {
            navigate('/login');
            return;
        }

        try {
            // Check if user already joined this event
            const checkQuery = query(
                collection(db, "eventParticipants"),
                where("eventId", "==", eventId),
                where("userId", "==", currentUser.uid)
            );
            const checkSnap = await withTimeout(getDocs(checkQuery));

            if (!checkSnap.empty) {
                setMessage({ type: 'error', text: "You have already joined this event!" });
                setTimeout(() => setMessage(null), 3000);
                return;
            }

            await withTimeout(addDoc(collection(db, "eventParticipants"), {
                eventId: eventId,
                userId: currentUser.uid,
                joinedAt: new Date().toISOString()
            }));
            setMessage({ type: 'success', text: "Successfully joined the event!" });
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            console.error("Join event error:", error);
            setMessage({ type: 'error', text: "Failed to join event: " + error.message });
            setTimeout(() => setMessage(null), 5000);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-deepPink"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">Upcoming Events</h1>
                    <p className="text-gray-500 mt-2">Discover activities and find companions.</p>
                </div>
                <button
                    onClick={() => navigate('/create-event')}
                    className="btn-primary"
                >
                    + Create Event
                </button>
            </div>

            {message && (
                <div className={`mb-6 p-4 rounded-xl text-center font-medium shadow-sm transition-all ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                    {message.text}
                </div>
            )}

            {events.length === 0 ? (
                <div className="glass-card p-12 text-center text-gray-500">
                    <span className="text-4xl block mb-4">✨</span>
                    No events found. Be the first to create one!
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {events.map((event) => (
                        <div key={event.id} className="glass-card p-6 flex flex-col h-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                            <div className="flex justify-between items-start mb-4">
                                <span className="px-3 py-1 bg-softLavender text-deepPink text-xs font-bold rounded-full uppercase tracking-wider">
                                    {event.category}
                                </span>
                                <span className="text-gray-400 text-sm">{event.date}</span>
                            </div>

                            <h3 className="text-xl font-bold text-gray-800 mb-2">{event.name}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">{event.description}</p>

                            <div className="flex items-center text-gray-500 text-sm mb-6">
                                <span className="mr-2">📍</span>
                                {event.location}
                            </div>

                            <div className="flex gap-4 mt-auto">
                                <button
                                    onClick={() => handleJoinEvent(event.id)}
                                    className="flex-1 btn-primary text-sm py-2 rounded-lg"
                                >
                                    Join Event
                                </button>
                                <button
                                    onClick={() => navigate(`/event/${event.id}`)}
                                    className="flex-1 btn-secondary text-sm py-2 rounded-lg"
                                >
                                    Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
