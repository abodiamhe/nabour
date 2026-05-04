//sessionStorage: The user auth state will only be rememberes in the current window tab
//localStorage: User auth state will be remembered accrossed tabs in a browser
//-------------------------------

import { signout } from './api-auth';

const auth = {
  //Storing jwt in user browser
  authenticate(jwt, cb) {
    //ensuring the code is running in a browser
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('jwt', JSON.stringify(jwt));

      cb(); //Action that should take place after storing credentials
    }
  },

  //Access stored jwt from user browser
  isAuthenticated() {
    if (typeof window === 'undefined') {
      return false;
    }
    if (sessionStorage.getItem('jwt')) {
      return JSON.parse(sessionStorage.getItem('jwt'));
    } else {
      return false;
    }
  },

  //Deleting stored jwt from user browser
  clearJWT(cb) {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('jwt');

      cb();

      //Using signout method to make a call to backend to sign user out
      signout().then((data) => {
        document.cookie = 't=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      });
    }
  },
};

export default auth;
