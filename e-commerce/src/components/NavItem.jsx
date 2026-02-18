import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export const NavItem = (props) => {
    return (
        <>

            <li className="nav-item">
                <a className="nav-link active hover-effect " aria-current="page" href={props.item.link}>{props.item.name}</a>
            </li>


        </>
    )
}