import Orders from "../Orders/Orders.jsx"
import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import {logoutDispatch} from "../Store/dispatchLoginSlice.js"
import { persistor } from "../Store/storeInternal.js";
const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const userId = useSelector((state) => state.dispatchLogin.id)
    const [isOpen,setIsOpen] = useState(false)
    const open = () =>
    {
        setIsOpen(true);       
    }
    const close = () =>
    {
        setIsOpen(false);       
    }
    const Logout = () => {
        if (!userId) return
        dispatch(logoutDispatch());
        persistor.purge();
        navigate("/", { replace: true })
    }
    return (
              <div className="container-fluid portal">
            <div className="d-flex flex-md-row flex-column vh-100" style={{ overflowX: "hidden" }}>
                <div className="navu col-lg-2 col-md-2 col-12 shadow-lg bg-warning">
                    <nav className="navbar navbar-expand-md navbar-light bg-warning p-lg-3 gap-3. flex-md-column flex-row">
                        <div className="d-flex flex-column justify-content-around justify-content-md-center align-items-md-center p-3 gap-4">
                             <div className="d-flex justify-content-center">
                            <img src="https://starspecialgases.com/wp-content/uploads/2026/09/Star-Gases-Logo.png" className="logo"></img>
                        </div>
                        </div>
                           <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                            {!isOpen ? (
                                <span className="navbar-toggler-icon" onClick={open}></span>
                            ):<div type="button" className="btn-close" aria-label="Close" onClick={close}></div>}
                            </button>
                            <div className={`collapse navbar-collapse gap-3 ${isOpen ? "show":""} `} id="navbarNav">
                                <div className="d-flex flex-column justify-content-center gap-3 align-items-center">
                            <Link className="text-decoration-none" to="/Dashboard">Home</Link>
                            <a className="text-decoration-none" type="button" onClick={Logout}>Logout</a>
                            </div>
                            </div>
                    </nav>
                </div>
                <div className="dashboard col-lg-10" style={{ minWidth: 0 }}>
                    <div className="container-fluid">
                        <Orders />
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Dashboard