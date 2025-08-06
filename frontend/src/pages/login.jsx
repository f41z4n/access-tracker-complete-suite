import React from 'react';

const LoginPage = () => {
  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-2xl font-bold mb-6">Login with Azure AD</h1>
      <a href="http://localhost:3001/auth/azure" className="px-4 py-2 bg-blue-600 text-white rounded">Login</a>
    </div>
  );
};

export default LoginPage;
