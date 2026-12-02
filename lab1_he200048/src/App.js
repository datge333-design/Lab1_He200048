import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";
import studentProfile from "./data/student";
import friends from "./data/friends";
import "./App.css";

function App() {
  return (
    <div
      className="App"
      style={{
        width: 420,
        margin: "0 auto",
        border: "1px solid black",
        padding: 16,
        textAlign: "left",
      }}
    >
      <StudentProfile profile={studentProfile} />
      <FriendList data={friends} />
    </div>
  );
}

export default App;
