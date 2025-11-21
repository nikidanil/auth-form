import './App.css';
import { Signup } from './components';

function App() {
	const onSubmit = (data: Record<string, string>) => {
		console.log(data);
	};

	return <Signup onSubmit={onSubmit} />;
}

export default App;
