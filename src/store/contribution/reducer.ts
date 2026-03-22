import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_CONTRIBUTION,
  REQUEST_CREATE_MASTER_CONTRIBUTION,
  SET_MASTER_CONTRIBUTION,
  SUCCESS_CREATE_MASTER_CONTRIBUTION,
  ERROR_GET_MASTER_CONTRIBUTION,
  ERROR_CREATE_MASTER_CONTRIBUTION,
  SET_MESSAGE_MASTER_CONTRIBUTION,
  SUCCESS_DELETE_MASTER_CONTRIBUTION,
  SUCCESS_UPDATE_MASTER_CONTRIBUTION,
  REQUEST_DELETE_MASTER_CONTRIBUTION,
  REQUEST_UPDATE_MASTER_CONTRIBUTION,
  ERROR_DELETE_MASTER_CONTRIBUTION,
  ERROR_UPDATE_MASTER_CONTRIBUTION,
} from "./contributionActions";

interface IState {
  busy: boolean;
  message: string;
  masterContribution: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterContribution: [],
};

const contribution = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_CONTRIBUTION:
    case REQUEST_CREATE_MASTER_CONTRIBUTION:
    case REQUEST_DELETE_MASTER_CONTRIBUTION:
    case REQUEST_UPDATE_MASTER_CONTRIBUTION:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_CONTRIBUTION:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_CONTRIBUTION:
      return {
        ...state,
        busy: false,
        message: "",
        masterContribution: action.payload,
      };

    case SUCCESS_CREATE_MASTER_CONTRIBUTION:
      console.log(action.payload);
      return {
        ...state,
        busy: false,
        message: "",
        masterContribution: [...state.masterContribution, action.payload],
      };
    case SUCCESS_DELETE_MASTER_CONTRIBUTION:
      return {
        ...state,
        busy: false,
        message: "",
        masterContribution: state.masterContribution.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_CONTRIBUTION:
      return {
        ...state,
        busy: false,
        message: "",
        masterContribution: state.masterContribution.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_CONTRIBUTION:
    case ERROR_CREATE_MASTER_CONTRIBUTION:
    case ERROR_UPDATE_MASTER_CONTRIBUTION:
    case ERROR_DELETE_MASTER_CONTRIBUTION:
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

export default contribution;

export function useContributionMaster() {
  return useSelector((state: Record<string, any>) => state.contribution);
}
