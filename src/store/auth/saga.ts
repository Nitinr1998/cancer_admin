import axios from "axios";
import { all, put, takeLatest, call } from "redux-saga/effects";
import { ERROR_AUTH, REQUEST_AUTH, REQUEST_LOGOUT_USER, REQUEST_SESSION, SET_USER } from "./authActionType";

// eslint-disable-next-line require-yield
function* login(action: Record<string, any>): any {
  try {
    console.log("test test");
    console.log(action);
  } catch (err) {
    console.error(`Error fetching switched account`, action);
  }
}
function* requestSession(action: Record<string, any>): any {
  try {
    const result: any = yield call(getSession);
    yield put({ type: SET_USER, payload: result.data });
  } catch (err) {
    console.error(`Error fetching switched account`, action);
    let message = "error"
    yield put({ type: ERROR_AUTH, payload: message });
  }
}
function* requestLogOutUser(): any {
  try {
    yield call(logOutUser);
  } catch (err) {
    console.error(`Error fetching switched account`);
  }
}

export function getSession() {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/auth/session`,
    withCredentials: true,
    headers: {
      "Access-Control-Allow-Credentials": "true",
    },
  });
}
export function logOutUser() {
  return axios({
    method: "post",
    url: `${process.env.REACT_APP_BASE_URL}/admin/auth/logout`,
    withCredentials: true,
  });
}

const authSaga = function* () {
  yield all([
    takeLatest(REQUEST_AUTH, login),
    takeLatest(REQUEST_SESSION, requestSession),
    takeLatest(REQUEST_LOGOUT_USER, requestLogOutUser),
  ]);
};

export default authSaga;

