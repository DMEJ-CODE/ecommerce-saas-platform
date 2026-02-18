import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Navigation } from './Navigation';
export const NavBar = () => {
  return (
    <div>

        <nav className="navbar navbar-expand-lg navbar-light bg-light border  border-1 border-success px-2 faide-in-down glass mx-5 rounded-pill my-3">
            <div className="container-fluid">
                <a className="navbar-brand fade-in-left" href="#">
                    <img src="/vite.svg" alt="Logo" className="img-fluid" width="35" height="35"/>
                    E-commerce</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collaps  fade-in-down justify-content-center d-flex border border-success rounded-pill glass p-1" id="navbarNav">
                    <i className="fas fa-search text-success"></i>
                    <input type="search" className="form-control h-50 rounded-pill px-4" name="" id="" value="Search..."/>
                    <button className="btn btn-success border border-pill border-success fw-bold fade-in-right py-1 px-0 ms-1" style={{width: "100px"}} type="button" >Search</button>
                </div>
                <div className="collapse navbar-collapse fade-in-down justify-content-center ps-0 " id="navbarNav">
                    <Navigation/> 
                </div>
                <button className="btn btn-success rounded-pill border border-success fw-bold px-4 py-2 fade-in-right" type="button">Login</button>
            </div>
        </nav>
    </div>
  )
}
