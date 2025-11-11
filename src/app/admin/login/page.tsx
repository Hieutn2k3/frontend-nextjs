"use client";
import React from "react";
import { Button, Form, Input } from "antd";
import useLogin from "./login.hook";
import { FieldTypeLoginPage, LoginPageType } from "./login.type";

const Page = ({ form, onFinish }: LoginPageType) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* VIDEO NỀN - FULL MÀN HÌNH */}
      <video
        src="/video/bg-login.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 min-w-full min-h-full w-full h-full object-cover -z-10"
      />

      {/* NỘI DUNG TRÊN VIDEO */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-white/95 p-8 shadow-2xl backdrop-blur-xl border border-white/20">
          <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
            Admin login
          </h1>
          <Form
            form={form}
            name="basic"
            labelCol={{ span: 24 }}
            wrapperCol={{ span: 24 }}
            style={{ maxWidth: 600 }}
            initialValues={{ remember: true }}
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item<FieldTypeLoginPage>
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Please input your username!" },
              ]}
            >
              <Input placeholder="Enter your email" />
            </Form.Item>

            <Form.Item<FieldTypeLoginPage>
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password placeholder="Enter your password" />
            </Form.Item>

            <Form.Item label={null}>
              <Button type="primary" htmlType="submit" className="w-full">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};
const Layout = () => <Page {...useLogin()} />;
export default Layout;
