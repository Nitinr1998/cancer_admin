import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_BLOG,
  REQUEST_CREATE_MASTER_BLOG,
  SET_MASTER_BLOG,
  SUCCESS_CREATE_MASTER_BLOG,
  ERROR_GET_MASTER_BLOG,
  ERROR_CREATE_MASTER_BLOG,
  SUCCESS_UPDATE_MASTER_BLOG,
  ERROR_UPDATE_MASTER_BLOG,
  SUCCESS_DELETE_MASTER_BLOG,
  ERROR_DELETE_MASTER_BLOG,
  REQUEST_UPDATE_MASTER_BLOG,
  REQUEST_DELETE_MASTER_BLOG,
} from "./blogActionTypes";

function* requestMasterBlog(action: Record<string, any>): any {
  try {
    const result: any = yield call(getBlogMaster);
    yield put({ type: SET_MASTER_BLOG, payload: result.data });
    // console.warn(result.data);
  } catch (error: any) {
    console.log(error);
    let message =
      "Something went wrong, please try again after some time or Refresh the Page.";
    if (get(error, "response.status") === 500) {
      message = "Something happened wrong try again after sometime.";
    } else if (get(error, "response.status") === 422) {
      message = error.response.data.message || "please provide valid contain";
    } else if (get(error, "response.status") === 415) {
      message = error.response.data.message;
    }
    yield put({ type: ERROR_GET_MASTER_BLOG, payload: message });
  }
}

function* requestUpdateMasterBlog(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterBlog,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_BLOG,
      payload: result.data,
    });
  } catch (error: any) {
    console.log(error);
    let message =
      "Something went wrong, please try again after some time or Refresh the Page.";
    if (get(error, "response.status") === 500) {
      message = "Something happened wrong try again after sometime.";
    } else if (get(error, "response.status") === 422) {
      message = error.response.data.message || "please provide valid contain";
    } else if (get(error, "response.status") === 415) {
      message = error.response.data.message;
    }
    yield put({ type: ERROR_UPDATE_MASTER_BLOG, payload: message });
  }
}

function* requestDeleteMasterBlog(action: Record<string, any>): any {
  try {
    yield call(deleteMasterBlog, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_BLOG,
      payload: get(action, "payload._id", ""),
    });
  } catch (error: any) {
    let message =
      "Something went wrong, please try again after some time or Refresh the Page.";
    if (get(error, "response.status") === 500) {
      message = "Something happened wrong try again after sometime.";
    } else if (get(error, "response.status") === 422) {
      message = "please provide valid contain";
    } else if (get(error, "response.status") === 415) {
      message = error.response.data.message;
    }
    yield put({ type: ERROR_DELETE_MASTER_BLOG, payload: message });
  }
}

function* requestCreateMasterBlog(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterBlog, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_BLOG,
      payload: result.data,
    });
    // update relevant category as well
  } catch (error: any) {
    console.log(error);
    let message =
      "Something went wrong, please try again after some time or Refresh the Page.";
    if (get(error, "response.status") === 500) {
      message = "Something happened wrong try again after sometime.";
    } else if (get(error, "response.status") === 422) {
      message = error.response.data.message || "please provide valid contain";
    } else if (get(error, "response.status") === 415) {
      message = error.response.data.message;
    }
    yield put({ type: ERROR_CREATE_MASTER_BLOG, payload: message });
  }
}

export function getBlogMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/blog`,
    withCredentials: true,
  });
}

export function createMasterBlog(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/blog`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterBlog(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/blog/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterBlog(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/blog/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const blogMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_BLOG, requestMasterBlog),
    takeLatest(REQUEST_CREATE_MASTER_BLOG, requestCreateMasterBlog),
    takeLatest(REQUEST_UPDATE_MASTER_BLOG, requestUpdateMasterBlog),
    takeLatest(REQUEST_DELETE_MASTER_BLOG, requestDeleteMasterBlog),
  ]);
};

export default blogMasterSaga;
