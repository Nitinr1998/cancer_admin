import axios from "axios";
import { get } from "lodash";
import { all, call, put, takeLatest } from "redux-saga/effects";
import {
  REQUEST_MASTER_CONTRIBUTION,
  REQUEST_CREATE_MASTER_CONTRIBUTION,
  SET_MASTER_CONTRIBUTION,
  SUCCESS_CREATE_MASTER_CONTRIBUTION,
  ERROR_GET_MASTER_CONTRIBUTION,
  ERROR_CREATE_MASTER_CONTRIBUTION,
  SUCCESS_UPDATE_MASTER_CONTRIBUTION,
  ERROR_UPDATE_MASTER_CONTRIBUTION,
  SUCCESS_DELETE_MASTER_CONTRIBUTION,
  ERROR_DELETE_MASTER_CONTRIBUTION,
  REQUEST_UPDATE_MASTER_CONTRIBUTION,
  REQUEST_DELETE_MASTER_CONTRIBUTION,
} from "./contributionActions";

function* requestMasterContribution(action: Record<string, any>): any {
  try {
    const result: any = yield call(getContributionMaster);
    yield put({ type: SET_MASTER_CONTRIBUTION, payload: result.data });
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
    yield put({ type: ERROR_GET_MASTER_CONTRIBUTION, payload: message });
  }
}

function* requestUpdateMasterContribution(action: Record<string, any>): any {
  try {
    const result = yield call(
      updateMasterContribution,
      action.data.payload,
      action.data._id
    );
    yield put({
      type: SUCCESS_UPDATE_MASTER_CONTRIBUTION,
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
    yield put({ type: ERROR_UPDATE_MASTER_CONTRIBUTION, payload: message });
  }
}

function* requestDeleteMasterContribution(action: Record<string, any>): any {
  try {
    yield call(deleteMasterContribution, get(action, "payload._id", ""));
    yield put({
      type: SUCCESS_DELETE_MASTER_CONTRIBUTION,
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
    yield put({ type: ERROR_DELETE_MASTER_CONTRIBUTION, payload: message });
  }
}

function* requestCreateMasterContribution(action: Record<string, any>): any {
  

  try {
    const result = yield call(createMasterContribution, action.payload);
    
    yield put({
      type: SUCCESS_CREATE_MASTER_CONTRIBUTION,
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
    yield put({ type: ERROR_CREATE_MASTER_CONTRIBUTION, payload: message });
  }
}

export function getContributionMaster() {
  return axios({
    method: "GET",
    url: `${process.env.REACT_APP_BASE_URL}/admin/contributionType`,
    withCredentials: true,
  });
}

export function createMasterContribution(payload: Record<string, any>) {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/contributionType`,
    data: payload,
    withCredentials: true,
  });
}

export function deleteMasterContribution(_id: string) {
  return axios({
    method: "delete",
    url: `${process.env.REACT_APP_BASE_URL}/admin/contributionType/${_id}`,
    withCredentials: true,
  });
}
export function updateMasterContribution(
  payload: Record<string, any>,
  _id: string
) {
  return axios({
    method: "patch",
    url: `${process.env.REACT_APP_BASE_URL}/admin/contributionType/${_id}`,
    data: payload,
    withCredentials: true,
  });
}

const contributionMasterSaga = function* () {
  yield all([
    takeLatest(REQUEST_MASTER_CONTRIBUTION, requestMasterContribution),
    takeLatest(REQUEST_CREATE_MASTER_CONTRIBUTION, requestCreateMasterContribution),
    takeLatest(REQUEST_UPDATE_MASTER_CONTRIBUTION, requestUpdateMasterContribution),
    takeLatest(REQUEST_DELETE_MASTER_CONTRIBUTION, requestDeleteMasterContribution),
  ]);
};

export default contributionMasterSaga;
