import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageTransition } from '@/components/animations/PageTransition';

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const PropertyManagementPage = lazy(() =>
  import('@/pages/PropertyManagementPage').then((m) => ({ default: m.PropertyManagementPage }))
);
const RealEstateConsultancyPage = lazy(() =>
  import('@/pages/RealEstateConsultancyPage').then((m) => ({
    default: m.RealEstateConsultancyPage,
  }))
);
const PropertyCategoriesPage = lazy(() =>
  import('@/pages/PropertyCategoriesPage').then((m) => ({ default: m.PropertyCategoriesPage }))
);
const LocationsPage = lazy(() =>
  import('@/pages/LocationsPage').then((m) => ({ default: m.LocationsPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const RouteFallback: React.FC = () => (
  <div className="flex min-h-[70vh] items-center justify-center bg-[#0E2821] text-[#FFFFFF]">
    <div className="text-center">
      <p className="font-display text-2xl tracking-[0.25em] uppercase">SD CONSULTING</p>
      <p className="mt-2 font-mono-tech text-[10px] tracking-[0.22em] text-[#C2D6CD] uppercase">
        Loading...
      </p>
    </div>
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={location.pathname}>
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/our-approach" element={<Navigate to="/about#approach" replace />} />
            <Route path="/property-management" element={<PropertyManagementPage />} />
            <Route path="/real-estate-consultancy" element={<RealEstateConsultancyPage />} />
            <Route path="/property-categories" element={<PropertyCategoriesPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </PageTransition>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <MainLayout>
          <AnimatedRoutes />
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
