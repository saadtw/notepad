import {Route, Routes} from 'react-router'
import CreatePage from './pages/CreatePage'
import HomePage from './pages/HomePage'
import NoteDetailPage from './pages/NoteDetailPage'

const App = () => {
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#181827] via-[#1f1f2c] to-[#101018] text-base-content overflow-hidden">

      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/note/:id" element={<NoteDetailPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App
