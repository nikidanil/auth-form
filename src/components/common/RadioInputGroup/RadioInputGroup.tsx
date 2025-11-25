/**
 * Свойства компонента группы радио-кнопок с поддержкой дженерика для строгой типизации имени группы.
 *
 * @template T - Тип имени группы радио-кнопок, ограничен строковым литералом. По умолчанию — `string`.
 */
type RadioInputProps<T extends string = string> = {
	/**
	 * Заголовок группы, отображаемый над радио-кнопками.
	 * Объясняет пользователю, какой параметр он выбирает.
	 *
	 * @example 'Выберите пол', 'Тип аккаунта'
	 */
	title: string;

	/**
	 * Имя группы радио-кнопок. Должно соответствовать переданному дженерику `T`.
	 * Используется как значение атрибута `name` для всех радио-кнопок в группе,
	 * обеспечивая корректную работу механизма форм HTML и связь с состоянием.
	 *
	 * @example
	 * groupName='sex'
	 * groupName='accountType'
	 */
	groupName: T;

	/**
	 * Массив значений, из которых пользователь может выбирать.
	 * Каждое значение преобразуется в отдельную радио-кнопку.
	 *
	 * @example ['Муж', 'Жен'], ['Личный', 'Корпоративный']
	 */
	values: string[];

	/**
	 * Признак, указывающий, что выбор значения в группе обязателен.
	 * Если true — рядом с заголовком отображается красная звёздочка (*).
	 * По умолчанию: false.
	 */
	withAsterisk?: boolean;

	/**
	 * Текущее выбранное значение в группе. Определяет, какая радио-кнопка отмечена.
	 * Если значение совпадает с `value` одной из кнопок — она будет активной.
	 * Может быть не определено (например, при инициализации формы).
	 */
	selectedValue?: string;

	/**
	 * Обработчик события изменения выбранного значения.
	 * Вызывается при клике на любую радио-кнопку в группе.
	 * Принимает стандартное событие `ChangeEvent` от `<input type="radio">`.
	 *
	 * @param event - Объект события, содержащий информацию о целевом элементе.
	 *
	 * @example
	 * onChange={(e) => handleFieldChange(e.target.name, e.target.value)}
	 */
	onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
};

/**
 * Компонент группы радио-кнопок для выбора одного значения из нескольких.
 *
 * Предназначен для использования в контролируемых формах. Поддерживает дженерик `T`
 * для строгой типизации `groupName`, что помогает избежать опечаток и обеспечивает
 * совместимость с системой типов TypeScript при работе с состоянием формы.
 *
 * Все радио-кнопки в группе объединены общим `name` (groupName), что гарантирует
 * взаимоисключающий выбор. Состояние управляемое — активная кнопка определяется
 * через пропс `selectedValue`.
 *
 * @template T - Тип имени группы, должен быть строковым литералом (например, 'sex', 'role').
 *
 * @param props - Свойства компонента, включая заголовок, имя группы, варианты выбора и обработчик.
 * @returns JSX-элемент, содержащий заголовок и горизонтально расположенные радио-кнопки.
 *
 * @example
 * <RadioInputGroup<'sex'>
 *   title='Выберите пол:'
 *   groupName='sex'
 *   values={['Муж', 'Жен']}
 *   selectedValue={formData.sex}
 *   onChange={handleInputChange}
 *   withAsterisk
 * />
 */
export const RadioInputGroup = <T extends string>({
	title,
	groupName,
	values,
	withAsterisk = false,
	selectedValue,
	onChange,
}: RadioInputProps<T>) => {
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
							onChange={onChange}
						/>
					</div>
				))}
			</div>
		</div>
	);
};
