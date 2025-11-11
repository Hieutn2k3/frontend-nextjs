import { FormInstance } from "antd";

export type LoginPageType = {
  onFinish: (values: FieldTypeLoginPage) => void;
  form: FormInstance<any>;
};
export type FieldTypeLoginPage = {
  email?: string;
  password?: string;
};
