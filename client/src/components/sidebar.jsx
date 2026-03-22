import { NavLink } from "react-router-dom";


const Sidebar = () => {
    return (
        <div className="sidebar">
            <h2>CylTrack</h2>
            <ul>
                <li><NavLink to="/">Dashboard</NavLink></li>
                <li><NavLink to="/masters">Masters</NavLink></li>
                <li><NavLink to="/transactions">Transactions</NavLink></li>
                <li><NavLink to="/reports">Reports</NavLink></li>
                <li><NavLink to="/alerts">Alerts</NavLink></li>
            </ul>
        </div>
    );
};

export default Sidebar;
