import React from 'react';

const Button = ({
	children,
	variant = 'primary',
	size = 'md',
	className = '',
	disabled = false,
	...props
}) => {
	const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

	const variants = {
		primary: 'gradient-primary hover:shadow-lg hover:scale-[1.02] text-white shadow-md focus:ring-primary-500 transform transition-all duration-200',
		secondary: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-sm hover:shadow-md focus:ring-primary-500 transition-all duration-200',
		accent: 'gradient-accent hover:shadow-lg hover:scale-[1.02] text-white shadow-md focus:ring-accent-500 transform transition-all duration-200',
		ghost: 'hover:bg-slate-100 text-slate-700 focus:ring-primary-500 transition-colors duration-200',
		outline: 'border-2 border-primary-500 text-primary-600 hover:bg-primary-50 hover:border-primary-600 focus:ring-primary-500 transition-all duration-200'
	};

	const sizes = {
		sm: 'px-3 py-2 text-sm rounded-xl',
		md: 'px-4 py-2.5 text-sm rounded-xl',
		lg: 'px-6 py-3 text-base rounded-xl',
		xl: 'px-8 py-4 text-lg rounded-2xl'
	};

	const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

	return (
		<button
			className={classes}
			disabled={disabled}
			{...props}
		>
			{children}
		</button>
	);
};

export default Button;