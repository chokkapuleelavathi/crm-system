import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300">
      <div className="text-center">
        <h1 className="welcome-heading">
          Welcome to CRM
        </h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="enter-button"
        >
          Enter
        </button>
      </div>
    </div>
  );
};

export default Welcome;
