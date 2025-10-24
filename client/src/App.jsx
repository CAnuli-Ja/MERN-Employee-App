import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
const App = () => {
  return (
    <>
      <div className="w-full p-6">
        <Navbar />
        <Outlet />
      </div>
    </>
  );
};
export default App;
