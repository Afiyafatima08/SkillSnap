import React from 'react';
import Button from './Button';

const ResourceCard = ({
	type,
	title,
	description,
	link,
	duration,
	difficulty,
	onAction,
	actionLabel = 'Start Learning',
	className = ''
}) => {
	const typeColors = {
		Video: 'bg-rose-100 text-rose-700 border border-rose-200',
		Book: 'bg-blue-100 text-blue-700 border border-blue-200',
		Quiz: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
		Practice: 'bg-purple-100 text-purple-700 border border-purple-200'
	};

	const typeIcons = {
		Video: (
			<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
				<path d="M2 6a2 2 0 012-2h6l2 2h6a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
			</svg>
		),
		Book: (
			<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
				<path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
			</svg>
		),
		Quiz: (
			<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
				<path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
			</svg>
		),
		Practice: (
			<svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
				<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
			</svg>
		)
	};

	const handleClick = () => {
		if (onAction) {
			onAction();
		} else if (link) {
			window.open(link, '_blank');
		}
	};

	return (
		<div className={`bg-white rounded-2xl p-6 border border-slate-200 card-shadow hover:card-shadow-lg hover:scale-[1.02] transition-all duration-200 ${className}`}>
			<div className="flex items-start justify-between mb-4">
				<div className="flex items-center gap-2">
					<span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${typeColors[type] || typeColors.Book}`}>
						{typeIcons[type]}
						<span>{type}</span>
					</span>
					{difficulty && (
						<span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full border border-slate-200">
							{difficulty}
						</span>
					)}
				</div>
				{duration && (
					<span className="text-xs text-slate-500 font-medium">{duration}</span>
				)}
			</div>

			<h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">
				{title}
			</h3>

			{description && (
				<p className="text-sm text-slate-600 mb-4 line-clamp-2">
					{description}
				</p>
			)}

			<Button
				variant="outline"
				size="sm"
				onClick={handleClick}
				className="w-full"
			>
				{actionLabel}
			</Button>
		</div>
	);
};

export default ResourceCard;