import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import EnglishWorkspace from './pages/EnglishWorkspace';
import StoryEdit from './pages/edit_templates/StoryEdit';
import DragAndDrop from './pages/DragAndDrop';

function App() {
  return (
      <Routes>
        <Route path="/workspace/english" element={<EnglishWorkspace/>} />
        <Route path="/" element={<EnglishWorkspace/>} />{/*need route this according to coockies or localstorage data*/}
        <Route path="/story/text" element={<StoryEdit/>} />
        <Route path="/about" element={<h2>About Page</h2>} />
        <Route path="/drag" element={<DragAndDrop/>} />
        <Route path="*" element={<h2>404 Page</h2>} />
      </Routes>
  );
}

export default App;
