import { createBrowserRouter, RouterProvider } from "react-router-dom"
import "./App.css"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Country } from "./pages/Country"
import { Contact } from "./pages/Contact"
import { Applayout } from "./component/Layout/Applayout"
import { Error } from "./pages/Error"
import { CountryDetails } from "./component/Layout/CountryDetails"

const router = createBrowserRouter([
     {
        path:"/",
        element:<Applayout/>,
        errorElement:<Error/>,
        children:[
            {
                path:"/",
                element:<Home/>
            },
            {
                path:"about",
                element:<About/>
            },
            {
                path:"country",
                element:<Country/>
            },
            {
                path:"country/:id",
                element:<CountryDetails/>
            },
            {
                path:"contact",
                element:<Contact/>
            },
        ]
     }

])
const App =()=>{
    return <>
        <RouterProvider router={router}></RouterProvider>
    </>
}
export default App