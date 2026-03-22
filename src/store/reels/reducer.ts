import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_REELS,
  REQUEST_CREATE_MASTER_REELS,
  SET_MASTER_REELS,
  SUCCESS_CREATE_MASTER_REELS,
  ERROR_GET_MASTER_REELS,
  ERROR_CREATE_MASTER_REELS,
  SET_MESSAGE_MASTER_REELS,
  SUCCESS_DELETE_MASTER_REELS,
  SUCCESS_UPDATE_MASTER_REELS,
  REQUEST_DELETE_MASTER_REELS,
  REQUEST_UPDATE_MASTER_REELS,
  ERROR_DELETE_MASTER_REELS,
  ERROR_UPDATE_MASTER_REELS,
} from "./reelsActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterReels: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterReels: [],
};

const reels = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_REELS:
    case REQUEST_CREATE_MASTER_REELS:
    case REQUEST_DELETE_MASTER_REELS:
    case REQUEST_UPDATE_MASTER_REELS:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_REELS:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_REELS:
      return {
        ...state,
        busy: false,
        message: "",
        masterReels: action.payload,
      };

    case SUCCESS_CREATE_MASTER_REELS:
      return {
        ...state,
        busy: false,
        message: "",
        masterReels: [...state.masterReels, action.payload],
      };
    case SUCCESS_DELETE_MASTER_REELS:
      return {
        ...state,
        busy: false,
        message: "",
        masterReels: state.masterReels.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_REELS:
      return {
        ...state,
        busy: false,
        message: "",
        masterReels: state.masterReels.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_REELS:
    case ERROR_CREATE_MASTER_REELS:
    case ERROR_UPDATE_MASTER_REELS:
    case ERROR_DELETE_MASTER_REELS:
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

export default reels;

export function useReelMaster() {
  return useSelector((state: Record<string, any>) => state.reels);
}
