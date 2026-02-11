import LoginCard           from "../components/auth/LoginCard";
import SessionInfoCard     from "../components/auth/SessionInfoCard";
import SessionFlowDiagram  from "../components/auth/SessionFlowDiagram";
import ProfileCard         from "../components/profile/ProfileCard";
import AdminCard           from "../components/admin/AdminCard";
import AddUserCard         from "../components/user/AddUserCard";
import Hero                from "../components/layout/Hero";

const Dashboard = ({ isLoggedIn, sessionEmail, onLoginSuccess, onLogoutSuccess }) => (
  <main className="page-content">
    <Hero />

    <div className="dashboard-grid">
      {/* Row 1 */}
      <LoginCard
        isLoggedIn={isLoggedIn}
        onLoginSuccess={onLoginSuccess}
        onLogoutSuccess={onLogoutSuccess}
      />

      <SessionInfoCard isLoggedIn={isLoggedIn} />

      {/* Row 2 */}
      <ProfileCard isLoggedIn={isLoggedIn} />

      <AdminCard />

      {/* Row 3 */}
      <AddUserCard />

      {/* Full width */}
      <SessionFlowDiagram isLoggedIn={isLoggedIn} />
    </div>
  </main>
);

export default Dashboard;
