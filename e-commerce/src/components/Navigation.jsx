import React from 'react'
import { NavItem } from './NavItem'
const items = [
    {
        id: 1,
        name: 'Home',
        
    },
    {
        id: 2,
        name: 'Products',
        
    },
    {
        id: 3,
        name: 'About',
        
    },
    {
        id: 4,
        name: 'Contact',
        
        
    }
]

export const Navigation = () => {
    return (
        <>
            <ul className="navbar-nav d-flex flex-row justify-content-center align-items-center gap-3">
                {items.map(item => (
                    <NavItem key={item.id} item={item} />
                ))}
            </ul>
        </>
    )
}
