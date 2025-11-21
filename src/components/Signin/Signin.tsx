import { useState } from 'react';
import { TextInput } from '../TextInput';

interface SigninProps {
	onSubmit: (data: Record<string, string>) => void;
}

export const Signin = ({ onSubmit }: SigninProps) => {
	const [formData, setFormData] = useState({
		email: '',
		password: '',
	});

	const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formData);
	};

	const handleClear = () => {
		setFormData({
			email: '',
			password: '',
		});
	};

	return (
		<form onSubmit={handleFormSubmit}>
			<TextInput
				type='email'
				value={formData.email}
				name='email'
				label='Email'
				placeholder='Введите почту'
				withAsterisk
				onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
			/>
			<TextInput
				type='password'
				value={formData.password}
				name='password'
				label='Пароль'
				placeholder='Введите пароль'
				withAsterisk
				onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
			/>
			<button type='submit'>Войти</button>
			<button type='button' onClick={handleClear}>
				Очистить форму
			</button>
		</form>
	);
};
