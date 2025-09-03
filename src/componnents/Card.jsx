

let Card = ({ title, tasks, doneTasks, removeTask, id }) => {
  return (
    <div className="card">
      <h3>{title}</h3>
      <ul>
        {tasks.map((task, index, taskdone) => (
          <div className="task" key={index} style={{border: '1px solid lightgray'}}>
            <div className="task-p">{task}</div>
            <div className="btns">
              {id != 4 && (
                <>
                  <button className="check"   onClick={() => doneTasks(index)}>✔️</button>
                  <button className="delete" onClick={() => removeTask(index, id)}>🗑️</button>
                </>
              )}
            </div>
          </div>
        ))}
      </ul>
    </div>
  )
}

export default Card