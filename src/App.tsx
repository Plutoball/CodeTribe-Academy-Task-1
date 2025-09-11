// App.tsx - Main application component - renders all page sections.
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Explore from './components/ExpSection';
import Menu from './components/MenuSection';
import Blog from './components/BlogSection';
import Footer from './components/Footer';
import './App.css' // local CSS file for styling

function App() {

  return (
    <div className="app-container">
      {/* Main application structure */}
      <Navbar />  
      <HeroSection />
      <Explore />
      <Menu />
      <Blog />
      <Footer />
    </div>
  );
}

export default App
