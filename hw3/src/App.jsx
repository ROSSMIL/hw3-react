import Rating from "./components/Rating";
import List from "./components/List";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h1>Homework 3: State & Events</h1>
      <Rating />
      <hr />
      <List />
    </div>
  );
}

export default App;
