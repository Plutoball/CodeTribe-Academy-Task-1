// App.tsx is the main entry point of the Coffee App. houses all components and manages the state of the application.
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Explore from './components/Exp-Section';
import  Menu  from './components/Menu-Section';
import Blog from './components/Blog-Section';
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
