import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={
              <h1 className="text-3xl font-bold">
                Call sheets
              </h1>
            }
          />

          <Route
            path="/cast"
            element={
              <h1 className="text-3xl font-bold">
                Cast
              </h1>
            }
          />

          <Route
            path="/ai-helper"
            element={
              <h1 className="text-3xl font-bold">
                AI Helper
              </h1>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}