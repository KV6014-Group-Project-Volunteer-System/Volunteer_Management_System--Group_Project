import { queryRef, executeQuery, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'user-connector',
  service: 'volunteer-management-sys-36160-service',
  location: 'europe-west2'
};

export const qryInsertUserRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'QryInsertUser');
}
qryInsertUserRef.operationName = 'QryInsertUser';

export function qryInsertUser(dc) {
  return executeQuery(qryInsertUserRef(dc));
}

export const getUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetUsers');
}
getUsersRef.operationName = 'GetUsers';

export function getUsers(dc) {
  return executeQuery(getUsersRef(dc));
}

