
import './App.css';
import Navbar from './Component/Navbar';
import Textform from './Component/Textform';

function App() {
  return (

    <><Navbar title="Funplay" about="About Us" contact="Contact Us" features="FeaTures" />
    <div className="container">
 <Textform heading="Enter Your Text to Analyze"></Textform>
    </div>
    </>
    )
}

export default App;
