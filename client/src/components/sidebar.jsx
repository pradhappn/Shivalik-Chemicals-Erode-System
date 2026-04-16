import { NavLink } from "react-router-dom";
import { LayoutDashboard, Users, ArrowRightLeft, FileText, Bell, History } from "lucide-react";

const Sidebar = () => {
    return (
        <div className="sidebar">
            <h2 className="nav-text">CylTrack</h2>
            <ul>
                <li>
                    <NavLink to="/">
                        <LayoutDashboard size={20} /> 
                        <span className="nav-text">Dashboard</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/masters">
                        <Users size={20} /> 
                        <span className="nav-text">Masters</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/transactions">
                        <ArrowRightLeft size={20} /> 
                        <span className="nav-text">Transactions</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/reports">
                        <FileText size={20} /> 
                        <span className="nav-text">Reports</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/alerts">
                        <Bell size={20} /> 
                        <span className="nav-text">Alerts</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/history">
                        <History size={20} /> 
                        <span className="nav-text">Timeline</span>
                    </NavLink>
                </li>
            </ul>
        </div>
    );
};

export default Sidebar;
