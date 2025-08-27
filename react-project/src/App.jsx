import './App.css'
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Agency from './pages/Agency/Agency';
import Jobsite from './pages/Jobsite/Jobsite';
import Working from './pages/Working/Working';
import Home from './pages/Home/Home';
import NotFound from './pages/NotFound/NotFound';
import Users from './pages/Users/Users';
import User from './pages/Users/User';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation
} from 'react-router-dom'


const AppWrapper = () => {

  const location = useLocation();

  const isWorkingPage = location.pathname === '/working';

  const isFixed = location.pathname === '/working';

  return (
    <>
      <Header isFixed={isFixed} isWorkingPage={isWorkingPage} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agency" element={<Agency />} />
        <Route path="/jobsite" element={<Jobsite />} />
        <Route path="/working" element={<Working />} />
        <Route path="/users" element={<Users />} />
        <Route path='/users/:id' element={<User />} />
        <Route path='/*' element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;
