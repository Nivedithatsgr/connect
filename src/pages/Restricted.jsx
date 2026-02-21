import { useNavigate } from 'react-router-dom';

const Restricted = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6 text-center">
            <div className="glass-card max-w-lg p-10 flex flex-col items-center">
                <span className="text-6xl mb-6">🔒</span>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Access Restricted</h1>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    HerCircle is a dedicated safe space designed exclusively for women to find event companions.
                    To ensure the safety and comfort of our community, access is restricted to female-identifying individuals only.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="btn-secondary w-full"
                >
                    Back to Welcome
                </button>
            </div>
        </div>
    );
};

export default Restricted;
