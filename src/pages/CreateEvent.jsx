import { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const CreateEvent = () => {
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        date: '',
        category: 'Concert',
        description: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const categories = ['Concert', 'Travel', 'Jam', 'Workshop', 'Outdoor'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!currentUser) {
            setError('You must be logged in to create an event.');
            navigate('/login');
            return;
        }

        setLoading(true);
        try {
            // Use a timeout to detect if Firestore is hanging (e.g. security rules blocking)
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error(
                    'Request timed out. Please check your Firestore security rules in the Firebase Console. ' +
                    'Go to Firebase Console → Firestore Database → Rules, and make sure authenticated users can write.'
                )), 10000)
            );

            const writePromise = addDoc(collection(db, "events"), {
                ...formData,
                createdBy: currentUser.uid,
                creatorName: currentUser.displayName || 'Anonymous',
                createdAt: new Date().toISOString()
            });

            await Promise.race([writePromise, timeoutPromise]);
            navigate('/dashboard');
        } catch (err) {
            console.error("Error creating event:", err);

            let errorMsg = err.message;
            if (err.code === 'permission-denied' || errorMsg.includes('permission')) {
                errorMsg = 'Permission denied. Please update your Firestore security rules in the Firebase Console to allow authenticated users to write.';
            }

            setError(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-6 py-12">
            <div className="glass-card p-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Create New Event</h2>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Event Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-deepPink focus:border-transparent outline-none transition-all"
                            placeholder="E.g. Weekend Trip to Goa"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-deepPink focus:border-transparent outline-none transition-all"
                                placeholder="City/Venue"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                            <input
                                type="date"
                                required
                                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-deepPink focus:border-transparent outline-none transition-all"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                        <select
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-deepPink focus:border-transparent outline-none transition-all appearance-none bg-white"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            {categories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                        <textarea
                            required
                            rows="4"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-deepPink focus:border-transparent outline-none transition-all resize-none"
                            placeholder="Tell us what's happening..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="flex-1 btn-secondary"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 btn-primary disabled:opacity-50"
                        >
                            {loading ? 'Posting...' : 'Post Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;
