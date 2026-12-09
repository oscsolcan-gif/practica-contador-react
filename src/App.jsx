import { Contador } from './components/Contador';

function App() {
  return (
    <main>
      <Contador valor={10} />
      <Contador />
      <Contador valor={10} minimo={0} maximo={20} paso={5} />
    </main>
  );
}

export default App;
