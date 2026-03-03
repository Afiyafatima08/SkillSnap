import React from 'react';

const ProgressBar = ({
	value,
	max = 100,
	className = '',
	size = 'md',
	color = 'primary',
	showLabel = false,
	label
}) => {
	const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

	const sizes = {
		sm: 'h-1',
		md: 'h-2',
		lg: 'h-3',
		xl: 'h-4'
	};

	const colors = {
    primary: 'gradient-primary',
    accent: 'gradient-accent',
    success: 'bg-emerald-600',
    warning: 'bg-amber-600',
    danger: 'bg-rose-600'
	};

	return (
		<div className={`w-full ${className}`}>
			{(showLabel || label) && (
				<div className="flex justify-between text-sm font-medium text-neutral-700 mb-1">
					<span>{label}</span>
					<span>{percentage.toFixed(0)}%</span>
				</div>
			)}
			<div className={`w-full bg-neutral-200 rounded-full ${sizes[size]}`}>
				<div
					className={`${colors[color]} ${sizes[size]} rounded-full transition-all duration-300 ease-in-out`}
					style={{ width: `${percentage}%` }}
				/>
			</div>
		</div>
	);
};

export default ProgressBar;