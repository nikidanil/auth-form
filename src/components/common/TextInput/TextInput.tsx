/**
 * Свойства компонента текстового поля ввода с поддержкой дженерика для строгой типизации имени поля.
 *
 * @template T - Тип имени поля ввода, ограничен строковым литералом. По умолчанию — `string`.
 */
type TextInputProps<T extends string = string> = {
	/**
	 * Тип HTML-поля ввода (например, "text", "email", "password", "tel" и т.д.).
	 */
	type: string;

	/**
	 * Имя поля ввода. Должно соответствовать переданному дженерику `T`.
	 * Используется для идентификации поля в форме, связи с меткой (label) и обновления состояния.
	 *
	 * @example
	 * name='email'
	 * name='username'
	 */
	name: T;

	/**
	 * Текст метки, отображаемой над полем ввода.
	 * Используется для улучшения доступности и понятности формы.
	 */
	label: string;

	/**
	 * Текущее значение поля ввода. Может быть не определено (необязательное поле).
	 */
	value?: string;

	/**
	 * Подсказка, отображаемая внутри поля ввода, когда оно пустое.
	 */
	placeholder: string;

	/**
	 * Иконка, отображаемая слева внутри поля ввода (например, '@' для логина или '🔒' для пароля).
	 * Необязательное поле.
	 */
	icon?: string;

	/**
	 * Признак, указывающий, что поле обязательно для заполнения.
	 * Если true — рядом с меткой отображается красная звёздочка (*).
	 * По умолчанию: false.
	 */
	withAsterisk?: boolean;

	/**
	 * Обработчик события изменения значения поля ввода.
	 * Принимает объект события, в котором `event.target.name` строго типизирован как `T`.
	 *
	 * Это обеспечивает типобезопасность: гарантируется, что обработчик будет вызван
	 * только для полей, чьё имя соответствует ожидаемому типу `T`.
	 *
	 * @param event - Объект события изменения, расширенный требованием к `name`.
	 *
	 * @example
	 * <TextInput<'email'>
	 *   name='email'
	 *   onChange={(e) => console.log(e.target.name)} // тип e.target.name — 'email'
	 * />
	 */
	onChange?: (event: React.ChangeEvent<HTMLInputElement & { name: T }>) => void;
};

/**
 * Универсальный контролируемый компонент текстового поля ввода.
 *
 * Предназначен для использования в формах с жёсткой типизацией.
 * Поддерживает дженерик `T` для строгой проверки имени поля (`name`), что предотвращает опечатки
 * и обеспечивает совместимость с хуками состояния, использующими `keyof`.
 *
 * Компонент совместим с React-формами и может использоваться как в изолированных формах,
 * так и в составе сложных форм с множеством полей.
 *
 * @template T - Тип имени поля, должен быть строковым литералом (например, 'name', 'email').
 *
 * @param props - Свойства компонента, включая тип, имя, метку, значение и обработчик.
 * @returns JSX-элемент поля ввода с оформленной меткой и стилизованной обёрткой.
 *
 * @example
 * <TextInput<'name'>
 *   type='text'
 *   name='name'
 *   label='Имя'
 *   placeholder='Введите имя'
 *   value={formData.name}
 *   onChange={handleInputChange}
 *   withAsterisk
 * />
 */
export const TextInput = <T extends string>({
	type,
	name,
	label,
	value,
	placeholder,
	icon,
	withAsterisk = false,
	onChange,
}: TextInputProps<T>) => {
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
