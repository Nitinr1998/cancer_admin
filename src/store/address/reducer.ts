import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_ADDRESS,
  REQUEST_CREATE_MASTER_ADDRESS,
  SET_MASTER_ADDRESS,
  SUCCESS_CREATE_MASTER_ADDRESS,
  ERROR_GET_MASTER_ADDRESS,
  ERROR_CREATE_MASTER_ADDRESS,
  SET_MESSAGE_MASTER_ADDRESS,
  SUCCESS_DELETE_MASTER_ADDRESS,
  SUCCESS_UPDATE_MASTER_ADDRESS,
  REQUEST_DELETE_MASTER_ADDRESS,
  REQUEST_UPDATE_MASTER_ADDRESS,
  ERROR_DELETE_MASTER_ADDRESS,
  ERROR_UPDATE_MASTER_ADDRESS,
} from "./addressActions";

interface IState {
  busy: boolean;
  message: string;
  masterAddress: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterAddress: [],
};

const address = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_ADDRESS:
    case REQUEST_CREATE_MASTER_ADDRESS:
    case REQUEST_DELETE_MASTER_ADDRESS:
    case REQUEST_UPDATE_MASTER_ADDRESS:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_ADDRESS:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_ADDRESS:
      return {
        ...state,
        busy: false,
        message: "",
        masterAddress: action.payload,
      };

    case SUCCESS_CREATE_MASTER_ADDRESS:
      return {
        ...state,
        busy: false,
        message: "",
        masterAddress: [...state.masterAddress, action.payload],
      };
    case SUCCESS_DELETE_MASTER_ADDRESS:
      return {
        ...state,
        busy: false,
        message: "",
        masterAddress: state.masterAddress.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_ADDRESS:
      return {
        ...state,
        busy: false,
        message: "",
        masterAddress: state.masterAddress.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_ADDRESS:
    case ERROR_CREATE_MASTER_ADDRESS:
    case ERROR_UPDATE_MASTER_ADDRESS:
    case ERROR_DELETE_MASTER_ADDRESS:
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

export default address;

export function useAddressMaster() {
  return useSelector((state: Record<string, any>) => state.address);
}
