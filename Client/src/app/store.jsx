import { configureStore } from '@reduxjs/toolkit';

import { userMasterApi } from '../services/userMasterApi';
import { firmMasterApi } from '../services/firmMasterApi';
import { companyApi } from '../services/CompanyApi';
import { contactApi } from '../services/contactApi';
import { groupApi } from '../services/groupcodeAPI';

export const store = configureStore({
  reducer: {
    [userMasterApi.reducerPath]: userMasterApi.reducer,
    [firmMasterApi.reducerPath]: firmMasterApi.reducer,
    [companyApi.reducerPath]: companyApi.reducer,
    [contactApi.reducerPath]: contactApi.reducer,
    [groupApi.reducerPath]: groupApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      // .prepend(listenerMiddleware.middleware)
      .concat(userMasterApi.middleware)
      .concat(firmMasterApi.middleware)
      .concat(companyApi.middleware)
      .concat(contactApi.middleware)
      .concat(groupApi.middleware),
      

});