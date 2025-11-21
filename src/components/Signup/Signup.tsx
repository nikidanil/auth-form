import { useState } from 'react';
import { RadioInputGroup } from '../RadioInputGroup';
import { TextInput } from '../TextInput';

interface SignupProps {
	onSubmit: (data: Record<string, string>) => void;
}

export const Signup = ({ onSubmit }: SignupProps) => {
	const [formData, setFormData] = useState({
		name: '',
		nick: '',
		email: '',
		sex: '',
		password: '',
		passcheck: '',
	});

	const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formData);
	};

	const handleClear = () => {
		setFormData({
			name: '',
			nick: '',
			email: '',
			sex: '',
			password: '',
			passcheck: '',
		});
	};

	return (
		<form onSubmit={handleFormSubmit}>
			<TextInput
				type='text'
				value={formData.name}
				name='name'
				label='Имя'
				placeholder='Введите имя'
				withAsterisk
				onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
			/>
			<TextInput
				type='text'
				value={formData.nick}
				name='nick'
				label='Ник'
				placeholder='Введите ник'
				withAsterisk
				icon='@'
				onChange={(e) => setFormData((prev) => ({ ...prev, nick: e.target.value }))}
			/>
			<TextInput
				type='email'
				value={formData.email}
				name='email'
				label='Email'
				placeholder='Введите почту'
				withAsterisk
				onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
			/>
			<RadioInputGroup
				title='Выберите свой пол:'
				groupName='sex'
				values={['Муж', 'Жен']}
				withAsterisk
				selectedValue={formData.sex}
				onChange={(value) => setFormData((prev) => ({ ...prev, sex: value }))}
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
			<TextInput
				type='password'
				value={formData.passcheck}
				name='passcheck'
				label='Повтор пароля'
				placeholder='Повторите пароль'
				withAsterisk
				onChange={(e) => setFormData((prev) => ({ ...prev, passcheck: e.target.value }))}
			/>
			<button type='submit'>Регистрация</button>
			<button type='button' onClick={handleClear}>
				Очистить форму
			</button>
		</form>
	);
};
