import{BrowserRouter,Routes,Route} from 'react-router-dom';
import Sidebar from './component/Sidebar';
import Home from './pages/Home';
import AddExpense from './pages/AddExpense';
import ViewExpense from './pages/ViewExpense';
import { ExpenseProvider } from './component/ExpenseContext';
import ExpenseBarChart from './pages/Chart';
import EditExpense from './pages/EditExpense';
const App=()=>{
  return(
    <ExpenseProvider>
      <BrowserRouter className="main-content">
        <Sidebar/>
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/add" element={<AddExpense/>}/>
            <Route path="/view" element={<ViewExpense/>}/>
            <Route path="/chart" element={<ExpenseBarChart/>}/>
            <Route path="/edit/:id" element={<EditExpense />} />

          </Routes>
      </BrowserRouter>

    </ExpenseProvider>
    

  )
}
export default App;