import { createBrowserRouter, RouterProvider } from "react-router";
import routes from "./routes/Routes";
import TicketProvider from "./context/TicketProvider";

const App = () => {
  const router = createBrowserRouter(routes);
  return (
    <TicketProvider>
      <RouterProvider router={router} />
    </TicketProvider>
  );
};

export default App;
