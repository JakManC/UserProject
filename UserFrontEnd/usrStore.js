import axios from "axios";
import { create } from "zustand";
const BASE_URL = import.meta.env.VITE_API_URL;

const useUsrStore = create((set) => ({
  userArray: [],
  loggedInUser: null,
  isLoggedIn: false,

  registerUsrInDb: async (user) => {
    try {
      const res = await axios.post(`${BASE_URL}/public/registerUser`, user);

      set((state) => ({
        userArray: [res.data, ...state.userArray],
      }));

      alert("User Register SuccessFully.........");
    } catch (error) {
      console.log("Error Occured In Registration : ", error);
    }
  },

  loginUserFromDb: async (user) => {
    try {
      const res = await axios.post(`${BASE_URL}/public/loginUser`, user);
      console.log("Responce : ", res.data);

      set(() => ({
        loggedInUser: res.data, // user object including count
        isLoggedIn: true,
      }));
    } catch (error) {
      console.log("Error Occured : ", error);
    }
  },

  logOutMethod: () =>
    set(() => ({
      loggedInUser: null,
      isLoggedIn: false,
      count: 0,
    })),

  // user-specific count update
  increCountBy1: async () => {
    const { loggedInUser } = useUsrStore.getState();
    try {
      const res = await axios.put(
        `${BASE_URL}/public/increCountBy1/${loggedInUser.id}`
      );
      console.log("Responce In Incre : ", res.data);

      set((state) => ({
        loggedInUser: res.data,
      }));
    } catch (error) {
      console.log("Error Occured In IncreCount :", error);
    }
  },
}));

export default useUsrStore;
