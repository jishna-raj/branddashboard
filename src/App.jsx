import './App.css';
import Dashboard from './Dashboard';
import Header from './Header';
import Sidebar from './Sidebar';

function App() {
  return (
    <div className="row w-100 g-0"> 
      <div className="col-auto border-end bg-light d-none d-lg-block" style={{ width: '70px' }}> 
        <Sidebar/>
      </div>
      <div className="col p-0"> 

        <Header/>
        <Dashboard/>
      </div>
    </div>
  );
}

export default App;