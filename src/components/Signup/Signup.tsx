import { useState } from 'react';
import { RadioInputGroup, TextInput } from '../common';

/**
 * Начальное состояние формы регистрации.
 * Содержит все поля формы с пустыми строками в качестве значений по умолчанию.
 * Используется для инициализации состояния и сброса формы.
 */
const initialSignupFormData = {
	name: '',
	nick: '',
	email: '',
	sex: '',
	password: '',
	passcheck: '',
};

/**
 * Тип, представляющий допустимые ключи формы регистрации.
 * Автоматически выводится из ключей объекта `initialSignupFormData`.
 * Обеспечивает типобезопасность при работе с именами полей формы.
 *
 * @example 'name' | 'email' | 'sex' | ...
 */
type SignupFormDataKeys = keyof typeof initialSignupFormData;

/**
 * Пропсы компонента формы регистрации.
 */
type SignupProps = {
	/**
	 * Обработчик отправки формы.
	 * Вызывается при успешной отправке формы, после предотвращения стандартного поведения.
	 *
	 * @param data - Объект с данными формы, где ключи — имена полей, значения — строки.
	 *
	 * @example { name: 'Иван', email: 'ivan@example.com', sex: 'Муж' }
	 */
	onSubmit: (data: Record<string, string>) => void;
};

/**
 * Универсальный компонент формы регистрации.
 *
 * Представляет собой контролируемую форму, в которой все поля управляются через состояние `formData`.
 * Поддерживает ввод текста, выбор пола через радио-кнопки и отправку данных.
 * Все поля проходят строгую типизацию с использованием дженериков, что предотвращает опечатки
 * и обеспечивает соответствие между именами полей и состоянием формы.
 *
 * Использует переиспользуемые компоненты `TextInput` и `RadioInputGroup`, типизированные
 * через `SignupFormDataKeys` для максимальной типобезопасности.
 *
 * @param onSubmit - Функция, вызываемая при отправке формы с собранными данными.
 * @returns Форма регистрации с полями: имя, ник, email, пол, пароль, подтверждение пароля.
 *
 * @example
 * <Signup onSubmit={(data) => console.log('Данные формы:', data)} />
 */
export const Signup = ({ onSubmit }: SignupProps) => {
	/**
	 * Локальное состояние формы, содержащее значения всех полей.
	 */
	const [formData, setFormData] = useState(initialSignupFormData);

	/**
	 * Универсальный обработчик изменения значения поля формы.
	 * Работает со всеми типами полей (текстовые, радио), так как все они
	 * передают `name` и `value` через `event.target`.
	 *
	 * Обновляет состояние, сохраняя предыдущие значения и изменяя только текущее поле.
	 *
	 * @param event - Событие изменения элемента формы.
	 */
	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;

		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	/**
	 * Обработчик отправки формы.
	 * Предотвращает перезагрузку страницы и передаёт собранные данные родительскому компоненту.
	 *
	 * @param event - Событие отправки формы.
	 */
	const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formData);
	};

	/**
	 * Обработчик кнопки "Очистить форму".
	 * Сбрасывает все поля формы к начальным значениям.
	 */
	const handleClear = () => {
		setFormData(initialSignupFormData);
	};

	return (
		<form onSubmit={handleFormSubmit}>
			<TextInput<SignupFormDataKeys>
				type='text'
				value={formData.name}
				name='name'
				label='Имя'
				placeholder='Введите имя'
				withAsterisk
				onChange={handleInputChange}
			/>
			<TextInput<SignupFormDataKeys>
				type='text'
				value={formData.nick}
				name='nick'
				label='Ник'
				placeholder='Введите ник'
				withAsterisk
				icon='@'
				onChange={handleInputChange}
			/>
			<TextInput<SignupFormDataKeys>
				type='email'
				value={formData.email}
				name='email'
				label='Email'
				placeholder='Введите почту'
				withAsterisk
				onChange={handleInputChange}
			/>
			<RadioInputGroup<SignupFormDataKeys>
				title='Выберите свой пол:'
				groupName='sex'
				values={['Муж', 'Жен']}
				withAsterisk
				selectedValue={formData.sex}
				onChange={handleInputChange}
			/>
			<TextInput<SignupFormDataKeys>
				type='password'
				value={formData.password}
				name='password'
				label='Пароль'
				placeholder='Введите пароль'
				withAsterisk
				onChange={handleInputChange}
			/>
			<TextInput<SignupFormDataKeys>
				type='password'
				value={formData.passcheck}
				name='passcheck'
				label='Повтор пароля'
				placeholder='Повторите пароль'
				withAsterisk
				onChange={handleInputChange}
			/>
			<button type='submit'>Регистрация</button>
			<button type='button' onClick={handleClear}>
				Очистить форму
			</button>
		</form>
	);
};
