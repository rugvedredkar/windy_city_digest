import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import ArticleList from './components/ArticleList.jsx';
import EventsSection from './components/EventsSection.jsx';
import SubscribeCTA from './components/SubscribeCTA.jsx';
import ArticlesPage from './pages/ArticlesPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import SubscribePage from './pages/SubscribePage.jsx';
import AdobeDataLayer from './components/AdobeDataLayer.jsx';
import LoganSquareArticle from './pages/LoganSquareArticle.jsx';

function HomePage() {
  return (
    <>
      <Hero />
      <ArticleList limit={3} />
      <EventsSection limit={2} />
      <SubscribeCTA />
    </>
  );
}

export default function App() {
  return (
    <div className="app-shell">
      <AdobeDataLayer />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/logan-square-repaving" element={<LoganSquareArticle />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/subscribe" element={<SubscribePage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
