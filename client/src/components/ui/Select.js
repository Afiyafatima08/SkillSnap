import React from 'react';

const Select = ({
	label,
	options = [],
	placeholder = 'Select an option',
	error,
	className = '',
	labelClassName = '',
	...props
}) => {
	const selectClasses = `
    block w-full px-4 py-3 
    bg-white border border-neutral-300 rounded-lg 
    text-neutral-900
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
			<select className={selectClasses} {...props}>
				<option value="">{placeholder}</option>
				{options.map((option, index) => (
					<option key={index} value={option.value || option}>
						{option.label || option}
					</option>
				))}
			</select>
			{error && (
				<p className="text-sm text-red-600">{error}</p>
			)}
		</div>
	);
};

export default Select;