import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { initialStudents } from './data/students';
import Navbar     from './components/Navbar';
import Home       from './pages/Home';
import Students   from './pages/Students';
import AddStudent from './pages/AddStudent';
import Profile    from './pages/Profile';

function App() {
  const [students, setStudents] = useState(initialStudents);

  const handleAdd    = (student) => setStudents([...students, student]);
  const handleDelete = (id)      => setStudents(students.filter(s => s.id !== id));

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home       students={students} />} />
        <Route path="/students"   element={<Students   students={students} onDelete={handleDelete} />} />
        <Route path="/add"        element={<AddStudent onAdd={handleAdd} />} />
        <Route path="/profile/:id" element={<Profile   students={students} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
