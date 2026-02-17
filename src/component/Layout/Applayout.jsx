import { Outlet } from "react-router-dom"
import { Headers } from "../uI/Header"
import { Footers } from "../uI/Footer"

export const Applayout =()=>{
    return (
        <>
        <Headers/>
        <Outlet/>
        <Footers/>
    </>
    )
    
}