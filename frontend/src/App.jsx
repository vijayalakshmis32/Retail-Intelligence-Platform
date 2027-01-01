import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Stocks from "./pages/Stocks";
import Sales from "./pages/Sales";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";


function App() {

    return (

        <BrowserRouter>

            <Sidebar />

            <div className="ml-64 bg-gray-100 min-h-screen">

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route
                        path="/stocks"
                        element={<Stocks />}
                    />

                    <Route
                        path="/sales"
                        element={<Sales />}
                    />

                    <Route
                        path="/analytics"
                        element={<Analytics/>}
                    />

                    <Route
                        path="/settings"
                        element={<Settings />}
                    />

                </Routes>

            </div>

        </BrowserRouter>

    );
}

export default App;