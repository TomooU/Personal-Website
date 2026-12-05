import './styles/App.css';

import { HashRouter, Routes, Route } from 'react-router';

import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { Tasks } from './pages/Tasks';
import { Layout } from './Layout';

function App() {
    return (
    <HashRouter>
      <Routes>
        <Route element={<Layout/>}>    
          <Route path="/" element={<Home />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/Tasks" element={<Tasks />} />
        </Route>
      </Routes>
    </HashRouter>
    );
}

export default App;