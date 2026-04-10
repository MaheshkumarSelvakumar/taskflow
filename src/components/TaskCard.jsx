function TaskCard({ title, description, priority }) {
  
    let dot = "🟢";
    if (priority === "high") dot = "🔴";
    if (priority === "medium") dot = "🟡";
  

  return (
    <div>
        <span>{dot}</span>
        <h3>{title}</h3>
        <p>{description}</p>
    </div>
  );
}

export default TaskCard;