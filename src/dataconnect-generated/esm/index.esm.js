import { queryRef, executeQuery, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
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

