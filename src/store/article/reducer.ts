import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_ARTICLE,
  REQUEST_CREATE_MASTER_ARTICLE,
  SET_MASTER_ARTICLE,
  SUCCESS_CREATE_MASTER_ARTICLE,
  ERROR_GET_MASTER_ARTICLE,
  ERROR_CREATE_MASTER_ARTICLE,
  SET_MESSAGE_MASTER_ARTICLE,
  SUCCESS_DELETE_MASTER_ARTICLE,
  SUCCESS_UPDATE_MASTER_ARTICLE,
  REQUEST_DELETE_MASTER_ARTICLE,
  REQUEST_UPDATE_MASTER_ARTICLE,
  ERROR_DELETE_MASTER_ARTICLE,
  ERROR_UPDATE_MASTER_ARTICLE,
} from "./articleActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterArticle: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterArticle: [],
};

const article = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_ARTICLE:
    case REQUEST_CREATE_MASTER_ARTICLE:
    case REQUEST_DELETE_MASTER_ARTICLE:
    case REQUEST_UPDATE_MASTER_ARTICLE:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_ARTICLE:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_ARTICLE:
      return {
        ...state,
        busy: false,
        message: "",
        masterArticle: action.payload,
      };

    case SUCCESS_CREATE_MASTER_ARTICLE:
      console.log(action.payload);
      return {
        ...state,
        busy: false,
        message: "",
        masterArticle: [...state.masterArticle, action.payload],
      };
    case SUCCESS_DELETE_MASTER_ARTICLE:
      return {
        ...state,
        busy: false,
        message: "",
        masterArticle: state.masterArticle.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_ARTICLE:
      return {
        ...state,
        busy: false,
        message: "",
        masterArticle: state.masterArticle.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_ARTICLE:
    case ERROR_CREATE_MASTER_ARTICLE:
    case ERROR_UPDATE_MASTER_ARTICLE:
    case ERROR_DELETE_MASTER_ARTICLE:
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

export default article;

export function useArticleMaster() {
  return useSelector((state: Record<string, any>) => state.article);
}
