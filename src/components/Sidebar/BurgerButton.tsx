// components/Sidebar/BurgerButton.tsx
import React from 'react'
import MenuIcon from '@assets/icons/menu.svg?react'
import CloseIcon from '@assets/icons/close.svg?react'
import { burguerButtonStyles } from './styles'

type BurgerButtonProps = {
    onClick: () => void
    isOpen: boolean
}

const BurgerButton: React.FC<BurgerButtonProps> = ({ onClick, isOpen }) => (
    <button onClick={onClick} className={burguerButtonStyles}>
        {isOpen ? <CloseIcon className="w-6" /> : <MenuIcon className="w-6" />}
    </button>
)

export default BurgerButton