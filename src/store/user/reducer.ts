import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_USER,
  SET_MASTER_USER,
  ERROR_GET_MASTER_USER,
  SET_MESSAGE_MASTER_USER,
  SUCCESS_DELETE_MASTER_USER,
  SUCCESS_UPDATE_MASTER_USER,
  REQUEST_DELETE_MASTER_USER,
  REQUEST_UPDATE_MASTER_USER,
  ERROR_DELETE_MASTER_USER,
  ERROR_UPDATE_MASTER_USER,
} from "./userActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterUser: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterUser: [],
};

const user = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_USER:
    // case REQUEST_CREATE_MASTER_USER:
    case REQUEST_DELETE_MASTER_USER:
    case REQUEST_UPDATE_MASTER_USER:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_USER:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_USER:
      return {
        ...state,
        busy: false,
        message: "",
        masterUser: action.payload,
      };

    // case SUCCESS_CREATE_MASTER_USER:
    //   console.log(action.payload);
    //   return {
    //     ...state,
    //     busy: false,
    //     message: "",
    //     masterArticle: [...state.masterArticle, action.payload],
    //   };
    case SUCCESS_DELETE_MASTER_USER:
      return {
        ...state,
        busy: false,
        message: "",
        masterUser: state.masterUser.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_USER:
      return {
        ...state,
        busy: false,
        message: "",
        masterUser: state.masterUser.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_USER:
    // case ERROR_CREATE_MASTER_USER:
    case ERROR_UPDATE_MASTER_USER:
    case ERROR_DELETE_MASTER_USER:
      return {
        ...state,
        busy: false,
        message:
          action.payload || "Something happened wrong try again after sometime",
      };
    default:
      return state;
  }
};

export default user;

export function useUserMaster() {
  return useSelector((state: Record<string, any>) => state.user);
}
