import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_SCREEN,
  REQUEST_CREATE_MASTER_SCREEN,
  SET_MASTER_SCREEN,
  SUCCESS_CREATE_MASTER_SCREEN,
  ERROR_GET_MASTER_SCREEN,
  ERROR_CREATE_MASTER_SCREEN,
  SET_MESSAGE_MASTER_SCREEN,
  SUCCESS_DELETE_MASTER_SCREEN,
  SUCCESS_UPDATE_MASTER_SCREEN,
  REQUEST_DELETE_MASTER_SCREEN,
  REQUEST_UPDATE_MASTER_SCREEN,
  ERROR_DELETE_MASTER_SCREEN,
  ERROR_UPDATE_MASTER_SCREEN,
} from "./screenActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterScreen: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterScreen: [],
};

const screen = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_SCREEN:
    case REQUEST_CREATE_MASTER_SCREEN:
    case REQUEST_DELETE_MASTER_SCREEN:
    case REQUEST_UPDATE_MASTER_SCREEN:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_SCREEN:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_SCREEN:
      return {
        ...state,
        busy: false,
        message: "",
        masterScreen: action.payload,
      };

    case SUCCESS_CREATE_MASTER_SCREEN:
      return {
        ...state,
        busy: false,
        message: "",
        masterScreen: [...state.masterScreen, action.payload],
      };
    case SUCCESS_DELETE_MASTER_SCREEN:
      return {
        ...state,
        busy: false,
        message: "",
        masterScreen: state.masterScreen.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_SCREEN:
      return {
        ...state,
        busy: false,
        message: "",
        masterScreen: state.masterScreen.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_SCREEN:
    case ERROR_CREATE_MASTER_SCREEN:
    case ERROR_UPDATE_MASTER_SCREEN:
    case ERROR_DELETE_MASTER_SCREEN:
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

export default screen;

export function useScreenMaster() {
  return useSelector((state: Record<string, any>) => state.screen);
}
