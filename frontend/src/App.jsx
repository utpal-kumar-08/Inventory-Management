<<<<<<< HEAD
import { RouterProvider, createBrowserRouter } from "react-router-dom";
=======
import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";
>>>>>>> master
import LandingPage from "./pages/LandingPage/LandingPage";
import HomePage from "./pages/HomePage/HomePage";
import ProductPage from "./pages/ProductPage/ProductPage";
import CategoryPage from "./pages/CategoryPage/CategoryPage";
import SubCategoryPage from "./pages/SubCategoryPage/SubCategoryPage";
<<<<<<< HEAD
=======
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import ChatbotPage from "./pages/AdminDashboard/ChatbotPage";
import Settings from "./pages/AdminDashboard/Settings";
import PredictiveAnalytics from "./pages/AdminDashboard/PredictiveAnalytics";
>>>>>>> master
import LayoutComponent from "./component/layout/LayoutComponent";
import PrivateRoutes from "./component/private/PrivateRoutes";
import Login from "./component/userComponents/Login";
import Register from "./component/userComponents/Register";
import ForgotPassword from "./component/userComponents/ForgotPassword";
import LogoutModal from "./component/userComponents/LogoutModal";
<<<<<<< HEAD
import React, { useEffect, useState } from "react";
import { getProducts } from "./api";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(data => setProducts(data));
  }, []);

  const router = createBrowserRouter([
    {
=======
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  // REMOVED: Product loading from App component - this was causing the shaking!
  // const [products, setProducts] = useState([]);
  // useEffect(() => { ... }, []); // REMOVED - move to specific pages that need it

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Navigate to="/inventory-management" replace />
    },
    {
>>>>>>> master
      path: '/inventory-management',
      element: <LandingPage />,
      children: [
        {
<<<<<<< HEAD
          path: '/inventory-management',
          element: <Login />
        },
        {
          path: '/inventory-management/register',
          element: <Register />
        },
        {
          path: '/inventory-management/forgot-password',
=======
          index: true,
          element: <Login />
        },
        {
          path: 'register',
          element: <Register />
        },
        {
          path: 'forgot-password',
>>>>>>> master
          element: <ForgotPassword />
        }
      ]
    },
    {
      path: '/inventory-management/admin',
      element: (
        <PrivateRoutes>
          <LayoutComponent />
        </PrivateRoutes>
      ),
      children: [
        {
<<<<<<< HEAD
          path: '/inventory-management/admin',
          element: <HomePage />
        },
        {
          path: '/inventory-management/admin/product',
          element: <ProductPage />
        },
        {
          path: '/inventory-management/admin/category',
          element: <CategoryPage />
        },
        {
          path: '/inventory-management/admin/subcategory',
          element: <SubCategoryPage />
        },
        {
          path:'/inventory-management/admin/logout',
          element: <LogoutModal/>
        }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
      <div>
        {products.map(product => (
          <div key={product._id}>{product.name}</div>
        ))}
      </div>
    </>
  )
}

export default App
=======
          index: true,
          element: <HomePage />
        },
        {
          path: 'product',
          element: <ProductPage />
        },
        {
          path: 'category',
          element: <CategoryPage />
        },
        {
          path: 'subcategory',
          element: <SubCategoryPage />
        },
        {
          path: 'chatbot',
          element: <ChatbotPage />
        },
        {
          path: 'settings',
          element: <Settings />
        },
        {
          path: 'predictive-analytics',
          element: <PredictiveAnalytics />
        },
        {
          path: 'logout',
          element: <LogoutModal />
        }
      ]
    },
    {
      path: '/inventory-management/admin-dashboard',
      element: (
        <PrivateRoutes>
          <AdminDashboard />
        </PrivateRoutes>
      )
    },
    {
      path: '*',
      element: <div>Page Not Found - Please check the URL</div>
    }
  ]);

  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
>>>>>>> master
