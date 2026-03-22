import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_ADDRESS,
  REQUEST_CREATE_MASTER_ADDRESS,
  SET_MASTER_ADDRESS,
  SUCCESS_CREATE_MASTER_ADDRESS,
  ERROR_GET_MASTER_ADDRESS,
  ERROR_CREATE_MASTER_ADDRESS,
  SUCCESS_UPDATE_MASTER_ADDRESS,
  ERROR_UPDATE_MASTER_ADDRESS,
  SUCCESS_DELETE_MASTER_ADDRESS,
  ERROR_DELETE_MASTER_ADDRESS,
  REQUEST_UPDATE_MASTER_ADDRESS,
  REQUEST_DELETE_MASTER_ADDRESS,
} from "./addressActions";

function* requestMasterAddress(action: Record<string, any>): any {
  try {
    const result: any = yield call(getAddressMaster);
    yield put({ type: SET_MASTER_ADDRESS, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_ADDRESS, payload: message });
  }
}

function* requestUpdateMasterAddress(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterAddress,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_ADDRESS,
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
    yield put({ type: ERROR_UPDATE_MASTER_ADDRESS, payload: message });
  }
}

function* requestDeleteMasterAddress(action: Record<string, any>): any {
  try {
    yield call(deleteMasterAddress, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_ADDRESS,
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
    yield put({ type: ERROR_DELETE_MASTER_ADDRESS, payload: message });
  }
}

function* requestCreateMasterAddress(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterAddress, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_ADDRESS,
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
    yield put({ type: ERROR_CREATE_MASTER_ADDRESS, payload: message });
  }
}

export function getAddressMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/address`,
    withCredentials: true,
  });
}

export function createMasterAddress(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/address`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterAddress(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/address/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterAddress(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/address/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const addressMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_ADDRESS, requestMasterAddress),
    takeLatest(REQUEST_CREATE_MASTER_ADDRESS, requestCreateMasterAddress),
    takeLatest(REQUEST_UPDATE_MASTER_ADDRESS, requestUpdateMasterAddress),
    takeLatest(REQUEST_DELETE_MASTER_ADDRESS, requestDeleteMasterAddress),
  ]);
};

export default addressMasterSaga;