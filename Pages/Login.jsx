import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setPageTitle } from "../utils/titleSlice";

function Login() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setPageTitle("Login"));
  }, []);

  return (
    <div>
      <h1>Login Page</h1>
      
    </div>
  );
}

export default Login;


































// import React, { useEffect } from "react";
// import {useDispatch} from "react-redux";
// // import { setHeader } from "../utils/logoSlice";
// import {setPageTitle} from "../utils/titleSlice";
// import { useSelector } from "react-redux";

// function Login() {
//      const dispatch = useDispatch();
//     useEffect(()=>{
//   dispatch(setPageTitle("Login"));
//     },[]);

// // function changeLogo(){
// //     dispatch(setHeader("Tasty"));
// // }
//   return (
//     <div>
//       <h1>Login Page</h1>
//       <button onClick={changeLogo}>Change Logo</button>
//    </div>
//   );
// }

// export default Login;

