import React from 'react';

const Input = ({
	type = 'text',
	label,
	placeholder,
	error,
	className = '',
	labelClassName = '',
	...props
}) => {
	const inputClasses = `
    block w-full px-4 py-3 
    bg-white border border-neutral-300 rounded-lg 
    text-neutral-900 placeholder-neutral-400
    focus:ring-2 focus:ring-primary-500 focus:border-primary-500 
    transition-colors duration-200
    ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}
    ${className}
  `;

	return (
		<div className="space-y-2">
			{label && (
				<label className={`block text-sm font-medium text-neutral-700 ${labelClassName}`}>
					{label}
				</label>
			)}
			<input
				type={type}
				placeholder={placeholder}
				className={inputClasses}
				{...props}
			/>
			{error && (
				<p className="text-sm text-red-600">{error}</p>
			)}
		</div>
	);
};

export default Input;