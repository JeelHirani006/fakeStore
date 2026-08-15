import { BrowserRouter, Route, Routes } from "react-router-dom"
import ProductById from "./pages/ProductById"
import Header from "./componants/header"
import Home from"./pages/Home"
import Category from "./pages/Category"
import Search from "./pages/search"
import Login from "./pages/Login"
import Profile from "./pages/Profile"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route  path="/login" element={<Login/>} />
        <Route  path="/" element={<Header/>}>
          <Route index  element={<Home/>} />
          <Route path="/home" element={<Home/>} />
          <Route path="/product/:id" element={<ProductById/>} />
          <Route path="/category/:category" element={<Category/>} />
          <Route path="/search/:searchqr" element={<Search/>} />       
          <Route path="/profile" element={<Profile/>} />       
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
