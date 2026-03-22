import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_MISSION,
  REQUEST_CREATE_MASTER_MISSION,
  SET_MASTER_MISSION,
  SUCCESS_CREATE_MASTER_MISSION,
  ERROR_GET_MASTER_MISSION,
  ERROR_CREATE_MASTER_MISSION,
  SUCCESS_UPDATE_MASTER_MISSION,
  ERROR_UPDATE_MASTER_MISSION,
  SUCCESS_DELETE_MASTER_MISSION,
  ERROR_DELETE_MASTER_MISSION,
  REQUEST_UPDATE_MASTER_MISSION,
  REQUEST_DELETE_MASTER_MISSION,
} from "./missionActionTypes";

function* requestMasterMission(action: Record<string, any>): any {
  try {
    const result: any = yield call(getMissionMaster);
    yield put({ type: SET_MASTER_MISSION, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_MISSION, payload: message });
  }
}

function* requestUpdateMasterMission(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterMission,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_MISSION,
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
    yield put({ type: ERROR_UPDATE_MASTER_MISSION, payload: message });
  }
}

function* requestDeleteMasterMission(action: Record<string, any>): any {
  try {
    yield call(deleteMasterMission, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_MISSION,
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
    yield put({ type: ERROR_DELETE_MASTER_MISSION, payload: message });
  }
}

function* requestCreateMasterMission(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterMission, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_MISSION,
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
    yield put({ type: ERROR_CREATE_MASTER_MISSION, payload: message });
  }
}

export function getMissionMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/ourMission`,
    withCredentials: true,
  });
}

export function createMasterMission(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/ourMission`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterMission(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/ourMission/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterMission(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/ourMission/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const missionMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_MISSION, requestMasterMission),
    takeLatest(REQUEST_CREATE_MASTER_MISSION, requestCreateMasterMission),
    takeLatest(REQUEST_UPDATE_MASTER_MISSION, requestUpdateMasterMission),
    takeLatest(REQUEST_DELETE_MASTER_MISSION, requestDeleteMasterMission),
  ]);
};

export default missionMasterSaga;
