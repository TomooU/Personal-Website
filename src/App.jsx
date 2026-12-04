import './styles/App.css';

import { HashRouter, Routes, Route } from 'react-router';

import { Home } from './pages/home';
import { Projects } from './pages/Projects';

function App() {
    return (
  <HashRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/projects" element={<Projects />} />
    </Routes>
  </HashRouter>
    );
}

export default App;