import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ToastProvider } from './components/Toast';
import { PortfolioManagerProvider } from './context/PortfolioManagerContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicProfilePage } from './pages/AcademicProfilePage';
import { ResearchExperiencePage } from './pages/ResearchExperiencePage';
import { ThesisPage } from './pages/ThesisPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { ResearchVisionPage } from './pages/ResearchVisionPage';
import { TechnicalSkillsPage } from './pages/TechnicalSkillsPage';
import { TeachingServicePage } from './pages/TeachingServicePage';
import { CredentialsPage } from './pages/CredentialsPage';
import { EducationHubPage } from './pages/EducationHubPage';
import { BlogResourcesPage } from './pages/BlogResourcesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <LanguageProvider>
      <ToastProvider>
        <PortfolioManagerProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/academic-profile" element={<AcademicProfilePage />} />
                <Route path="/research-experience" element={<ResearchExperiencePage />} />
                <Route path="/thesis" element={<ThesisPage />} />
                <Route path="/publications" element={<PublicationsPage />} />
                <Route path="/research-vision" element={<ResearchVisionPage />} />
                <Route path="/technical-skills" element={<TechnicalSkillsPage />} />
                <Route path="/teaching" element={<TeachingServicePage />} />
                <Route path="/credentials" element={<CredentialsPage />} />
                <Route path="/education-hub" element={<EducationHubPage />} />
                <Route path="/blog" element={<BlogResourcesPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </PortfolioManagerProvider>
      </ToastProvider>
    </LanguageProvider>
  );
}
