import "./App.css";
import { useState } from "react";
import Display from "./Display";

function App() {
  const [count, setCount] = useState(0);

  const Tang = () => {
    setCount(count + 1);
  };

  const Giam = () => {
    setCount(count - 1);
  };

  return (
    <div className="app">
      <h1>Bài tập: Đếm số và hiển thị bằng thành phần con</h1>

      <button onClick={Tang}>Tăng</button>
      <button onClick={Giam}>Giảm</button>

      <Display count={count} />
    </div>
  );
}

export default App;
