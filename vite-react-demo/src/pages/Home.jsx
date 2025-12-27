import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export default function Home() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div>
      <h1>Home Page</h1>
      <p>Current User: {user}</p>

      <button onClick={() => setUser("John Doe")}>
        Set User to John Doe
      </button>
    </div>
  );
}