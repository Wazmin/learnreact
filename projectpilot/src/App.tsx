import Greeter from "./greeter/Greeter";
import ProjectsPage from "./projects/ProjectsPage";

function App() {
  return (
    <div className="container">
      <Greeter first="Vincent" last="Desfontaines"/>
      <ProjectsPage />
    </div>
  );
}

export default App;
