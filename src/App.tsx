import axios from "axios";
import { Fragment } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import "antd/dist/antd.css";
import { get } from "lodash";
import Login from "./pages/Login/Login";
import Sidebar from "./components/Header/Sidebar";
import AuthenticatedRoute from "./components/Auth/AuthenticatedRoute";
import { useAuth } from "./store/auth/reducer";
import Article from "./pages/Article/Article";
import User from "./pages/User/User";
import Designation from "./pages/Designation/Designation";
import Team from "./pages/Team/Team";
import Reels from "./pages/Reels/Reels";
import Blog from "./pages/blog/Blog";
import OurMission from "./pages/OurMission/OurMission";
import Contribution from "./pages/Contribution/Contribution";
import Screen from "./pages/Screen/Screen";
import Address from "./pages/Address/Address";

const App = () => {
  const { busy, user, message } = useAuth();

  axios.interceptors.request.use(
    (config: any) => {
      config.headers.authorization = localStorage.getItem("token");
      return config;
    },
    (error: any) => {
      return Promise.reject(error);
    }
  );

  axios.interceptors.response.use(
    (config: any) => {
      return config;
    },
    (error: any) => {
      if (get(error, "response.status") === 403) {
        localStorage.clear();
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  );

  return (
    <Router>
      <Fragment>
        <Routes>
          <Route
            path="/login"
            element={
              <>
                <Login />
              </>
            }
          ></Route>
          <Route
            path="/"
            element={
              <>
                <Sidebar />
                <AuthenticatedRoute />
              </>
            }
          >
            <Route path="/" element={<User />}></Route>
            <Route path="/article" element={<Article />}></Route>
            <Route path="/designation" element={<Designation />}></Route>
            <Route path="/team" element={<Team />}></Route>
            <Route path="/reels" element={<Reels />}></Route>
            <Route path="/blogs" element={<Blog />}></Route>
            <Route path="/missions" element={<OurMission />}></Route>
            <Route path="/contribution" element={<Contribution />}></Route>
            <Route path="/screening" element={<Screen />}></Route>
            <Route path="/address" element={<Address />}></Route>
            {/* <Route path="/story" element={<Story />}></Route>
            <Route path="/blogs" element={<Blog />}></Route> */}

            <Route path="*" element={<Navigate replace to="/" />} />
          </Route>
        </Routes>
      </Fragment>
    </Router>
  );
};

export default App;
