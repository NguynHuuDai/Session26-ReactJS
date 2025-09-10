import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components5-6/Login";
import Account from "./components5-6/Account";
import PrivateRouter from "./components5-6/PrivateRouter";

function Exercise05_06() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/account"
        element={
          <PrivateRouter>
            <Account />
          </PrivateRouter>
        }
      />
    </Routes>
  );
}

export default Exercise05_06;
