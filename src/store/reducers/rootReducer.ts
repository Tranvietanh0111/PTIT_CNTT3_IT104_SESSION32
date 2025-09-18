import { combineReducers } from "redux";
import Counter from "../../pages/Counter";
import { reducerCounter } from "./ReducerCounter";
import { reducerStudents } from "./ReducerStudent";
import { reducerProfile } from "./ReducerProfile";
import { reducerListUser } from "./ReducerListUser";
import { reducerRandom } from "./ReducerRandom";
import { reducerCompany } from "./ReducerCompany";
import { reducerTheme } from "./ReducerTheme";
import { reducerResgin } from "./ReducerResgin";
import { reducerLogin } from "./ReducerLogin";

export const rootReducer = combineReducers({
    counter: reducerCounter,
    students: reducerStudents,
    profiles: reducerProfile,
    listusers: reducerListUser,
    random: reducerRandom,
    company: reducerCompany,
    theme: reducerTheme,
    resgin: reducerResgin,
    login: reducerLogin
})