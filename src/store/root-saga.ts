import { all, fork } from "redux-saga/effects";
import authSaga from "./auth/saga";
import articleMasterSaga from "./article/saga";
import userMasterSaga from "./user/saga";
import designationMasterSaga from "./designation/saga";
import teamMasterSaga from "./team/saga";
import reelsMasterSaga from "./reels/saga";
import blogMasterSaga from "./blog/saga";
import missionMasterSaga from "./mission/saga";
import contributionMasterSaga from "./contribution/saga";
import screenMasterSaga from "./screen/saga";
import addressMasterSaga from "./address/saga";

export default function* rootSaga() {
  yield all([
    fork(authSaga),
    fork(articleMasterSaga),
    fork(userMasterSaga),
    fork(designationMasterSaga),
    fork(teamMasterSaga),
    fork(reelsMasterSaga),
    fork(blogMasterSaga),
    fork(missionMasterSaga),
    fork(contributionMasterSaga),
    fork(screenMasterSaga),
    fork(addressMasterSaga),
  ]);
}
