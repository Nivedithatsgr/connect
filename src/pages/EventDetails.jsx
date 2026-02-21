import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [participants, setParticipants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEventData = async () => {
            try {
                // Fetch event info
                const eventSnap = await getDoc(doc(db, "events", id));
                if (eventSnap.exists()) {
                    setEvent(eventSnap.data());

                    // Fetch participants
                    const pQuery = query(collection(db, "eventParticipants"), where("eventId", "==", id));
                    const pSnap = await getDocs(pQuery);
                    const pIds = pSnap.docs.map(doc => doc.data().userId);

                    // Fetch participant profiles
                    if (pIds.length > 0) {
                        const usersData = [];
                        // Firestore 'in' query to fetch multiple users by ID
                        // Simple loop for demo or small participant lists
                        for (const uid of pIds) {
                            const uSnap = await getDoc(doc(db, "users", uid));
                            if (uSnap.exists()) {
                                usersData.push(uSnap.data());
                            }
                        }
                        setParticipants(usersData);
                    }
                }
            } catch (error) {
                console.error("Error fetching event details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEventData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-deepPink"></div>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-800">Event not found</h2>
                <button onClick={() => navigate('/dashboard')} className="mt-4 text-deepPink underline">Back to Dashboard</button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-10">
            <div className="glass-card overflow-hidden mb-10">
                <div className="bg-gradient-to-r from-deepPink to-lavender h-32"></div>
                <div className="p-8 -mt-16">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <span className="px-4 py-1 bg-white border border-lavender text-deepPink text-sm font-bold rounded-full uppercase tracking-widest shadow-sm">
                                {event.category}
                            </span>
                            <h1 className="text-4xl font-extrabold text-gray-800 mt-4 mb-2 tracking-tight">{event.name}</h1>
                            <div className="flex flex-wrap gap-4 text-gray-500 font-medium">
                                <span className="flex items-center">📅 {event.date}</span>
                                <span className="flex items-center">📍 {event.location}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 border-t border-gray-100 pt-8">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">About the Event</h3>
                        <p className="text-gray-600 leading-relaxed text-lg">{event.description}</p>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
                    <span className="mr-3">🤝</span>
                    Participants ({participants.length})
                </h3>

                {participants.length === 0 ? (
                    <div className="glass-card p-10 text-center text-gray-500 italic">
                        No participants yet. Join the event to appear here!
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {participants.map((user, idx) => (
                            <div key={idx} className="glass-card p-6 border-l-4 border-l-deepPink">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 bg-softLavender rounded-full flex items-center justify-center text-2xl">
                                        👩
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-800">{user.name}</h4>
                                        <p className="text-sm text-gray-500">{user.city || 'No city specified'}</p>
                                    </div>
                                </div>
                                <p className="text-gray-600 text-sm italic mb-4">"{user.bio || 'No bio available'}"</p>
                                <div className="flex flex-wrap gap-2">
                                    {(user.interests || []).map((interest, i) => (
                                        <span key={i} className="px-2 py-1 bg-white border border-gray-100 text-[10px] font-semibold text-deepPink rounded-md uppercase">
                                            #{interest}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventDetails;
