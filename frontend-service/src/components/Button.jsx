import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-primary hover:bg-primary-dark text-white shadow-lg hover:shadow-primary/50",
        secondary: "bg-secondary hover:bg-secondary/80 text-white shadow-lg hover:shadow-secondary/50",
        outline: "border-2 border-primary text-primary hover:bg-primary/10",
        ghost: "text-text-muted hover:text-white hover:bg-white/10"
    };

    const sizes = {
        sm: "px-3 py-1.5 text-sm",
        md: "px-5 py-2.5 text-base",
        lg: "px-8 py-3.5 text-lg"
    };

    // Convert custom classes to style object or just append className string?
    // Since we are using Vanilla CSS mostly but I used utility classes in the previous step's description, 
    // let's ensure these classes map to our CSS or inline styles if we aren't using Tailwind.
    // Wait, I didn't install Tailwind. I used Vanilla CSS in index.css.
    // I need to write standard CSS classes or styled modules. 
    // I will use scoped CSS classes defined in index.css or a separate CSS file.

    // Let's rewrite this to use `className` based on the variant and simple CSS modules/classes.
    // I will define the styles in a new file `components/Button.css` and import it.

    return (
        <button
            className={`btn btn-${variant} btn-${size} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
