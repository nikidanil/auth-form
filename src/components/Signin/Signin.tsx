import { useState } from 'react';
import { TextInput } from '../common';

/**
 * Начальное состояние формы входа.
 * Содержит поля `email` и `password` с пустыми строками в качестве значений по умолчанию.
 * Используется для инициализации состояния компонента и сброса формы.
 */
const initialSigninFormData = {
	email: '',
	password: '',
};

/**
 * Тип, представляющий допустимые ключи формы входа.
 * Автоматически выводится из ключей объекта `initialSigninFormData`.
 * Обеспечивает типобезопасность при работе с именами полей формы.
 *
 * @example 'email' | 'password'
 */
type SigninFormDataKeys = keyof typeof initialSigninFormData;

/**
 * Пропсы компонента формы входа.
 */
type SigninProps = {
	/**
	 * Обработчик отправки формы.
	 * Вызывается после успешной валидации и предотвращения стандартного поведения формы.
	 *
	 * @param data - Объект с данными формы, где ключи — имена полей, значения — строки.
	 *
	 * @example { email: 'user@example.com', password: 'secret123' }
	 */
	onSubmit: (data: Record<string, string>) => void;
};

/**
 * Универсальный компонент формы входа.
 *
 * Представляет собой контролируемую форму аутентификации с двумя полями: email и пароль.
 * Все поля управляются через локальное состояние `formData`, обновляются с помощью
 * универсального обработчика `handleInputChange` и отправляются через `onSubmit`.
 *
 * Поддерживает строгую типизацию с использованием дженериков: `TextInput` параметризован
 * типом `SigninFormDataKeys`, что гарантирует, что переданные имена полей (`name`)
 * действительно существуют в состоянии формы.
 *
 * Также включает кнопку сброса формы.
 *
 * @param onSubmit - Функция, вызываемая при отправке формы с собранными данными.
 * @returns Форма входа с полями: email, пароль, и кнопками "Войти" и "Очистить форму".
 *
 * @example
 * <Signin onSubmit={(data) => console.log('Данные входа:', data)} />
 */
export const Signin = ({ onSubmit }: SigninProps) => {
	/**
	 * Локальное состояние формы, содержащее текущие значения полей.
	 */
	const [formData, setFormData] = useState(initialSigninFormData);

	/**
	 * Универсальный обработчик изменения значений полей формы.
	 * Работает с любыми элементами, которые генерируют `ChangeEvent<HTMLInputElement>`,
	 * извлекает `name` и `value` и обновляет соответствующее поле в состоянии.
	 *
	 * @param event - Событие изменения элемента формы.
	 */
	const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = event.target;

		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	/**
	 * Обработчик отправки формы.
	 * Предотвращает перезагрузку страницы и передаёт собранные данные внешнему обработчику.
	 *
	 * @param event - Событие отправки формы.
	 */
	const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		onSubmit(formData);
	};

	/**
	 * Обработчик кнопки "Очистить форму".
	 * Сбрасывает все поля формы к начальным (пустым) значениям.
	 */
	const handleClear = () => {
		setFormData(initialSigninFormData);
	};

	return (
		<form onSubmit={handleFormSubmit}>
			<TextInput<SigninFormDataKeys>
				type='email'
				value={formData.email}
				name='email'
				label='Email'
				placeholder='Введите почту'
				withAsterisk
				onChange={handleInputChange}
			/>
			<TextInput<SigninFormDataKeys>
				type='password'
				value={formData.password}
				name='password'
				label='Пароль'
				placeholder='Введите пароль'
				withAsterisk
				onChange={handleInputChange}
			/>
			<button type='submit'>Войти</button>
			<button type='button' onClick={handleClear}>
				Очистить форму
			</button>
		</form>
	);
};
