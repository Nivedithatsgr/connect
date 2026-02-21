import { useNavigate } from 'react-router-dom';

const GenderSelect = () => {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-6 bg-gradient-to-br from-pastelPink to-lavender">
            <div className="text-center max-w-lg mb-12">
                <h1 className="text-5xl font-extrabold text-gray-800 mb-4 tracking-tight">
                    Welcome to <span className="text-deepPink italic">HerCircle</span>
                </h1>
                <p className="text-xl text-gray-600">Find your perfect event companion in a safe, women-only space.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md">
                <button
                    onClick={() => navigate('/login')}
                    className="flex-1 glass-card p-8 flex flex-col items-center group hover:bg-deepPink hover:bg-opacity-10 transition-all duration-300"
                >
                    <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">👩</span>
                    <span className="text-lg font-semibold text-gray-700 uppercase tracking-wide">Continue as Woman</span>
                </button>

                <button
                    onClick={() => navigate('/restricted')}
                    className="flex-1 glass-card p-8 flex flex-col items-center group hover:bg-lavender transition-all duration-300"
                >
                    <span className="text-5xl mb-4 group-hover:scale-110 transition-transform">👨</span>
                    <span className="text-lg font-semibold text-gray-700 uppercase tracking-wide">Continue as Man</span>
                </button>
            </div>
        </div>
    );
};

export default GenderSelect;
