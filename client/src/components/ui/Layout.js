import React from 'react';

const Layout = ({
	children,
	className = '',
	maxWidth = 'max-w-7xl',
	padding = 'px-4 sm:px-6 lg:px-8',
	background = 'bg-slate-50'
}) => {
	return (
		<div className={`min-h-screen ${background}`}>
			<div className={`mx-auto ${maxWidth} ${padding} ${className}`}>
				{children}
			</div>
		</div>
	);
};

export default Layout;