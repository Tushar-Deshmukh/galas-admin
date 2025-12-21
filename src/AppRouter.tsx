import { Fragment, Suspense } from "react";
import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import routes, { type AppRoute } from "./routes";
import AuthGuard from "./components/AuthGuard";

const AppRouter = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Router>
        <Routes>
          {routes.map((route: AppRoute, index) => {
            const path = route.path;
            const Layout = route.layout;
            const Component = route.component;
            const Guard = route.guard ? AuthGuard : Fragment;

            return (
              <Route
                key={index}
                path={path}
                element={
                  <Guard>
                    <Layout>
                      <Component />
                    </Layout>
                  </Guard>
                }
              />
            );
          })}
        </Routes>
      </Router>
    </Suspense>
  );
};

export default AppRouter;
