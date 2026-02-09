import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import Layout from './Layout';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
    
       
           <Route path="/" element={<HomePage />}/>

   
        
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
   
      </Routes>
    </BrowserRouter>
  );
}

export default App