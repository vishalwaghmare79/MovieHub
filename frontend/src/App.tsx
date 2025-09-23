import AppRoutes from './routes/routes.tsx';
import Navbar from './components/Navbar.tsx'; 
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <> 
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      <Navbar /> 
      <AppRoutes />
    </>
  );
}

export default App;
