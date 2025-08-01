import { useEffect } from 'react';
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
<<<<<<< HEAD
import { getLoginStatus } from '../apiServices/authApiService';
=======
import { getLoginStatusApiHandler } from '../redux/userSlices/userAPI';
>>>>>>> master
import { setLogin } from '../redux/userSlices/userSlice';
import { toast } from "react-toastify";


const useRedirectLoggedOutUser = (path) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const redirectLoggedOutUser = async () => {
    // get the login status from backend
<<<<<<< HEAD
    const isLoggedIn = await getLoginStatus();

    // dispach / update login status in reducer
    dispatch(setLogin(isLoggedIn));

    // check user is not loggedin
    if (!isLoggedIn) {
=======
    const loginStatus = await getLoginStatusApiHandler();

    // dispach / update login status in reducer
    dispatch(setLogin(loginStatus.isLoggedIn));

    // check user is not loggedin
    if (!loginStatus.isLoggedIn) {
>>>>>>> master
        toast.info("Session Expired !, Please login.");
        navigate(path);
        return;
    };
  };

  useEffect(() =>{
    redirectLoggedOutUser();
  }, [navigate, path, dispatch]);

};

export default useRedirectLoggedOutUser;
