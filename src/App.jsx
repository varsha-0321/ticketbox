import './App.css'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css'
import { Routes,Route, useNavigate } from 'react-router-dom';
import Login from './components/login';
import Signup from './components/signup';
import Home from './components/Home';
import Movie from './components/Movie';
import Selectseat from './components/selectseat';
import Success from './components/Success'
import logo from './assets/logo.png'
import { useState ,useEffect,} from 'react';
import { Button } from 'react-bootstrap';

function App() {
const [user, setUser] = useState('');
const navigate= useNavigate();
useEffect(() => {
const userEmail = localStorage.getItem('userEmail');
if (userEmail) {
setUser(userEmail);
}
},[user]);

const handleLogout = () => {
localStorage.removeItem('userEmail');
navigate('/login')

}

  return (
    <div>
    <Navbar bg='light' variant='light'>
      <Container>
        <Navbar.Brand href="#home">
          <img
            alt=""
            src={logo}
            width="30"
            height="30"
            className="d-inline-block align-top"
          />{' '}
          Ticketbox
        </Navbar.Brand>
        {user &&<Button onClick={()=>handleLogout()} className='logoutbutton'>logout</Button>}
      </Container>
    </Navbar>
    <Routes>
     <Route path='/' element={<Home />}/>
     <Route path='/login' element={<Login setUser={setUser}/>}/>
     <Route path='/signup' element={<Signup setUser={setUser}/>}/>
     <Route path='/movie/:id' element={<Movie />}/>
     <Route path='/select' element={<Selectseat/>}/>
     <Route path='/success' element={<Success/>}/>
    </Routes>
    
    </div>
      
  )
}

export default App
