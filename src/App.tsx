import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import './App.css'
import AuthLayOut from './Layout/AuthLayOut/AuthLayOut';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import MainLayOut from './Layout/MainLayOut/MainLayOut';
import NewsFeed from './pages/NewsFeed/NewsFeed';
import Notification from './pages/Notification/Notification';
import Profile from './pages/Profile/Profile';
import NotFound from './component/NotFound/NotFound';
import { ToastContainer } from 'react-toastify';
import { AuthContextProvider } from './context/AuthContext';
import { UserContextProvider } from './context/userDataContext';
import ProtectedRoute from './component/protectedRoute/ProtectedRoute';
import AuthProtected from './component/AuthProtected/AuthProtected';
import PostDetails from './pages/postDetails/PostDetails';
import { Offline } from "react-detect-offline";

const routes = createBrowserRouter([
  {path:'auth',element:<AuthProtected><AuthLayOut/></AuthProtected>,children:[
    {index:true,element:<Navigate to={'/auth/login'}/>},
    {path:'login',element:<Login/>},
    {path:'Register',element:<Register/>}
  ]},


  {path:'',
    element:<ProtectedRoute><MainLayOut/></ProtectedRoute>,
    children:[
    {index:true,element:<Navigate to={'/Feed'}/>},
    {path:'Feed',element:<NewsFeed/>},
    {path:'Notification',element:<Notification/>},
    {path:'PostDetails/:postId',element:<PostDetails/>},
    {path:'Profile',element:<Profile/>},
  ]
  },


  {path:"*",element:<NotFound/>}
 
])

function App() {

  return (
    <>


      <AuthContextProvider>
        <UserContextProvider>
          <RouterProvider router={routes}/>
          <ToastContainer />
        </UserContextProvider>
      </AuthContextProvider>
 
      <Offline>you are offline now....!</Offline>
    </>
  )
}

export default App
