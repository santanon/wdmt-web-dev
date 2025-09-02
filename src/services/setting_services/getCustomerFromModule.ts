import { AxiosResponse } from "axios";
import { Customer } from "interfaces/setting_type/customerType";
import { axiosBaseInstance } from "shared/services/axiosService";
import { headers } from "shared/setting/headers";
import { getUserInfo } from "shared/util/localstorageUtil";

export const getCustomerFromFleet = async (id: number) => {
    try {
        const token = getUserInfo();

        const res: AxiosResponse<Customer> = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/customer/owner/fleet/${id}`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );
        return res;
    } catch (err) {
        console.log(err);
    }
};

export const getCustomerFromUserAccount = async (id: number) => {
    try {
        const token = getUserInfo();

        const res: AxiosResponse<Customer> = await axiosBaseInstance.get(
            `${import.meta.env.VITE_ERP_BASE_URL}/customer/owner/user/${id}`,
            {
                headers: {
                    ...headers,
                    Authorization: "Bearer " + token
                }
            }
        );
        return res;
    } catch (err) {
        console.log(err);
    }
};
