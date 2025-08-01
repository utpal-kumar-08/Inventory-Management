import { useEffect } from 'react';
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getLoginStatusApiHandler } from '../redux/userSlices/userAPI';
import { setLogin } from '../redux/userSlices/userSlice';
import { toast } from "react-toastify";


const useRedirectLoggedOutUser = (path) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const redirectLoggedOutUser = async () => {
    // get the login status from backend
    const loginStatus = await getLoginStatusApiHandler();

    // dispach / update login status in reducer
    dispatch(setLogin(loginStatus.isLoggedIn));

    // check user is not loggedin
    if (!loginStatus.isLoggedIn) {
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
