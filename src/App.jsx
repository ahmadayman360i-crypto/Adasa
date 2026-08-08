import Layout from './Components/Layout/Layout';
import HomePage from './Components/Sections/HomePage/HomePage';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

let route = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'HomePage', element: <HomePage /> }
    ]
  }
]);

function App() {
  return <RouterProvider router={route} />;
}

export default App