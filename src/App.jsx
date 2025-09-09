import { useState , useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("counts");
    return saved ? JSON.parse(saved) : [];
  });
  
  useEffect(() => {
    localStorage.setItem("counts", JSON.stringify(entries));
  }, [entries]);

  const [Form, setForm] = useState(
    {
      type: '',
      amount: '',
      date: '',
      description: ''

    }
  );




  const [balance, setBalance] = useState(10000);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(value);
    setForm(prev => (
      { ...prev, [name]: value }
    ));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!Form.type || !Form.amount || !Form.date || !Form.description) {
      alert("Fill all the required fields");
      return;
    }
    setEntries([...entries, Form]);
    if (Form.type === 'income') {
      setBalance(balance + parseFloat(Form.amount));
    }
    else if (Form.type === 'expense') {
      setBalance(balance - parseFloat(Form.amount));
    }
    setForm({
      type: '',
      amount: '',
      date: '',
      description: ''

    });
  }
  const income = entries.filter(e =>
    new Date(e.date) > new Date("2020-01-01")).filter(e => e.type === 'income');

  const expense = entries.filter(e =>
    new Date(e.date) > new Date("2020-01-01")).filter(e => e.type === 'expense');

  return (
    <>
      <div>
        <h1>Finance Tracker after 01.01.2020</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" name="type" value={Form.type} onChange={handleChange} placeholder='income or expense' />
          <input type="number" name="amount" value={Form.amount} onChange={handleChange} placeholder='enter the amount' />
          <input type="date" name="date" value={Form.date} onChange={handleChange} placeholder='enter the date' />
          <input type="text" name="description" value={Form.description} onChange={handleChange} placeholder='enter the description' />
          <button type="submit">sumbit</button>
        </form>

      </div>

      <h1>income</h1>
      {
        entries.length === 0 ? (<p>no income so far</p>)
          : (

            <>
              <ul>
                {
                  income.map((entry, index) => (
                    <li key={index}>
                      ${parseFloat(entry.amount).toFixed()} on {entry.date} {entry.description && <em>Description: {entry.description}</em>}

                    </li>
                  ))
                }
              </ul>
            </>
          )
      }
      <h1>expense</h1>
      {
        entries.length === 0 ? (<p>no expense so far</p>)
          : (

            <>
              <ul>
                {
                  expense.map((entry, index) => (
                    <li key={index}>
                      ${parseFloat(entry.amount).toFixed()} on {entry.date}
                      {entry.description && <em>Description: {entry.description}</em>}
                    </li>
                  ))
                }
              </ul>
            </>
          )
      }
      <h1>{balance}</h1>
    </>
  )
}

export default App
