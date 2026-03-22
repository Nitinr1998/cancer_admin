import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_MISSION,
  REQUEST_CREATE_MASTER_MISSION,
  SET_MASTER_MISSION,
  SUCCESS_CREATE_MASTER_MISSION,
  ERROR_GET_MASTER_MISSION,
  ERROR_CREATE_MASTER_MISSION,
  SET_MESSAGE_MASTER_MISSION,
  SUCCESS_DELETE_MASTER_MISSION,
  SUCCESS_UPDATE_MASTER_MISSION,
  REQUEST_DELETE_MASTER_MISSION,
  REQUEST_UPDATE_MASTER_MISSION,
  ERROR_DELETE_MASTER_MISSION,
  ERROR_UPDATE_MASTER_MISSION,
} from "./missionActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterMission: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterMission: [],
};

const mission = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_MISSION:
    case REQUEST_CREATE_MASTER_MISSION:
    case REQUEST_DELETE_MASTER_MISSION:
    case REQUEST_UPDATE_MASTER_MISSION:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_MISSION:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_MISSION:
      return {
        ...state,
        busy: false,
        message: "",
        masterMission: action.payload,
      };

    case SUCCESS_CREATE_MASTER_MISSION:
      return {
        ...state,
        busy: false,
        message: "",
        masterMission: [...state.masterMission, action.payload],
      };
    case SUCCESS_DELETE_MASTER_MISSION:
      return {
        ...state,
        busy: false,
        message: "",
        masterMission: state.masterMission.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_MISSION:
      return {
        ...state,
        busy: false,
        message: "",
        masterMission: state.masterMission.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_MISSION:
    case ERROR_CREATE_MASTER_MISSION:
    case ERROR_UPDATE_MASTER_MISSION:
    case ERROR_DELETE_MASTER_MISSION:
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

export default mission;

export function useMissionMaster() {
  return useSelector((state: Record<string, any>) => state.mission);
}
