import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'user-connector',
  service: 'volunteer-management-sys-36160-service',
  location: 'europe-west2'
};

export const qryAddUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryAddUser', inputVars);
}
qryAddUserRef.operationName = 'qryAddUser';

export function qryAddUser(dcOrVars, vars) {
  return executeMutation(qryAddUserRef(dcOrVars, vars));
}

export const qryEditUserDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryEditUserDetails', inputVars);
}
qryEditUserDetailsRef.operationName = 'qryEditUserDetails';

export function qryEditUserDetails(dcOrVars, vars) {
  return executeMutation(qryEditUserDetailsRef(dcOrVars, vars));
}

export const qryDeleteAllUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryDeleteAllUsers');
}
qryDeleteAllUsersRef.operationName = 'qryDeleteAllUsers';

export function qryDeleteAllUsers(dc) {
  return executeMutation(qryDeleteAllUsersRef(dc));
}

export const qryDeleteEventsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryDeleteEvents');
}
qryDeleteEventsRef.operationName = 'qryDeleteEvents';

export function qryDeleteEvents(dc) {
  return executeMutation(qryDeleteEventsRef(dc));
}

export const qryDeleteUserOrganisationsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryDeleteUserOrganisations');
}
qryDeleteUserOrganisationsRef.operationName = 'qryDeleteUserOrganisations';

export function qryDeleteUserOrganisations(dc) {
  return executeMutation(qryDeleteUserOrganisationsRef(dc));
}

export const qryAddOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'qryAddOrganisation', inputVars);
}
qryAddOrganisationRef.operationName = 'qryAddOrganisation';

export function qryAddOrganisation(dcOrVars, vars) {
  return executeMutation(qryAddOrganisationRef(dcOrVars, vars));
}

export const addOrganisationEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddOrganisationEvent', inputVars);
}
addOrganisationEventRef.operationName = 'AddOrganisationEvent';

export function addOrganisationEvent(dcOrVars, vars) {
  return executeMutation(addOrganisationEventRef(dcOrVars, vars));
}

export const mtrAddUserOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrAddUserOrganisation', inputVars);
}
mtrAddUserOrganisationRef.operationName = 'mtrAddUserOrganisation';

export function mtrAddUserOrganisation(dcOrVars, vars) {
  return executeMutation(mtrAddUserOrganisationRef(dcOrVars, vars));
}

export const qryUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUsers');
}
qryUsersRef.operationName = 'qryUsers';

export function qryUsers(dc) {
  return executeQuery(qryUsersRef(dc));
}

export const qryUserDetailsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserDetails');
}
qryUserDetailsRef.operationName = 'qryUserDetails';

export function qryUserDetails(dc) {
  return executeQuery(qryUserDetailsRef(dc));
}

export const qryOrganisationsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisations');
}
qryOrganisationsRef.operationName = 'qryOrganisations';

export function qryOrganisations(dc) {
  return executeQuery(qryOrganisationsRef(dc));
}

export const qryOrganisationDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationDetails', inputVars);
}
qryOrganisationDetailsRef.operationName = 'qryOrganisationDetails';

export function qryOrganisationDetails(dcOrVars, vars) {
  return executeQuery(qryOrganisationDetailsRef(dcOrVars, vars));
}

export const qryOrganisationEventsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationEvents', inputVars);
}
qryOrganisationEventsRef.operationName = 'qryOrganisationEvents';

export function qryOrganisationEvents(dcOrVars, vars) {
  return executeQuery(qryOrganisationEventsRef(dcOrVars, vars));
}

export const getOrganisationsForUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetOrganisationsForUser', inputVars);
}
getOrganisationsForUserRef.operationName = 'GetOrganisationsForUser';

export function getOrganisationsForUser(dcOrVars, vars) {
  return executeQuery(getOrganisationsForUserRef(dcOrVars, vars));
}

export const qryUserOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisation', inputVars);
}
qryUserOrganisationRef.operationName = 'qryUserOrganisation';

export function qryUserOrganisation(dcOrVars, vars) {
  return executeQuery(qryUserOrganisationRef(dcOrVars, vars));
}

export const qryUserOrganisationsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisations');
}
qryUserOrganisationsRef.operationName = 'qryUserOrganisations';

export function qryUserOrganisations(dc) {
  return executeQuery(qryUserOrganisationsRef(dc));
}

export const qryUserOrganisationMembershipRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationMembership', inputVars);
}
qryUserOrganisationMembershipRef.operationName = 'qryUserOrganisationMembership';

export function qryUserOrganisationMembership(dcOrVars, vars) {
  return executeQuery(qryUserOrganisationMembershipRef(dcOrVars, vars));
}

export const listOrganisationsAndUsersRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListOrganisationsAndUsers');
}
listOrganisationsAndUsersRef.operationName = 'ListOrganisationsAndUsers';

export function listOrganisationsAndUsers(dc) {
  return executeQuery(listOrganisationsAndUsersRef(dc));
}

