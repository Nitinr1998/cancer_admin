import { get } from "lodash";
import { useSelector } from "react-redux";

import {
  REQUEST_MASTER_BLOG,
  REQUEST_CREATE_MASTER_BLOG,
  SET_MASTER_BLOG,
  SUCCESS_CREATE_MASTER_BLOG,
  ERROR_GET_MASTER_BLOG,
  ERROR_CREATE_MASTER_BLOG,
  SET_MESSAGE_MASTER_BLOG,
  SUCCESS_DELETE_MASTER_BLOG,
  SUCCESS_UPDATE_MASTER_BLOG,
  REQUEST_DELETE_MASTER_BLOG,
  REQUEST_UPDATE_MASTER_BLOG,
  ERROR_DELETE_MASTER_BLOG,
  ERROR_UPDATE_MASTER_BLOG,
} from "./blogActionTypes";

interface IState {
  busy: boolean;
  message: string;
  masterBlog: any[];
}

const initialState: IState = {
  busy: false,
  message: "",
  masterBlog: [],
};

const blog = (state = initialState, action: Record<string, any>) => {
  switch (action.type) {
    case REQUEST_MASTER_BLOG:
    case REQUEST_CREATE_MASTER_BLOG:
    case REQUEST_DELETE_MASTER_BLOG:
    case REQUEST_UPDATE_MASTER_BLOG:
      return {
        ...state,
        busy: true,
        message: "",
      };

    case SET_MESSAGE_MASTER_BLOG:
      return {
        ...state,
        message: "",
      };

    case SET_MASTER_BLOG:
      return {
        ...state,
        busy: false,
        message: "",
        masterBlog: action.payload,
      };

    case SUCCESS_CREATE_MASTER_BLOG:
      return {
        ...state,
        busy: false,
        message: "",
        masterBlog: [...state.masterBlog, action.payload],
      };
    case SUCCESS_DELETE_MASTER_BLOG:
      return {
        ...state,
        busy: false,
        message: "",
        masterBlog: state.masterBlog.filter(
          (tutorial) => get(tutorial, "_id") !== action.payload
        ),
      };

    case SUCCESS_UPDATE_MASTER_BLOG:
      return {
        ...state,
        busy: false,
        message: "",
        masterBlog: state.masterBlog.map((mp) => {
          return get(mp, "_id") === action.payload._id ? action.payload : mp;
        }),
      };

    case ERROR_GET_MASTER_BLOG:
    case ERROR_CREATE_MASTER_BLOG:
    case ERROR_UPDATE_MASTER_BLOG:
    case ERROR_DELETE_MASTER_BLOG:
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

export default blog;

export function useBlogMaster() {
  return useSelector((state: Record<string, any>) => state.blog);
}
