import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_SCREEN,
  REQUEST_CREATE_MASTER_SCREEN,
  SET_MASTER_SCREEN,
  SUCCESS_CREATE_MASTER_SCREEN,
  ERROR_GET_MASTER_SCREEN,
  ERROR_CREATE_MASTER_SCREEN,
  SUCCESS_UPDATE_MASTER_SCREEN,
  ERROR_UPDATE_MASTER_SCREEN,
  SUCCESS_DELETE_MASTER_SCREEN,
  ERROR_DELETE_MASTER_SCREEN,
  REQUEST_UPDATE_MASTER_SCREEN,
  REQUEST_DELETE_MASTER_SCREEN,
} from "./screenActionTypes";

function* requestMasterScreen(action: Record<string, any>): any {
  try {
    const result: any = yield call(getScreenMaster);
    yield put({ type: SET_MASTER_SCREEN, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_SCREEN, payload: message });
  }
}

function* requestUpdateMasterScreen(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterScreen,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_SCREEN,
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
    yield put({ type: ERROR_UPDATE_MASTER_SCREEN, payload: message });
  }
}

function* requestDeleteMasterScreen(action: Record<string, any>): any {
  try {
    yield call(deleteMasterScreen, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_SCREEN,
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
    yield put({ type: ERROR_DELETE_MASTER_SCREEN, payload: message });
  }
}

function* requestCreateMasterScreen(action: Record<string, any>): any {
  try {
    const result = yield call(createMasterScreen, action.payload);

    yield put({
      type: SUCCESS_CREATE_MASTER_SCREEN,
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
    yield put({ type: ERROR_CREATE_MASTER_SCREEN, payload: message });
  }
}

export function getScreenMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/screening`,
    withCredentials: true,
  });
}

export function createMasterScreen(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/screening`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterScreen(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/screening/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterScreen(payload: Record<string, any>, _id: string) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/screening/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const screenMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_SCREEN, requestMasterScreen),
    takeLatest(REQUEST_CREATE_MASTER_SCREEN, requestCreateMasterScreen),
    takeLatest(REQUEST_UPDATE_MASTER_SCREEN, requestUpdateMasterScreen),
    takeLatest(REQUEST_DELETE_MASTER_SCREEN, requestDeleteMasterScreen),
  ]);
};

export default screenMasterSaga;
