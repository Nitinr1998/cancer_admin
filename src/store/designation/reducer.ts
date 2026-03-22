import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_DESIGNATION,
  REQUEST_CREATE_MASTER_DESIGNATION,
  SET_MASTER_DESIGNATION,
  SUCCESS_CREATE_MASTER_DESIGNATION,
  ERROR_GET_MASTER_DESIGNATION,
  ERROR_CREATE_MASTER_DESIGNATION,
  SET_MESSAGE_MASTER_DESIGNATION,
  SUCCESS_DELETE_MASTER_DESIGNATION,
  SUCCESS_UPDATE_MASTER_DESIGNATION,
  REQUEST_DELETE_MASTER_DESIGNATION,
  REQUEST_UPDATE_MASTER_DESIGNATION,
  ERROR_DELETE_MASTER_DESIGNATION,
  ERROR_UPDATE_MASTER_DESIGNATION,
} from "./designationActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterDesignation: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterDesignation: [],
};

const designation = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_DESIGNATION:
    case REQUEST_CREATE_MASTER_DESIGNATION:
    case REQUEST_DELETE_MASTER_DESIGNATION:
    case REQUEST_UPDATE_MASTER_DESIGNATION:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_DESIGNATION:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_DESIGNATION:
      return {
        ...state,
        busy: false,
        message: "",
        masterDesignation: action.payload,
      };

    case SUCCESS_CREATE_MASTER_DESIGNATION:
      console.log(action.payload);
      return {
        ...state,
        busy: false,
        message: "",
        masterDesignation: [...state.masterDesignation, action.payload],
      };
    case SUCCESS_DELETE_MASTER_DESIGNATION:
      return {
        ...state,
        busy: false,
        message: "",
        masterDesignation: state.masterDesignation.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_DESIGNATION:
      return {
        ...state,
        busy: false,
        message: "",
        masterDesignation: state.masterDesignation.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_DESIGNATION:
    case ERROR_CREATE_MASTER_DESIGNATION:
    case ERROR_UPDATE_MASTER_DESIGNATION:
    case ERROR_DELETE_MASTER_DESIGNATION:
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

export default designation;

export function useDesignationMaster() {
  return useSelector((state: Record<string, any>) => state.designation);
}
