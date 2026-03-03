import React from 'react';

const StepIndicator = ({
	steps,
	currentStep,
	className = ''
}) => {
	return (
		<div className={`flex justify-between items-center ${className}`}>
			{steps.map((step, index) => {
				const stepNumber = index + 1;
				const isActive = stepNumber === currentStep;
				const isCompleted = stepNumber < currentStep;

				return (
					<div key={index} className="flex items-center">
						<div className="flex flex-col items-center">
							<div
								className={`
                  w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium
                  transition-all duration-200
                  ${isActive
										? 'bg-primary-600 text-white ring-4 ring-primary-100'
										: isCompleted
											? 'bg-green-600 text-white'
											: 'bg-neutral-200 text-neutral-400'
									}
                `}
							>
								{isCompleted ? (
									<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
										<path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
									</svg>
								) : (
									stepNumber
								)}
							</div>
							<span className={`mt-2 text-xs font-medium ${isActive ? 'text-primary-600' : 'text-slate-500'}`}>
								{step}
							</span>
						</div>
						{index < steps.length - 1 && (
							<div
								className={`
                  h-0.5 w-16 mx-4 transition-colors duration-200
                  ${isCompleted ? 'bg-green-600' : 'bg-neutral-200'}
                `}
							/>
						)}
					</div>
				);
			})}
		</div>
	);
};

export default StepIndicator;