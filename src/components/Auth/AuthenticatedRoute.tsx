import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useDispatch } from "react-redux";
import { REQUEST_SESSION } from "../../store/auth/authActionType";
import { useAuth } from "../../store/auth/reducer";
import { get, isEmpty } from "lodash";

const AuthenticatedRoute: React.FC = () => {
  const dispatch = useDispatch();
  const { busy, user, message } = useAuth();
  // console.log(busy);
  
  // if (isEmpty(user)){
  //   return <Navigate to={{ pathname: "/login" }} />
  // }
  if (!busy && !get(user, "_id")) {
    dispatch({ type: REQUEST_SESSION });
  }
  // if (message=== "error") {
  //   return <Navigate to={{ pathname: "/login" }} />
  // }
  if (busy) {
    return <div>loading....</div>;
  }
  if (user.userType === "ADMIN") {
    return <Outlet />;
  }
  if (get(user, "_id")) return <Navigate to={{ pathname: "/login" }} />;
  return <div></div>;
};

export default AuthenticatedRoute;