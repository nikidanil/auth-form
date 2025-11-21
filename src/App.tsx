import { useState } from 'react';
import { Signin, Signup } from './components';
import './App.css';

function App() {
	const [isLogin, setIsLogin] = useState(false);

	const onSubmit = (data: Record<string, string>) => {
		console.log(data);
	};

	const toggleForm = () => setIsLogin((prev) => !prev);

	return (
		<div className='app-container'>
			<h1>Форма</h1>
			{isLogin ? <Signin onSubmit={onSubmit} /> : <Signup onSubmit={onSubmit} />}
			<button className='mt-2.5' type='button' onClick={toggleForm}>
				{isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
			</button>
		</div>
	);
}

export default App;
