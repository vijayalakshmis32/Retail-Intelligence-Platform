import { FaBell } from "react-icons/fa";

function Navbar() {
    return (

        <header className=" bg-white shadow flex justify-between items-center px-8 py-5">

            <div>

                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="text-gray-500">
                    Welcome back 👋
                </p>

            </div>

        </header>

    );
}

export default Navbar;