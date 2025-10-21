import Api from "../index"
import { endPoints,requestType } from "../../constants/variables"

export const getDriverProfile = id => {
    return Api(`${endPoints.getDriverProfile}/${id}`, null, requestType.GET);
  };
  
  export const updateDriverProfile = (id, params) => {
    return Api(
      `${endPoints.updateDriverProfile}/${id}`,
      params,
      requestType.PUT,
    );
  };

  export const getDriverPaymentHistory = (id) => {
    console.log(id,"kkfkkflklflf");
    return Api(`${endPoints.getDriverPaymentHistory}/${id}`, null, requestType.GET);
  };

  export  const getSupportMessagesById = (id, params) => {
    return Api(
      `${endPoints.getSupportMessagesById}/${id}`,
      null,
      requestType.GET,
    );
  };
  export  const createSupportMessage = (params) => {
    return Api(
      `${endPoints.createSupportMessage}`,
      params,
      requestType.POST,
    );
  };
  
  
  export const changePasswordDriver = params => {
    return Api(endPoints.changePasswordDriver, params, requestType.POST);
  };
  export const connectAccount = params => {
    return Api(endPoints.connectAccount, params, requestType.POST);
  };
  export const getAllFAQs = () => {
    return Api(`${endPoints.getAllFAQs}`, null, requestType.GET);
  };