import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageTransition } from '@/components/animations/PageTransition';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { PropertyManagementPage } from '@/pages/PropertyManagementPage';
import { RealEstateConsultancyPage } from '@/pages/RealEstateConsultancyPage';
import { LocationsPage } from '@/pages/LocationsPage';
import { ContactPage } from '@/pages/ContactPage';

const AppRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <PageTransition key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/our-approach" element={<Navigate to="/about#company-dossier" replace />} />
        <Route path="/property-management" element={<PropertyManagementPage />} />
        <Route path="/real-estate-consultancy" element={<RealEstateConsultancyPage />} />
        <Route
          path="/property-categories"
          element={<Navigate to="/property-management#ownership-coverage" replace />}
        />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </PageTransition>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <MainLayout>
          <AppRoutes />
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
