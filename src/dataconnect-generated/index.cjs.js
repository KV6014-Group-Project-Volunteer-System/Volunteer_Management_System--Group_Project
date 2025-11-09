const { queryRef, executeQuery, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'volunteer-management-sys-36160-service',
  location: 'europe-west2'
};
exports.connectorConfig = connectorConfig;

const qryInsertUserRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'QryInsertUser');
}
qryInsertUserRef.operationName = 'QryInsertUser';
exports.qryInsertUserRef = qryInsertUserRef;

exports.qryInsertUser = function qryInsertUser(dc) {
  return executeQuery(qryInsertUserRef(dc));
};
