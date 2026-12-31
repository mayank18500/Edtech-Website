import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '@/hooks';
import { ToastProvider } from '@/components/ui';
import { HomePage } from '@/pages/Home/HomePage';
import { DesignSystemPage } from '@/pages/DesignSystem/DesignSystemPage';
import { ComingSoonPage } from '@/pages/Placeholder/ComingSoonPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/design-system" element={<DesignSystemPage />} />

              {/* Placeholder destinations for Phase 2 navigation */}
              <Route
                path="/explore"
                element={
                  <ComingSoonPage
                    title="Explore Resources"
                    description="The full filterable marketplace catalogue for Class 10 and Class 12 will be built in Phase 3."
                    phaseNote="Phase 3 Placeholder"
                  />
                }
              />
              <Route
                path="/class-10"
                element={
                  <ComingSoonPage
                    title="Class 10 Resources"
                    description="Dedicated Class 10 subject browsing, TMAs, practical files, and study packs arrive in Phase 3."
                    phaseNote="Phase 3 Placeholder"
                  />
                }
              />
              <Route
                path="/class-12"
                element={
                  <ComingSoonPage
                    title="Class 12 Resources"
                    description="Dedicated Class 12 subject browsing, TMAs, practical files, and study packs arrive in Phase 3."
                    phaseNote="Phase 3 Placeholder"
                  />
                }
              />
              <Route
                path="/product/:slug"
                element={
                  <ComingSoonPage
                    title="Resource Details"
                    description="Detailed product preview pages, version history, and sample sheets will be implemented in the next phase."
                    phaseNote="Phase 3 Placeholder"
                  />
                }
              />
              <Route
                path="/sign-in"
                element={
                  <ComingSoonPage
                    title="Student Sign In"
                    description="Authentication and your personal student library will be introduced in a later phase."
                    phaseNote="Upcoming Phase"
                  />
                }
              />
              <Route
                path="/about"
                element={
                  <ComingSoonPage
                    title="About NIOS Study Store"
                    description="Our full story and independent platform information page will be published in a future phase."
                  />
                }
              />
              <Route
                path="/faqs"
                element={
                  <ComingSoonPage
                    title="Frequently Asked Questions"
                    description="Helpful answers on resources, academic sessions, and platform usage will appear here soon."
                  />
                }
              />
              <Route
                path="/contact"
                element={
                  <ComingSoonPage
                    title="Contact Support"
                    description="Our student support contact form and help details will be connected in a later phase."
                  />
                }
              />
              <Route
                path="/help"
                element={
                  <ComingSoonPage
                    title="Help Centre"
                    description="Guides for finding, previewing, and using study resources will be available here."
                  />
                }
              />
              <Route
                path="/privacy"
                element={
                  <ComingSoonPage
                    title="Privacy Policy"
                    description="Full legal documentation will be published prior to public launch."
                    phaseNote="Legal Placeholder"
                  />
                }
              />
              <Route
                path="/terms"
                element={
                  <ComingSoonPage
                    title="Terms and Conditions"
                    description="Full legal documentation will be published prior to public launch."
                    phaseNote="Legal Placeholder"
                  />
                }
              />
              <Route
                path="/refund"
                element={
                  <ComingSoonPage
                    title="Refund Policy"
                    description="Full refund guidelines will be published before payments are enabled."
                    phaseNote="Legal Placeholder"
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
