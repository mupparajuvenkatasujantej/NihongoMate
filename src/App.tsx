import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import Home from "./pages/Home";
import JapanJourney from "./pages/JapanJourney";
import LearnJlpt from "./pages/LearnJlpt";
import ChooseRole from "./pages/ChooseRole";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import PlacementTest from "./pages/PlacementTest";
import Dashboard from "./pages/Dashboard";
import Lessons from "./pages/Lessons";
import LessonDetail from "./pages/LessonDetail";
import Vocabulary from "./pages/Vocabulary";
import Settings from "./pages/Settings";
import TeacherApply from "./pages/TeacherApply";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import "./theme-japan.css";

// First page: visitors who are not logged in see the 3D Japan journey.
// Logged-in users go straight to the normal home page.
function Entry() {
  const { user } = useAuth();
  return user ? <Navigate to="/home" replace /> : <JapanJourney />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Entry />} />
            <Route path="learn" element={<LearnJlpt />} />
      <Route element={<Layout />}>
        <Route path="home" element={<Home />} />
        <Route path="choose-role" element={<ChooseRole />} />
        <Route path="signup" element={<Navigate to="/choose-role" replace />} />
        <Route path="signup/student" element={<Signup intent="student" />} />
        <Route path="signup/teacher" element={<Signup intent="teacher" />} />
        <Route path="login" element={<Login />} />
        <Route path="lessons" element={<Lessons />} />
        <Route path="lessons/:id" element={<LessonDetail />} />
        <Route path="vocabulary" element={<Vocabulary />} />
        <Route path="terms" element={<Legal kind="terms" />} />
        <Route path="privacy" element={<Legal kind="privacy" />} />
        <Route element={<ProtectedRoute />}>
          <Route path="onboarding" element={<Onboarding />} />
          <Route path="placement-test" element={<PlacementTest />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="teacher/apply" element={<TeacherApply />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}