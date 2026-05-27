import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Users, ArrowRightLeft, FileText, Bell, History } from "lucide-react";

const Sidebar = () => {
    const location = useLocation();
    const [transactionsOpen, setTransactionsOpen] = useState(false);

    useEffect(() => {
        setTransactionsOpen(location.pathname.startsWith("/transactions"));
    }, [location.pathname]);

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
                    <NavLink to="/transactions" onClick={() => setTransactionsOpen(prev => !prev)}>
                        <ArrowRightLeft size={20} /> 
                        <span className="nav-text">Transactions</span>
                    </NavLink>
                    {transactionsOpen && (
                        <ul className="sub-menu">
                            <li>
                                <NavLink to="/transactions/purchase" end>
                                    <span className="nav-text sub-item">Purchase</span>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/transactions/issue" end>
                                    <span className="nav-text sub-item">Issue</span>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/transactions/empty-receive" end>
                                    <span className="nav-text sub-item">Empty Receive</span>
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/transactions/empty-return" end>
                                    <span className="nav-text sub-item">Empty Return</span>
                                </NavLink>
                            </li>
                        </ul>
                    )}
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
