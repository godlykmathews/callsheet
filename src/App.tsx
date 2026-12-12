import { BrowserRouter, Routes, Route } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import CallSheetsPage from "./pages/CallSheetsPage";
import CallSheetViewPage from "./pages/CallSheetViewPage";
import CallSheetEditorPage from "./pages/CallSheetEditorPage";
import CastPage from "./pages/CastPage";
import AIHelperPage from "./pages/AIHelperPage";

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
            path="/callsheets/:id?"
            element={<CallSheetViewPage />}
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
            element={<AIHelperPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
