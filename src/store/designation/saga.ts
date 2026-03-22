import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_DESIGNATION,
  REQUEST_CREATE_MASTER_DESIGNATION,
  SET_MASTER_DESIGNATION,
  SUCCESS_CREATE_MASTER_DESIGNATION,
  ERROR_GET_MASTER_DESIGNATION,
  ERROR_CREATE_MASTER_DESIGNATION,
  SUCCESS_UPDATE_MASTER_DESIGNATION,
  ERROR_UPDATE_MASTER_DESIGNATION,
  SUCCESS_DELETE_MASTER_DESIGNATION,
  ERROR_DELETE_MASTER_DESIGNATION,
  REQUEST_UPDATE_MASTER_DESIGNATION,
  REQUEST_DELETE_MASTER_DESIGNATION,
} from "./designationActionTypes";

function* requestMasterDesignation(action: Record<string, any>): any {
  try {
    const result: any = yield call(getDesignationMaster);
    yield put({ type: SET_MASTER_DESIGNATION, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_DESIGNATION, payload: message });
  }
}

function* requestUpdateMasterDesignation(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterDesignation,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_DESIGNATION,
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
    yield put({ type: ERROR_UPDATE_MASTER_DESIGNATION, payload: message });
  }
}

function* requestDeleteMasterDesignation(action: Record<string, any>): any {
  try {
    yield call(deleteMasterDesignation, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_DESIGNATION,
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
    yield put({ type: ERROR_DELETE_MASTER_DESIGNATION, payload: message });
  }
}

function* requestCreateMasterDesignation(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterDesignation, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_DESIGNATION,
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
    yield put({ type: ERROR_CREATE_MASTER_DESIGNATION, payload: message });
  }
}

export function getDesignationMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/designation`,
    withCredentials: true,
  });
}

export function createMasterDesignation(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/designation`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterDesignation(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/designation/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterDesignation(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/designation/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const designationMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_DESIGNATION, requestMasterDesignation),
    takeLatest(REQUEST_CREATE_MASTER_DESIGNATION, requestCreateMasterDesignation),
    takeLatest(REQUEST_UPDATE_MASTER_DESIGNATION, requestUpdateMasterDesignation),
    takeLatest(REQUEST_DELETE_MASTER_DESIGNATION, requestDeleteMasterDesignation),
  ]);
};

export default designationMasterSaga;
