import './App.css';
import { Route, Routes } from 'react-router-dom';
import LoginPage from './pages/Login';
import Editor from './pages/Editor';
import Publisher from './pages/Publisher';
import Signup from './pages/signup';
import NewsFeed from './pages/NewFeed';
import NewsDetail from './pages/Article';

function App() {
  return (
    <main>
      <Routes>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/Editor' element={<Editor/>}/>
        <Route path='/Publisher' element={<Publisher/>}/>
        <Route path='/' element={<Signup/>}/>
        <Route path='/NewsFeed' element={<NewsFeed/>}/>
         <Route path="/news/:id" element={<NewsDetail/>} />
      </Routes>
    </main>
  );
}

export default App;
