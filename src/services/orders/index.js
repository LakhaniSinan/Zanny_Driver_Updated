import Api from "../index"
import { endPoints,requestType } from "../../constants/variables"

export const getAllOrdersByDriver = (params) => {
    return Api(`${endPoints.getAllOrdersByDriver}`, params, requestType.POST);
  };
export const updateDriverLoaction = (params) => {
    return Api(`${endPoints.updateDriverLoaction}`, params, requestType.POST);
  };

  export const updateOrderStatus = (params)=>{
    return Api(
        `${endPoints.updateOrderStatus}`,
        params,
        requestType.PUT,
    );
}
export const getOrderByDriverId  = (id)=>{
  return Api(
      `${endPoints.getOrderByDriverId}/${id}`,
      null,
      requestType.GET,
  );
}

export const getPerKmCharges = () => {
  return Api(`${endPoints.getPerKmCharges}`, null, requestType.GET);
};
