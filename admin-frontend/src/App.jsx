import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Auth
import Login from "./pages/auth/Login";

// Dashboard
import Dashboard from "./pages/dashboard/Dashboard";

// Market
import MarketRates from "./pages/market/MarketRates";
import AddMarket from "./pages/market/AddMarket";
import EditMarket from "./pages/market/EditMarket";

// Products
import Products from "./pages/products/Products";
import AddProduct from "./pages/products/AddProduct";
import ViewProduct from "./pages/products/ViewProduct";
import EditProduct from "./pages/products/EditProduct";

// receipt
import ReceiptManagement from "./pages/receipt/ReceiptManagement";
// History
import MarketHistory from "./pages/history/MarketHistory";

// Settings
import Settings from "./pages/settings/Settings";

// Layout
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =========================
            LOGIN
        ========================== */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =========================
            ADMIN LAYOUT
        ========================== */}

        <Route element={<AdminLayout />}>

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
                     

          {/* =========================
              MARKET
          ========================== */}

          <Route
            path="/market"
            element={<MarketRates />}
          />

          <Route
            path="/market/add"
            element={<AddMarket />}
          />

          <Route
            path="/market/edit/:id"
            element={<EditMarket />}
          />


          {/* =========================
              PRODUCTS
          ========================== */}

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/products/add"
            element={<AddProduct />}
          />
              
<Route
  path="/products/view/:id"
  element={<ViewProduct />}
/>

<Route
  path="/products/edit/:id"
  element={<EditProduct />}
/>
          {/* =========================
    RECEIPT
========================== */}

<Route
  path="/receipt"
  element={<ReceiptManagement />}
/>


          {/* =========================
              HISTORY
          ========================== */}

          <Route
            path="/history"
            element={<MarketHistory />}
          />


          {/* =========================
              SETTINGS
          ========================== */}

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>


        {/* =========================
            UNKNOWN URL
        ========================== */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;