import axiosInstance from "@/service/axios";
import { FieldTypeLoginPage, LoginPageType } from "./login.type";
import { message } from "antd";
import { useForm } from "antd/es/form/Form";
import { useRouter, useSearchParams } from "next/navigation";
import { COOKIE } from "@/enum/auth";
import { setCookie } from "@/utils/cookie.util";

const useLogin = () => {
  const [form] = useForm();
  const searchParams = useSearchParams();
  const router = useRouter();
  const from = searchParams.get("from");
  const decodedFrom = from && decodeURIComponent(from);

  const onFinish = async (values: FieldTypeLoginPage) => {
    try {
      const { email, password } = values;

      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });

      setCookie(COOKIE.ACCESS_TOKEN, response.data.data.accessToken);
      setCookie(COOKIE.REFRESH_TOKEN, response.data.data.refreshToken);

      if (decodedFrom) {
        router.push(decodedFrom);
      } else {
        router.push("/admin");
      }
      message.success("Login successful!");
    } catch (error: any) {
      const errors = error.response?.data?.errors;
      if (errors) {
        form.setFields(
          Object.keys(errors).map((field) => {
            return {
              name: field,
              errors: [errors[field][0]],
            };
          })
        );
      } else {
        message.error(error.response.data.error);
      }
    }
  };

  const result: LoginPageType = { form, onFinish };
  return result;
};
export default useLogin;
