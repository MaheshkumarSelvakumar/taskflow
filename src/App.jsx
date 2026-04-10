import Header from "./components/Header";
import TaskCard from "./components/TaskCard";

function App() {
  return (
    <div>
      <Header />

      <TaskCard
        title="Learn React"
        description="Complete Day 7 lessons"
        priority="high"
      />

      <TaskCard
        title="Build TaskFlow"
        description="Start the kanban project"
        priority="medium"
      />
    </div>
  );
}

export default App;