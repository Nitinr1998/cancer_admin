import { combineReducers } from "@reduxjs/toolkit";
import auth from "./auth/reducer";
import article from "./article/reducer";
import user from "./user/reducer";
import designation from "./designation/reducer";
import team from "./team/reducer";
import reels from "./reels/reducer";
import blog from "./blog/reducer";
import mission from "./mission/reducer";
import contribution from "./contribution/reducer";
import screen from "./screen/reducer";
import address from "./address/reducer";

export default combineReducers({
  auth,
  article,
  user,
  designation,
  team,
  reels,
  blog,
  mission,
  contribution,
  screen,
  address
});
