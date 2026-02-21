import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GenderSelect from './pages/GenderSelect';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateEvent from './pages/CreateEvent';
import Profile from './pages/Profile';
import Restricted from './pages/Restricted';
import EventDetails from './pages/EventDetails';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-pastelPink">
        <Navbar />
        <Routes>
          <Route path="/" element={<GenderSelect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/restricted" element={<Restricted />} />
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/create-event" element={
            <ProtectedRoute><CreateEvent /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><Profile /></ProtectedRoute>
          } />
          <Route path="/event/:id" element={
            <ProtectedRoute><EventDetails /></ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
