import './App.css';
import { Input } from './components/Input';

function App() {
	return (
		<div>
			<Input type='text' name='Имя' label='Имя' placeholder='Введите имя' withAsterisk />
		</div>
	);
}

export default App;
