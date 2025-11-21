interface InputProps {
	type: string;
	name: string;
	label: string;
	value?: string;
	placeholder: string;
	icon?: string;
	withAsterisk?: boolean;
	onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const TextInput = ({
	type,
	name,
	label,
	value,
	placeholder,
	icon,
	withAsterisk = false,
	onChange,
}: InputProps) => {
	return (
		<div className='w-2xs mb-5'>
			<label htmlFor={name} className='block text-sm/6 text-left font-medium text-white'>
				{label}
				{withAsterisk && <span className='text-red-400 pl-1'>*</span>}
			</label>
			<div className='mt-2'>
				<div className='flex items-center rounded-md bg-white/5 pl-3 outline-1 -outline-offset-1 outline-gray-600 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-gray-400'>
					<div className='shrink-0 text-base text-gray-400 select-none sm:text-sm/6 mr-1'>{icon}</div>
					<input
						id={name}
						value={value}
						name={name}
						type={type}
						placeholder={placeholder}
						onChange={onChange}
						className='block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-white placeholder:text-gray-500 focus:outline-none sm:text-sm/6'
					/>
				</div>
			</div>
		</div>
	);
};
