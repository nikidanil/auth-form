interface RadioInputProps {
	title: string;
	groupName: string;
	values: string[];
	withAsterisk?: boolean;
	selectedValue?: string;
	onChange: (value: string) => void;
}

export const RadioInputGroup = ({
	title,
	groupName,
	values,
	withAsterisk = false,
	selectedValue,
	onChange,
}: RadioInputProps) => {
	return (
		<div className='w-2xs mb-5'>
			<p className='block text-sm/6 text-left font-medium text-white'>
				{title}
				{withAsterisk && <span className='text-red-400 pl-1'>*</span>}
			</p>
			<div className='flex gap-8 mt-2'>
				{values.map((value, idx) => (
					<div className='flex items-center' key={value}>
						<label
							className='text-sm/1 text-left font-medium text-white pr-1.5'
							htmlFor={`${groupName}Choice${idx + 1}`}
						>
							{value}
						</label>
						<input
							type='radio'
							name={groupName}
							id={`${groupName}Choice${idx + 1}`}
							value={value}
							checked={selectedValue === value}
							onChange={() => onChange(value)}
						/>
					</div>
				))}
			</div>
		</div>
	);
};
