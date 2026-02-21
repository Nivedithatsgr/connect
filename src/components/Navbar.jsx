import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { currentUser } = useAuth();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/login');
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    return (
        <nav className="bg-white bg-opacity-80 backdrop-blur-md px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 z-50">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-deepPink to-lavender bg-clip-text text-transparent italic">
                HerCircle
            </Link>
            <div className="flex items-center space-x-6">
                {currentUser ? (
                    <>
                        <Link to="/dashboard" className="text-gray-600 hover:text-deepPink transition-colors">Dashboard</Link>
                        <Link to="/profile" className="text-gray-600 hover:text-deepPink transition-colors">Profile</Link>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-lavender text-gray-700 rounded-lg font-medium hover:bg-opacity-80 transition-all"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/login" className="btn-primary">Login</Link>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
