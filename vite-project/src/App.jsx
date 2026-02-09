import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Parent route - uses Layout component */}
        <Route path="/" element={<Layout />}>
          
          {/* Child routes - render inside <Outlet /> */}
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App