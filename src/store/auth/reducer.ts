import { useSelector } from "react-redux";
import { ERROR_AUTH, LOGOUT_USER, REQUEST_AUTH, REQUEST_LOGOUT_USER, REQUEST_SESSION, SET_USER } from "./authActionType";

const initialState = {
  busy: false,
  message: "",
  user: {},
};

const auth = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_AUTH:
    case REQUEST_LOGOUT_USER:
      return {
        ...state,
        busy: true,
        message: "",
      };
    case REQUEST_SESSION:
      return {
        ...state,
        busy: true,
      };

    case SET_USER:
      return {
        ...state,
        busy: false,
        user:action.payload
      };
      case LOGOUT_USER:
      return {
        ...state,
        busy: false,
        message: "",
        user: {},
      };
      case ERROR_AUTH:
      return {
        ...state,
        busy: true,
        message:
          action.payload || "Something happened wrong try again after sometime",
      };
    default:
      return state;
  }
};

export default auth;
export function useAuth() {
  return useSelector((state:Record<string,any>) => state.auth)
}