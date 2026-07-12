import Sidebar from "./components/Sidebar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Sales from "./pages/Sales";
import Insights from "./pages/Insights";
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
                        path="/products"
                        element={<Products />}
                    />

                    <Route
                        path="/sales"
                        element={<Sales />}
                    />

                    <Route
                        path="/insights"
                        element={<Insights/>}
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