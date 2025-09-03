import { useState } from 'react'
import { Input } from './componnents/Input'
import Button from './componnents/Button'
import Card from './componnents/Card'
import './App.css'

function App() {
  let [Task, setTask] = useState()
  let [DailyTasks, setDailyTasks] = useState([])
  let [WeeklyTasks, setWeeklyTasks] = useState([])
  let [MonthlyTasks, setMonthlyTasks] = useState([])
  let [pressedButton, setPressedButton] = useState('')
  let [doneTasks, setDoneTasks] = useState([])

  let handleButtonClick = (text) => {
    setPressedButton(text);
    if (Task && Task.trim() !== "") {
      if (text === "Daily") {
        setDailyTasks([...DailyTasks, Task]);
      } else if (text === "Weekly") {
        setWeeklyTasks([...WeeklyTasks, Task]);
      } else if (text === "Monthly") {
        setMonthlyTasks([...MonthlyTasks, Task]);
      }
    }
  }
  

  let taskDone = (index) => {
    let taskList;
    if (pressedButton === "Daily") {
      taskList = DailyTasks;
      setDailyTasks(DailyTasks.filter((_, i) => i !== index));
    } else if (pressedButton === "Weekly") {
      taskList = WeeklyTasks;
      setWeeklyTasks(WeeklyTasks.filter((_, i) => i !== index));
    } else if (pressedButton === "Monthly") {
      taskList = MonthlyTasks;
      setMonthlyTasks(MonthlyTasks.filter((_, i) => i !== index));
    } else {
      return;
    }

    const doneTask = taskList[index];
    if (doneTask) {
      setDoneTasks([...doneTasks, doneTask]);
    }
  }

  let removeTask = (index) => {
    if (pressedButton === "Daily") {
      setDailyTasks(DailyTasks.filter((_, i) => i !== index));
    } else if (pressedButton === "Weekly") {
      setWeeklyTasks(WeeklyTasks.filter((_, i) => i !== index));
    } else if (pressedButton === "Monthly") {
      setMonthlyTasks(MonthlyTasks.filter((_, i) => i !== index));
    } else {
      return;
    }
  }

  return (
    <>
      <div className="container">
        <div className="controls">
          <Input placeholder="Enter your text" set={setTask} value={Task} />
          <Button text="Daily" handleButtonClick={handleButtonClick} />
          <Button text="Weekly" handleButtonClick={handleButtonClick} />
          <Button text="Monthly" handleButtonClick={handleButtonClick} />
        </div>
        <div className="showcase">
          <Card id='1' title="Daily Tasks" tasks={DailyTasks}  doneTasks={taskDone} removeTask={removeTask} />
          <Card id='2' title="Weekly Tasks" tasks={WeeklyTasks}  doneTasks={taskDone} removeTask={removeTask} />
          <Card id='3' title="Monthly Tasks" tasks={MonthlyTasks}  doneTasks={taskDone} removeTask={removeTask} />
          <Card id='4' title="Done Tasks" tasks={doneTasks} removeTask={removeTask} />
        </div>
      </div>
    </>
  )
  console.log(DailyTasks, WeeklyTasks, MonthlyTasks, pressedButton, doneTasks);
}

export default App
