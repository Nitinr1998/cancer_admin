import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_TEAM,
  REQUEST_CREATE_MASTER_TEAM,
  SET_MASTER_TEAM,
  SUCCESS_CREATE_MASTER_TEAM,
  ERROR_GET_MASTER_TEAM,
  ERROR_CREATE_MASTER_TEAM,
  SUCCESS_UPDATE_MASTER_TEAM,
  ERROR_UPDATE_MASTER_TEAM,
  SUCCESS_DELETE_MASTER_TEAM,
  ERROR_DELETE_MASTER_TEAM,
  REQUEST_UPDATE_MASTER_TEAM,
  REQUEST_DELETE_MASTER_TEAM,
} from "./teamActionTypes";

function* requestMasterTeam(action: Record<string, any>): any {
  try {
    const result: any = yield call(getTeamMaster);
    yield put({ type: SET_MASTER_TEAM, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_TEAM, payload: message });
  }
}

function* requestUpdateMasterTeam(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterTeam,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_TEAM,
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
    yield put({ type: ERROR_UPDATE_MASTER_TEAM, payload: message });
  }
}

function* requestDeleteMasterTeam(action: Record<string, any>): any {
  try {
    yield call(deleteMasterTeam, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_TEAM,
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
    yield put({ type: ERROR_DELETE_MASTER_TEAM, payload: message });
  }
}

function* requestCreateMasterTeam(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterTeam, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_TEAM,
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
    yield put({ type: ERROR_CREATE_MASTER_TEAM, payload: message });
  }
}

export function getTeamMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/communityTeam`,
    withCredentials: true,
  });
}

export function createMasterTeam(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/communityTeam`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterTeam(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/communityTeam/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterTeam(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/communityTeam/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const teamMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_TEAM, requestMasterTeam),
    takeLatest(REQUEST_CREATE_MASTER_TEAM, requestCreateMasterTeam),
    takeLatest(REQUEST_UPDATE_MASTER_TEAM, requestUpdateMasterTeam),
    takeLatest(REQUEST_DELETE_MASTER_TEAM, requestDeleteMasterTeam),
  ]);
};

export default teamMasterSaga;
