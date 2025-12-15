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

export const mtrDeleteEventUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrDeleteEventUser', inputVars);
}
mtrDeleteEventUserRef.operationName = 'mtrDeleteEventUser';

export function mtrDeleteEventUser(dcOrVars, vars) {
  return executeMutation(mtrDeleteEventUserRef(dcOrVars, vars));
}

export const mtrDeleteUserOrganisationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrDeleteUserOrganisation', inputVars);
}
mtrDeleteUserOrganisationRef.operationName = 'mtrDeleteUserOrganisation';

export function mtrDeleteUserOrganisation(dcOrVars, vars) {
  return executeMutation(mtrDeleteUserOrganisationRef(dcOrVars, vars));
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

export const mtrAddUserToEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'mtrAddUserToEvent', inputVars);
}
mtrAddUserToEventRef.operationName = 'mtrAddUserToEvent';

export function mtrAddUserToEvent(dcOrVars, vars) {
  return executeMutation(mtrAddUserToEventRef(dcOrVars, vars));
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

export const qryOrganisationEventsFutureRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationEventsFuture', inputVars);
}
qryOrganisationEventsFutureRef.operationName = 'qryOrganisationEventsFuture';

export function qryOrganisationEventsFuture(dcOrVars, vars) {
  return executeQuery(qryOrganisationEventsFutureRef(dcOrVars, vars));
}

export const qryOrganisationEventsPastRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryOrganisationEventsPast', inputVars);
}
qryOrganisationEventsPastRef.operationName = 'qryOrganisationEventsPast';

export function qryOrganisationEventsPast(dcOrVars, vars) {
  return executeQuery(qryOrganisationEventsPastRef(dcOrVars, vars));
}

export const qryUserOrganisationRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisation');
}
qryUserOrganisationRef.operationName = 'qryUserOrganisation';

export function qryUserOrganisation(dc) {
  return executeQuery(qryUserOrganisationRef(dc));
}

export const retiredqryUserOrganisationMembershipRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'RetiredqryUserOrganisationMembership', inputVars);
}
retiredqryUserOrganisationMembershipRef.operationName = 'RetiredqryUserOrganisationMembership';

export function retiredqryUserOrganisationMembership(dcOrVars, vars) {
  return executeQuery(retiredqryUserOrganisationMembershipRef(dcOrVars, vars));
}

export const qryUserOrganisationEventsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationEvents');
}
qryUserOrganisationEventsRef.operationName = 'qryUserOrganisationEvents';

export function qryUserOrganisationEvents(dc) {
  return executeQuery(qryUserOrganisationEventsRef(dc));
}

export const qryUserOrganisationAndEventsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationAndEvents');
}
qryUserOrganisationAndEventsRef.operationName = 'qryUserOrganisationAndEvents';

export function qryUserOrganisationAndEvents(dc) {
  return executeQuery(qryUserOrganisationAndEventsRef(dc));
}

export const qryEventDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryEventDetails', inputVars);
}
qryEventDetailsRef.operationName = 'qryEventDetails';

export function qryEventDetails(dcOrVars, vars) {
  return executeQuery(qryEventDetailsRef(dcOrVars, vars));
}

export const qryUsersOnEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUsersOnEvent', inputVars);
}
qryUsersOnEventRef.operationName = 'qryUsersOnEvent';

export function qryUsersOnEvent(dcOrVars, vars) {
  return executeQuery(qryUsersOnEventRef(dcOrVars, vars));
}

export const qryUserEventsCountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserEventsCount', inputVars);
}
qryUserEventsCountRef.operationName = 'qryUserEventsCount';

export function qryUserEventsCount(dcOrVars, vars) {
  return executeQuery(qryUserEventsCountRef(dcOrVars, vars));
}

export const qryUserOrganisationDetailsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'qryUserOrganisationDetails', inputVars);
}
qryUserOrganisationDetailsRef.operationName = 'qryUserOrganisationDetails';

export function qryUserOrganisationDetails(dcOrVars, vars) {
  return executeQuery(qryUserOrganisationDetailsRef(dcOrVars, vars));
}

