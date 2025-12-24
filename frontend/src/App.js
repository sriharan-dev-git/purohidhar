// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import MyBookings from './pages/MyBookings';
import Payments from './pages/Payments';
import Settings from './pages/Settings';
import HelpSupport from './pages/HelpSupport';
import Rituals from './pages/Rituals';
import Purohidhars from './pages/Purohidhars';
import Contact from './pages/Contact';
import Account from './pages/Account';
import Booking from './pages/Booking';
import About from './pages/About';
import Success from './pages/Success';
import Payment from './pages/Payment';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/rituals" element={<Rituals />} />
          <Route path="/purohidhars" element={<Purohidhars />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin/login" element={<AdminLogin />} />
<Route path="/admin/*" element={<AdminDashboard />} />
          
          {/* Protected Routes */}
          <Route path="/account" element={
            <PrivateRoute>
              <Account />
            </PrivateRoute>
          } />
          <Route path="/profile" element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          } />
          <Route path="/my-bookings" element={
            <PrivateRoute>
              <MyBookings />
            </PrivateRoute>
          } />
          <Route path="/payments" element={
            <PrivateRoute>
              <Payments />
            </PrivateRoute>
          } />
          <Route path="/settings" element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          } />
          <Route path="/help-support" element={
            <PrivateRoute>
              <HelpSupport />
            </PrivateRoute>
          } />
          <Route path="/booking/:id" element={
            <PrivateRoute>
              <Booking />
            </PrivateRoute>
          } />
              <Route path="/payment/:id" element={
            <PrivateRoute>
              <Payment />
            </PrivateRoute>
          } />
            <Route path="/success/:id" element={
            <PrivateRoute>
              <Success />
            </PrivateRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;