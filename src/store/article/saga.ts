import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_ARTICLE,
  REQUEST_CREATE_MASTER_ARTICLE,
  SET_MASTER_ARTICLE,
  SUCCESS_CREATE_MASTER_ARTICLE,
  ERROR_GET_MASTER_ARTICLE,
  ERROR_CREATE_MASTER_ARTICLE,
  SUCCESS_UPDATE_MASTER_ARTICLE,
  ERROR_UPDATE_MASTER_ARTICLE,
  SUCCESS_DELETE_MASTER_ARTICLE,
  ERROR_DELETE_MASTER_ARTICLE,
  REQUEST_UPDATE_MASTER_ARTICLE,
  REQUEST_DELETE_MASTER_ARTICLE,
} from "./articleActionTypes";

function* requestMasterArticle(action: Record<string, any>): any {
  try {
    const result: any = yield call(getArticleMaster);
    yield put({ type: SET_MASTER_ARTICLE, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_ARTICLE, payload: message });
  }
}

function* requestUpdateMasterArticle(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterArticle,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_ARTICLE,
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
    yield put({ type: ERROR_UPDATE_MASTER_ARTICLE, payload: message });
  }
}

function* requestDeleteMasterArticle(action: Record<string, any>): any {
  try {
    yield call(deleteMasterArticle, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_ARTICLE,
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
    yield put({ type: ERROR_DELETE_MASTER_ARTICLE, payload: message });
  }
}

function* requestCreateMasterArticle(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterArticle, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_ARTICLE,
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
    yield put({ type: ERROR_CREATE_MASTER_ARTICLE, payload: message });
  }
}

export function getArticleMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/featuredArticle`,
    withCredentials: true,
  });
}

export function createMasterArticle(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/featuredArticle`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterArticle(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/featuredArticle/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterArticle(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/featuredArticle/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const articleMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_ARTICLE, requestMasterArticle),
    takeLatest(REQUEST_CREATE_MASTER_ARTICLE, requestCreateMasterArticle),
    takeLatest(REQUEST_UPDATE_MASTER_ARTICLE, requestUpdateMasterArticle),
    takeLatest(REQUEST_DELETE_MASTER_ARTICLE, requestDeleteMasterArticle),
  ]);
};

export default articleMasterSaga;
