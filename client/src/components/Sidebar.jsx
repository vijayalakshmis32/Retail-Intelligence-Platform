import {
    FaHome,
    FaBox,
    FaShoppingCart,
    FaUsers,
    FaCog
} from "react-icons/fa";
import {FaBarcode,
   FaMoneyBillTrendUp,}from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const menu = [
    {
        title: "Dashboard",
        path: "/",
        icon: <FaHome />
    },
    {
        title: "Products",
        path: "/products",
        icon: <FaBox />
    },
    {
        title: "Sales",
        path: "/sales",
        icon: <FaBarcode />
    },
    {
        title: "Insights",
        path: "/insights",
        icon: <FaMoneyBillTrendUp />
    },
    {
        title: "Settings",
        path: "/settings",
        icon: <FaCog />
    }
];

function Sidebar() {
    return (
        <aside className="w-64 h-screen bg-slate-900 text-white fixed">

            <div className="p-6">

                <h1 className="text-2xl font-bold">
                    RetailHub
                </h1>

            </div>

            <nav className="mt-8">

                {menu.map((item) => (

                    <NavLink
                        key={item.title}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-6 py-4 transition ${
                                isActive
                                    ? "bg-blue-600"
                                    : "hover:bg-slate-800"
                            }`
                        }
                    >
                        {item.icon}

                        <span>
                            {item.title}
                        </span>

                    </NavLink>

                ))}

            </nav>

        </aside>
    );
}

export default Sidebar;