import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import RankingScreen from './components/RankingScreen';
import ProfileScreen from './components/ProfileScreen';
import AddDonationScreen from './components/AddDonationScreen';
import EditDonationScreen from './components/EditDonationScreen';
import ManageEmployeesScreen from './components/ManageEmployeesScreen';
import { DonationProvider } from './context/DonationContext';
import { useEffect } from "react";
import { getProfiles } from "../app/firebase/profileService";
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <DonationProvider>
      <Router>
        <div className="size-full bg-[#F5F1E8] overflow-auto">
          <div className="max-w-md mx-auto h-full">
            <Routes>
              <Route path="/" element={<SplashScreen />} />
              <Route path="/login" element={<LoginScreen />} />
              <Route path="/ranking" element={ <ProtectedRoute><RankingScreen /></ProtectedRoute>} />
              <Route path="/profile/:profileId" element={ <ProtectedRoute><ProfileScreen /></ProtectedRoute> } />
              <Route path="/add-donation/:profileId" element={ <ProtectedRoute><AddDonationScreen /></ProtectedRoute> } />
              <Route path="/edit-donation/:profileId/:donationId" element={ <ProtectedRoute><EditDonationScreen /></ProtectedRoute> } />
              <Route path="/manage-employees" element={ <ProtectedRoute><ManageEmployeesScreen /></ProtectedRoute> } />
            </Routes>
          </div>
        </div>
      </Router>
    </DonationProvider>
  );
}
