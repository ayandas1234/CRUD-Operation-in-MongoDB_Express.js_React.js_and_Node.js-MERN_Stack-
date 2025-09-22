import './App.css'
import { Routes, Route } from "react-router-dom";
import User from '../getuser/User'
import AddUser from '../adduser/AddUser'
import Update from '../updateuser/Update'

function App() {

  return (
    <>
      {/* <User /> */}
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/add" element={<AddUser />} />
        <Route path="/update/:id" element={<Update />} />
      </Routes>

    </>
  )
}

export default App
