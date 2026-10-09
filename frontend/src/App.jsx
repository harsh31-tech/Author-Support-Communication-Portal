import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AuthorDashboard from "./pages/author/AuthorDashboard";
import MyBooks from "./pages/author/MyBooks";
import MyTickets from "./pages/author/MyTickets";
import SubmitTicket from "./pages/author/SubmitTicket";
import TicketDetail from "./pages/author/TicketDetail";
import Admin from "./pages/admin/AdminDashboard";
import AdminTicketQueue from "./pages/admin/AdminTicketQueue";
import AdminTicketDetails from "./pages/admin/AdminTicketDetails";
import PublicRoute from "./components/PublicRoute";
import ProtectedRoute from "./components/ProtectedRoute";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/author/dashboard" element={<AuthorDashboard />} />
          <Route path="/author/books" element={<MyBooks />} />
          <Route path="/author/tickets" element={<MyTickets />} />
          <Route path="/author/tickets/new" element={<SubmitTicket />} />
          <Route path="/author/tickets/:ticketId" element={<TicketDetail />} />
        </Route>
        <Route path="/admin/dashboard" element={<Admin />} />
        <Route path="/admin/tickets" element={<AdminTicketQueue />} />
        <Route
          path="/admin/tickets/:ticketId"
          element={<AdminTicketDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
