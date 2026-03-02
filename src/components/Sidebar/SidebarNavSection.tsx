// components/Sidebar/SidebarNavSection.tsx
import React from 'react'
import { NavLink } from 'react-router'
import { RouteConfig } from '@/types'

type Props = {
    title?: string
    items: RouteConfig[]
    onClickOption: () => void
}

const SidebarNavSection: React.FC<Props> = ({ title, items, onClickOption }) => {
    if (!items.length) return null

    return (
        <nav className="menu-section">
            {title && <h4 className="section-name">{title}</h4>}
            {items.map((item) => (
                <NavLink
                    key={item.title}
                    to={item.path}
                    className="menu-item"
                    onClick={onClickOption}
                >
                    {item.icon && <item.icon className="icon" />}
                    <span className="text-sm">{item.title}</span>
                </NavLink>
            ))}
        </nav>
    )
}

export default SidebarNavSection