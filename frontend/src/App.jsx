import Header from './components/Header';
import Footer from './components/Footer';
import Imagen from './components/Imagen';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <h2>Welcome to My Application</h2>
        <Imagen nombre="Sample Image" Archivo="Imagen/bryan 2.png" />
      </main>
      <Footer />
    </div>
  );
}

export default App;