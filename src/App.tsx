import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import CallSheetsPage from "./pages/CallSheetsPage";
import CallSheetEditorPage from "./pages/CallSheetEditorPage";
import CastPage from "./pages/CastPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={<CallSheetsPage />}
          />

          <Route
            path="/callsheets/new"
            element={<CallSheetEditorPage />}
          />

          <Route
            path="/callsheets/:id/edit"
            element={<CallSheetEditorPage />}
          />

          <Route
            path="/cast"
            element={<CastPage />}
          />

          <Route
            path="/ai-helper"
            element={<h1 className="text-3xl font-bold">AI Helper</h1>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}