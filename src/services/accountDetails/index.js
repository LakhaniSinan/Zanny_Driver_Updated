import Api from "../index"
import { endPoints,requestType } from "../../constants/variables"

export const getDriverAccountDetails = id => {
    return Api(`${endPoints.getDriverAccountDetails}/${id}`, null, requestType.GET);
  };
  
  export const updateDriverAccountDetails = (id, params) => {
    return Api(
      `${endPoints.updateDriverAccountDetails}/${id}`,
      params,
      requestType.PUT,
    );
  };
  
  export const addDriverAccountDetails = params => {
    return Api(endPoints.addDriverAccountDetails, params, requestType.POST);
  };
  