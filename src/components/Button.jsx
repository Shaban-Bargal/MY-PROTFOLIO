import React from 'react'

const Button = ({className = "" , size = "default" , children}) => {

    const sizeClasses = {
        sm: "text-sm px-4 py-2",
        md: "text-md px-6 py-3",
        lg: "text-lg px-8 py-4",
        default: "text-base px-6 py-3"
    }

    const baseClsses = "relative overflow-hidden rounded-full font-medium focus:outline-none focus:visible:ring-2 focus:visible:primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
    return (
        <button className={`${baseClsses} ${sizeClasses[size]} ${className}`}>
            <span className='relative flex items-center justify-center gap-2'>{children}</span>
        </button>
    )
}

export default Button