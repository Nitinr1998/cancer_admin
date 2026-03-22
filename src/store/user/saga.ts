import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_USER,
  SET_MASTER_USER,
  ERROR_GET_MASTER_USER,
  SUCCESS_UPDATE_MASTER_USER,
  ERROR_UPDATE_MASTER_USER,
  SUCCESS_DELETE_MASTER_USER,
  ERROR_DELETE_MASTER_USER,
  REQUEST_UPDATE_MASTER_USER,
  REQUEST_DELETE_MASTER_USER,
} from "./userActionTypes";

function* requestMasterUser(action: Record<string, any>): any {
  try {
    const result: any = yield call(getUserMaster);
    yield put({ type: SET_MASTER_USER, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_USER, payload: message });
  }
}

function* requestUpdateMasterUser(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterUser,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_USER,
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
    yield put({ type: ERROR_UPDATE_MASTER_USER, payload: message });
  }
}

function* requestDeleteMasterUser(action: Record<string, any>): any {
  try {
    yield call(deleteMasterUser, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_USER,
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
    yield put({ type: ERROR_DELETE_MASTER_USER, payload: message });
  }
}


export function getUserMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/user`,
    withCredentials: true,
  });
}


export function deleteMasterUser(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/user/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterUser(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/user/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const userMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_USER, requestMasterUser),
    takeLatest(REQUEST_UPDATE_MASTER_USER, requestUpdateMasterUser),
    takeLatest(REQUEST_DELETE_MASTER_USER, requestDeleteMasterUser),
  ]);
};

export default userMasterSaga;
