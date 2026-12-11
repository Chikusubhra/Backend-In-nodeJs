import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Toaster } from 'react-hot-toast'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'
import './App.css'

const App = () => {
  return (
    <div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          success: {
            style: {
              background: "#163b2b",
              color: "#f0fff6",
            },
          },
          error: {
            style: {
              background: "#482323",
              color: "#fff1f1",
            },
          },
        }}
      />
      <Router>
        <Routes>
          <Route path='/create-post' element={<CreatePost />} />
          <Route path='/feed' element={<Feed />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App