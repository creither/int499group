import React from "react";
import { GoogleLogin } from "@react-oauth/google";

function Login({ setUser }) {
  const success = (credentialResponse) => {

    localStorage.setItem(
      "user",
      JSON.stringify(credentialResponse)
    );

    setUser(credentialResponse);
  };

  const failure = () => {
    alert("Login Failed");
  };

  return (
    <div>
      <h2>EZTechMovie Login</h2>

      <GoogleLogin
        onSuccess={success}
        onError={failure}
      />
    </div>
  );
}

export default Login;