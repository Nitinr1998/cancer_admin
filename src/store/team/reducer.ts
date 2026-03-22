import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_TEAM,
  REQUEST_CREATE_MASTER_TEAM,
  SET_MASTER_TEAM,
  SUCCESS_CREATE_MASTER_TEAM,
  ERROR_GET_MASTER_TEAM,
  ERROR_CREATE_MASTER_TEAM,
  SET_MESSAGE_MASTER_TEAM,
  SUCCESS_DELETE_MASTER_TEAM,
  SUCCESS_UPDATE_MASTER_TEAM,
  REQUEST_DELETE_MASTER_TEAM,
  REQUEST_UPDATE_MASTER_TEAM,
  ERROR_DELETE_MASTER_TEAM,
  ERROR_UPDATE_MASTER_TEAM,
} from "./teamActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterTeam: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterTeam: [],
};

const team = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_TEAM:
    case REQUEST_CREATE_MASTER_TEAM:
    case REQUEST_DELETE_MASTER_TEAM:
    case REQUEST_UPDATE_MASTER_TEAM:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_TEAM:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_TEAM:
      return {
        ...state,
        busy: false,
        message: "",
        masterTeam: action.payload,
      };

    case SUCCESS_CREATE_MASTER_TEAM:
      return {
        ...state,
        busy: false,
        message: "",
        masterTeam: [...state.masterTeam, action.payload],
      };
    case SUCCESS_DELETE_MASTER_TEAM:
      return {
        ...state,
        busy: false,
        message: "",
        masterTeam: state.masterTeam.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_TEAM:
      return {
        ...state,
        busy: false,
        message: "",
        masterTeam: state.masterTeam.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_TEAM:
    case ERROR_CREATE_MASTER_TEAM:
    case ERROR_UPDATE_MASTER_TEAM:
    case ERROR_DELETE_MASTER_TEAM:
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

export default team;

export function useTeamMaster() {
  return useSelector((state: Record<string, any>) => state.team);
}
