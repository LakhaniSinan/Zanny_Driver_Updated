import Api from "../index";
import {endPoints, requestType} from "../../constants/variables"


//Login Api
export const registerDriver = (params) => {
    return Api(endPoints.registerDriver, params, requestType.POST);
  };

  export const loginDriver =(params)=>{
    return Api(endPoints.loginDriver, params, requestType.POST);
  }
  
  export const sendCode=(params)=>{
    return Api(endPoints.sendCode, params, requestType.POST);
  }
  export const sendResetCodeDriver=(params)=>{
    return Api(endPoints.sendResetCodeDriver, params, requestType.POST);
  }
  export const resetPasswordDriver = params => {
    return Api(endPoints.resetPasswordDriver, params, requestType.POST);
  };
  