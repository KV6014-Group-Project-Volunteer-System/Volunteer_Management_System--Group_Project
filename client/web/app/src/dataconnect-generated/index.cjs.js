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

const mtrDeleteEventUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrDeleteEventUser', inputVars);
}
mtrDeleteEventUserRef.operationName = 'mtrDeleteEventUser';
exports.mtrDeleteEventUserRef = mtrDeleteEventUserRef;

exports.mtrDeleteEventUser = function mtrDeleteEventUser(dcOrVars, vars) {
  return executeMutation(mtrDeleteEventUserRef(dcOrVars, vars));
};

const mtrDeleteUserOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrDeleteUserOrganisation', inputVars);
}
mtrDeleteUserOrganisationRef.operationName = 'mtrDeleteUserOrganisation';
exports.mtrDeleteUserOrganisationRef = mtrDeleteUserOrganisationRef;

exports.mtrDeleteUserOrganisation = function mtrDeleteUserOrganisation(dcOrVars, vars) {
  return executeMutation(mtrDeleteUserOrganisationRef(dcOrVars, vars));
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

const mtrAddUserToEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrAddUserToEvent', inputVars);
}
mtrAddUserToEventRef.operationName = 'mtrAddUserToEvent';
exports.mtrAddUserToEventRef = mtrAddUserToEventRef;

exports.mtrAddUserToEvent = function mtrAddUserToEvent(dcOrVars, vars) {
  return executeMutation(mtrAddUserToEventRef(dcOrVars, vars));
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

const qryOrganisationEventsFutureRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationEventsFuture', inputVars);
}
qryOrganisationEventsFutureRef.operationName = 'qryOrganisationEventsFuture';
exports.qryOrganisationEventsFutureRef = qryOrganisationEventsFutureRef;

exports.qryOrganisationEventsFuture = function qryOrganisationEventsFuture(dcOrVars, vars) {
  return executeQuery(qryOrganisationEventsFutureRef(dcOrVars, vars));
};

const qryOrganisationEventsPastRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationEventsPast', inputVars);
}
qryOrganisationEventsPastRef.operationName = 'qryOrganisationEventsPast';
exports.qryOrganisationEventsPastRef = qryOrganisationEventsPastRef;

exports.qryOrganisationEventsPast = function qryOrganisationEventsPast(dcOrVars, vars) {
  return executeQuery(qryOrganisationEventsPastRef(dcOrVars, vars));
};

const qryUserOrganisationRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisation');
}
qryUserOrganisationRef.operationName = 'qryUserOrganisation';
exports.qryUserOrganisationRef = qryUserOrganisationRef;

exports.qryUserOrganisation = function qryUserOrganisation(dc) {
  return executeQuery(qryUserOrganisationRef(dc));
};

const retiredqryUserOrganisationMembershipRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'RetiredqryUserOrganisationMembership', inputVars);
}
retiredqryUserOrganisationMembershipRef.operationName = 'RetiredqryUserOrganisationMembership';
exports.retiredqryUserOrganisationMembershipRef = retiredqryUserOrganisationMembershipRef;

exports.retiredqryUserOrganisationMembership = function retiredqryUserOrganisationMembership(dcOrVars, vars) {
  return executeQuery(retiredqryUserOrganisationMembershipRef(dcOrVars, vars));
};

const qryUserOrganisationEventsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationEvents');
}
qryUserOrganisationEventsRef.operationName = 'qryUserOrganisationEvents';
exports.qryUserOrganisationEventsRef = qryUserOrganisationEventsRef;

exports.qryUserOrganisationEvents = function qryUserOrganisationEvents(dc) {
  return executeQuery(qryUserOrganisationEventsRef(dc));
};

const qryUserOrganisationAndEventsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationAndEvents');
}
qryUserOrganisationAndEventsRef.operationName = 'qryUserOrganisationAndEvents';
exports.qryUserOrganisationAndEventsRef = qryUserOrganisationAndEventsRef;

exports.qryUserOrganisationAndEvents = function qryUserOrganisationAndEvents(dc) {
  return executeQuery(qryUserOrganisationAndEventsRef(dc));
};

const qryEventDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryEventDetails', inputVars);
}
qryEventDetailsRef.operationName = 'qryEventDetails';
exports.qryEventDetailsRef = qryEventDetailsRef;

exports.qryEventDetails = function qryEventDetails(dcOrVars, vars) {
  return executeQuery(qryEventDetailsRef(dcOrVars, vars));
};

const qryUsersOnEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUsersOnEvent', inputVars);
}
qryUsersOnEventRef.operationName = 'qryUsersOnEvent';
exports.qryUsersOnEventRef = qryUsersOnEventRef;

exports.qryUsersOnEvent = function qryUsersOnEvent(dcOrVars, vars) {
  return executeQuery(qryUsersOnEventRef(dcOrVars, vars));
};

const qryUserEventsCountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserEventsCount', inputVars);
}
qryUserEventsCountRef.operationName = 'qryUserEventsCount';
exports.qryUserEventsCountRef = qryUserEventsCountRef;

exports.qryUserEventsCount = function qryUserEventsCount(dcOrVars, vars) {
  return executeQuery(qryUserEventsCountRef(dcOrVars, vars));
};

const qryUserOrganisationDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationDetails', inputVars);
}
qryUserOrganisationDetailsRef.operationName = 'qryUserOrganisationDetails';
exports.qryUserOrganisationDetailsRef = qryUserOrganisationDetailsRef;

exports.qryUserOrganisationDetails = function qryUserOrganisationDetails(dcOrVars, vars) {
  return executeQuery(qryUserOrganisationDetailsRef(dcOrVars, vars));
};
