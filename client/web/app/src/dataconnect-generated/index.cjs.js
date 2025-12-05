const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'user-connector',
  service: 'volunteer-management-sys-36160-service',
  location: 'europe-west2'
};
exports.connectorConfig = connectorConfig;

const qryAddUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryAddUser', inputVars);
}
qryAddUserRef.operationName = 'qryAddUser';
exports.qryAddUserRef = qryAddUserRef;

exports.qryAddUser = function qryAddUser(dcOrVars, vars) {
  return executeMutation(qryAddUserRef(dcOrVars, vars));
};

const qryEditUserDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryEditUserDetails', inputVars);
}
qryEditUserDetailsRef.operationName = 'qryEditUserDetails';
exports.qryEditUserDetailsRef = qryEditUserDetailsRef;

exports.qryEditUserDetails = function qryEditUserDetails(dcOrVars, vars) {
  return executeMutation(qryEditUserDetailsRef(dcOrVars, vars));
};

const qryDeleteAllUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryDeleteAllUsers');
}
qryDeleteAllUsersRef.operationName = 'qryDeleteAllUsers';
exports.qryDeleteAllUsersRef = qryDeleteAllUsersRef;

exports.qryDeleteAllUsers = function qryDeleteAllUsers(dc) {
  return executeMutation(qryDeleteAllUsersRef(dc));
};

const qryDeleteEventsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryDeleteEvents');
}
qryDeleteEventsRef.operationName = 'qryDeleteEvents';
exports.qryDeleteEventsRef = qryDeleteEventsRef;

exports.qryDeleteEvents = function qryDeleteEvents(dc) {
  return executeMutation(qryDeleteEventsRef(dc));
};

const qryDeleteUserOrganisationsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryDeleteUserOrganisations');
}
qryDeleteUserOrganisationsRef.operationName = 'qryDeleteUserOrganisations';
exports.qryDeleteUserOrganisationsRef = qryDeleteUserOrganisationsRef;

exports.qryDeleteUserOrganisations = function qryDeleteUserOrganisations(dc) {
  return executeMutation(qryDeleteUserOrganisationsRef(dc));
};

const qryAddOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryAddOrganisation', inputVars);
}
qryAddOrganisationRef.operationName = 'qryAddOrganisation';
exports.qryAddOrganisationRef = qryAddOrganisationRef;

exports.qryAddOrganisation = function qryAddOrganisation(dcOrVars, vars) {
  return executeMutation(qryAddOrganisationRef(dcOrVars, vars));
};

const addOrganisationEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddOrganisationEvent', inputVars);
}
addOrganisationEventRef.operationName = 'AddOrganisationEvent';
exports.addOrganisationEventRef = addOrganisationEventRef;

exports.addOrganisationEvent = function addOrganisationEvent(dcOrVars, vars) {
  return executeMutation(addOrganisationEventRef(dcOrVars, vars));
};

const mtrAddUserOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrAddUserOrganisation', inputVars);
}
mtrAddUserOrganisationRef.operationName = 'mtrAddUserOrganisation';
exports.mtrAddUserOrganisationRef = mtrAddUserOrganisationRef;

exports.mtrAddUserOrganisation = function mtrAddUserOrganisation(dcOrVars, vars) {
  return executeMutation(mtrAddUserOrganisationRef(dcOrVars, vars));
};

const qryUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUsers');
}
qryUsersRef.operationName = 'qryUsers';
exports.qryUsersRef = qryUsersRef;

exports.qryUsers = function qryUsers(dc) {
  return executeQuery(qryUsersRef(dc));
};

const qryUserDetailsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserDetails');
}
qryUserDetailsRef.operationName = 'qryUserDetails';
exports.qryUserDetailsRef = qryUserDetailsRef;

exports.qryUserDetails = function qryUserDetails(dc) {
  return executeQuery(qryUserDetailsRef(dc));
};

const qryOrganisationsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisations');
}
qryOrganisationsRef.operationName = 'qryOrganisations';
exports.qryOrganisationsRef = qryOrganisationsRef;

exports.qryOrganisations = function qryOrganisations(dc) {
  return executeQuery(qryOrganisationsRef(dc));
};

const qryOrganisationDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationDetails', inputVars);
}
qryOrganisationDetailsRef.operationName = 'qryOrganisationDetails';
exports.qryOrganisationDetailsRef = qryOrganisationDetailsRef;

exports.qryOrganisationDetails = function qryOrganisationDetails(dcOrVars, vars) {
  return executeQuery(qryOrganisationDetailsRef(dcOrVars, vars));
};

const qryOrganisationEventsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationEvents', inputVars);
}
qryOrganisationEventsRef.operationName = 'qryOrganisationEvents';
exports.qryOrganisationEventsRef = qryOrganisationEventsRef;

exports.qryOrganisationEvents = function qryOrganisationEvents(dcOrVars, vars) {
  return executeQuery(qryOrganisationEventsRef(dcOrVars, vars));
};

const getOrganisationsForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetOrganisationsForUser', inputVars);
}
getOrganisationsForUserRef.operationName = 'GetOrganisationsForUser';
exports.getOrganisationsForUserRef = getOrganisationsForUserRef;

exports.getOrganisationsForUser = function getOrganisationsForUser(dcOrVars, vars) {
  return executeQuery(getOrganisationsForUserRef(dcOrVars, vars));
};

const qryUserOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisation', inputVars);
}
qryUserOrganisationRef.operationName = 'qryUserOrganisation';
exports.qryUserOrganisationRef = qryUserOrganisationRef;

exports.qryUserOrganisation = function qryUserOrganisation(dcOrVars, vars) {
  return executeQuery(qryUserOrganisationRef(dcOrVars, vars));
};

const qryUserOrganisationsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisations');
}
qryUserOrganisationsRef.operationName = 'qryUserOrganisations';
exports.qryUserOrganisationsRef = qryUserOrganisationsRef;

exports.qryUserOrganisations = function qryUserOrganisations(dc) {
  return executeQuery(qryUserOrganisationsRef(dc));
};

const qryUserOrganisationMembershipRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationMembership', inputVars);
}
qryUserOrganisationMembershipRef.operationName = 'qryUserOrganisationMembership';
exports.qryUserOrganisationMembershipRef = qryUserOrganisationMembershipRef;

exports.qryUserOrganisationMembership = function qryUserOrganisationMembership(dcOrVars, vars) {
  return executeQuery(qryUserOrganisationMembershipRef(dcOrVars, vars));
};

const listOrganisationsAndUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListOrganisationsAndUsers');
}
listOrganisationsAndUsersRef.operationName = 'ListOrganisationsAndUsers';
exports.listOrganisationsAndUsersRef = listOrganisationsAndUsersRef;

exports.listOrganisationsAndUsers = function listOrganisationsAndUsers(dc) {
  return executeQuery(listOrganisationsAndUsersRef(dc));
};
