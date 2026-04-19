import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductListing } from './pages/ProductListing.jsx';
import { ProductDetails } from './pages/ProductDetails.jsx';
import { GlobalStyle } from './styles/GlobalStyle.js';

function App() {
  return (
    <Router>
      <GlobalStyle />
      <Routes>
        <Route path="/" element={<ProductListing />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
