import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_REELS,
  REQUEST_CREATE_MASTER_REELS,
  SET_MASTER_REELS,
  SUCCESS_CREATE_MASTER_REELS,
  ERROR_GET_MASTER_REELS,
  ERROR_CREATE_MASTER_REELS,
  SUCCESS_UPDATE_MASTER_REELS,
  ERROR_UPDATE_MASTER_REELS,
  SUCCESS_DELETE_MASTER_REELS,
  ERROR_DELETE_MASTER_REELS,
  REQUEST_UPDATE_MASTER_REELS,
  REQUEST_DELETE_MASTER_REELS,
} from "./reelsActionTypes";

function* requestMasterReels(action: Record<string, any>): any {
  try {
    const result: any = yield call(getReelsMaster);
    yield put({ type: SET_MASTER_REELS, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_REELS, payload: message });
  }
}

function* requestUpdateMasterReels(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterReels,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_REELS,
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
    yield put({ type: ERROR_UPDATE_MASTER_REELS, payload: message });
  }
}

function* requestDeleteMasterReels(action: Record<string, any>): any {
  try {
    yield call(deleteMasterReels, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_REELS,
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
    yield put({ type: ERROR_DELETE_MASTER_REELS, payload: message });
  }
}

function* requestCreateMasterReels(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterReels, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_REELS,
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
    yield put({ type: ERROR_CREATE_MASTER_REELS, payload: message });
  }
}

export function getReelsMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/reel`,
    withCredentials: true,
  });
}

export function createMasterReels(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/reel`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterReels(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/reel/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterReels(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/reel/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const reelsMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_REELS, requestMasterReels),
    takeLatest(REQUEST_CREATE_MASTER_REELS, requestCreateMasterReels),
    takeLatest(REQUEST_UPDATE_MASTER_REELS, requestUpdateMasterReels),
    takeLatest(REQUEST_DELETE_MASTER_REELS, requestDeleteMasterReels),
  ]);
};

export default reelsMasterSaga;
