import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GenderSelect from './pages/GenderSelect';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import Profile from './pages/Profile';
import Restricted from './pages/Restricted';
import EventDetails from './pages/EventDetails';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pastelPink">
        <Navbar />
        <Routes>
          <Route path="/" element={<GenderSelect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/restricted" element={<Restricted />} />
          <Route path="/event/:id" element={<EventDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
