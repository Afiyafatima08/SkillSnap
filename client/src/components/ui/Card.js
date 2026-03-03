import React from "react";

const Card = ({
	children,
	className = "",
	padding = "md",
	shadow = "md",
	...props
}) => {
	const baseClasses =
		"bg-white rounded-2xl border border-slate-200 transition-all duration-200";

	const paddings = {
		sm: "p-4",
		md: "p-6",
		lg: "p-8",
	};

	const shadows = {
		none: "",
		sm: "shadow-sm",
		md: "shadow-md",
		lg: "shadow-lg hover:shadow-xl",
	};

	const classes = `${baseClasses} ${paddings[padding]} ${shadows[shadow]} ${className}`;

	return (
		<div className={classes} {...props}>
			{children}
		</div>
	);
};

export default Card;