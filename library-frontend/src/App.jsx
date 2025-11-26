import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import CatalogPage from "./pages/CatalogPage";
import AdminDashboard from "./pages/Admin";
import AddBook from "./pages/AddBook";
import { Toaster } from "react-hot-toast";
import BooksList from "./pages/BooksList";

function App() {
  return (
    <>
      <Toaster position="top-right"/>
      <Router>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/catalog" element={<CatalogPage/>}/>
          <Route path="/register" element={ <Register/> }/>
          <Route path="/login" element={ <Login/> }/>
          <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
          <Route path="/admin/add-book" element={<AddBook/>}/>
          <Route path="/admin/books" element={<BooksList/>}/>
          <Route path="/admin/edit-book/:id" element={<AddBook/>}/>
        </Routes>
      </Router>
    </>
  )
}

export default App;
