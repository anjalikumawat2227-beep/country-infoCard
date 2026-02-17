import { useNavigate, useRouteError,NavLink} from "react-router-dom"

export const Error =()=>{
    const error= useRouteError()
    console.log(error)

    const navigate= useNavigate()
    const handleGoBack =()=>{
        navigate(-1)
    }
    
    return <div>
        <h1>Oops! An error occurred.</h1>
        {error && <p>{error.data}</p>}
        <NavLink to="/">
          <button onClick={handleGoBack}>Go back</button>
        </NavLink>
    </div>
}