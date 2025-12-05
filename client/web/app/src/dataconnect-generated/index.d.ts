import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddOrganisationEventData {
  Event_insert: tblEvent_Key;
}

export interface AddOrganisationEventVariables {
  title: string;
  type: string;
  startTime: TimestampString;
  endTime: TimestampString;
  description: string;
  locationAddress: string;
  organisationID?: UUIDString | null;
}

export interface GetOrganisationsForUserData {
  tblUsers: ({
    email: string;
    dateCreated: TimestampString;
    UserOrganisations_on_userID: ({
      preferredWeeklyHours: number;
      organisationID: {
        name: string;
        type: string;
        dateCreated: TimestampString;
      };
    })[];
  })[];
}

export interface GetOrganisationsForUserVariables {
  userID: string;
}

export interface ListOrganisationsAndUsersData {
  UserOrganisations: ({
    organisationID: {
      name: string;
      type: string;
    };
      userID: {
        dateCreated: TimestampString;
      };
  })[];
}

export interface MtrAddUserOrganisationData {
  UserOrganisation_insert: tblUserOrganisation_Key;
}

export interface MtrAddUserOrganisationVariables {
  organisationID?: UUIDString | null;
  preferredWeeklyHours?: number | null;
  preferredWeeklyDays: string;
}

export interface QryAddOrganisationData {
  Organisation_insert: tblOrganisation_Key;
}

export interface QryAddOrganisationVariables {
  name: string;
  type: string;
  description: string;
}

export interface QryAddUserData {
  tblUser_insert: tblUser_Key;
}

export interface QryAddUserVariables {
  userID: string;
  email: string;
}

export interface QryDeleteAllUsersData {
  tblUser_deleteMany: number;
}

export interface QryDeleteEventsData {
  Event_deleteMany: number;
}

export interface QryDeleteUserOrganisationsData {
  UserOrganisation_deleteMany: number;
}

export interface QryEditUserDetailsData {
  tblUser_update?: tblUser_Key | null;
}

export interface QryEditUserDetailsVariables {
  firstname: string;
  surname: string;
  dateOfBirth: DateString;
  postcode: string;
  cityResidence: string;
  phoneNumber: string;
  qualifications: string;
  weeklyHourPreference: number;
}

export interface QryOrganisationDetailsData {
  Organisation?: {
    organisationID: UUIDString;
    dateCreated: TimestampString;
    description: string;
    name: string;
    type: string;
  } & tblOrganisation_Key;
}

export interface QryOrganisationDetailsVariables {
  organisationID: UUIDString;
}

export interface QryOrganisationEventsData {
  Events: ({
    eventID: UUIDString;
    title: string;
    type: string;
    startTime: TimestampString;
    endTime: TimestampString;
    description: string;
    locationAddress: string;
  } & tblEvent_Key)[];
}

export interface QryOrganisationEventsVariables {
  organisationID?: UUIDString | null;
}

export interface QryOrganisationsData {
  Organisations: ({
    organisationID: UUIDString;
    name: string;
    type: string;
    description: string;
    dateCreated: TimestampString;
  } & tblOrganisation_Key)[];
}

export interface QryUserDetailsData {
  tblUser?: {
    userID: string;
    cityResidence?: string | null;
    dateOfBirth?: DateString | null;
    email: string;
    firstname?: string | null;
    phoneNumber?: string | null;
    postcode?: string | null;
    qualifications?: string | null;
    surname?: string | null;
    weeklyHourPreference?: number | null;
  } & tblUser_Key;
}

export interface QryUserOrganisationData {
  tblUsers: ({
    email: string;
    dateCreated: TimestampString;
    UserOrganisations_on_userID: ({
      preferredWeeklyHours: number;
      organisationID: {
        name: string;
        type: string;
        dateCreated: TimestampString;
      };
    })[];
  })[];
}

export interface QryUserOrganisationMembershipData {
  UserOrganisations: ({
    userID: {
      userID: string;
      email: string;
    } & tblUser_Key;
      organisationID: {
        organisationID: UUIDString;
        name: string;
      } & tblOrganisation_Key;
        preferredWeeklyHours: number;
        preferredWeeklyDays: string;
  })[];
}

export interface QryUserOrganisationMembershipVariables {
  organisationID: UUIDString;
}

export interface QryUserOrganisationVariables {
  userID: string;
}

export interface QryUserOrganisationsData {
  UserOrganisations: ({
    preferredWeeklyDays: string;
  })[];
}

export interface QryUsersData {
  tblUsers: ({
    userID: string;
    email: string;
    firstname?: string | null;
    surname?: string | null;
    dateOfBirth?: DateString | null;
    postcode?: string | null;
    cityResidence?: string | null;
    phoneNumber?: string | null;
    qualifications?: string | null;
    weeklyHourPreference?: number | null;
    dateCreated: TimestampString;
  } & tblUser_Key)[];
}

export interface tblEvent_Key {
  eventID: UUIDString;
  __typename?: 'tblEvent_Key';
}

export interface tblOrganisation_Key {
  organisationID: UUIDString;
  __typename?: 'tblOrganisation_Key';
}

export interface tblUserOrganisation_Key {
  userIDUserId: string;
  organisationIDOrganisationId: UUIDString;
  __typename?: 'tblUserOrganisation_Key';
}

export interface tblUser_Key {
  userID: string;
  __typename?: 'tblUser_Key';
}

interface QryAddUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryAddUserVariables): MutationRef<QryAddUserData, QryAddUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryAddUserVariables): MutationRef<QryAddUserData, QryAddUserVariables>;
  operationName: string;
}
export const qryAddUserRef: QryAddUserRef;

export function qryAddUser(vars: QryAddUserVariables): MutationPromise<QryAddUserData, QryAddUserVariables>;
export function qryAddUser(dc: DataConnect, vars: QryAddUserVariables): MutationPromise<QryAddUserData, QryAddUserVariables>;

interface QryEditUserDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryEditUserDetailsVariables): MutationRef<QryEditUserDetailsData, QryEditUserDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryEditUserDetailsVariables): MutationRef<QryEditUserDetailsData, QryEditUserDetailsVariables>;
  operationName: string;
}
export const qryEditUserDetailsRef: QryEditUserDetailsRef;

export function qryEditUserDetails(vars: QryEditUserDetailsVariables): MutationPromise<QryEditUserDetailsData, QryEditUserDetailsVariables>;
export function qryEditUserDetails(dc: DataConnect, vars: QryEditUserDetailsVariables): MutationPromise<QryEditUserDetailsData, QryEditUserDetailsVariables>;

interface QryDeleteAllUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteAllUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<QryDeleteAllUsersData, undefined>;
  operationName: string;
}
export const qryDeleteAllUsersRef: QryDeleteAllUsersRef;

export function qryDeleteAllUsers(): MutationPromise<QryDeleteAllUsersData, undefined>;
export function qryDeleteAllUsers(dc: DataConnect): MutationPromise<QryDeleteAllUsersData, undefined>;

interface QryDeleteEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteEventsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<QryDeleteEventsData, undefined>;
  operationName: string;
}
export const qryDeleteEventsRef: QryDeleteEventsRef;

export function qryDeleteEvents(): MutationPromise<QryDeleteEventsData, undefined>;
export function qryDeleteEvents(dc: DataConnect): MutationPromise<QryDeleteEventsData, undefined>;

interface QryDeleteUserOrganisationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteUserOrganisationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<QryDeleteUserOrganisationsData, undefined>;
  operationName: string;
}
export const qryDeleteUserOrganisationsRef: QryDeleteUserOrganisationsRef;

export function qryDeleteUserOrganisations(): MutationPromise<QryDeleteUserOrganisationsData, undefined>;
export function qryDeleteUserOrganisations(dc: DataConnect): MutationPromise<QryDeleteUserOrganisationsData, undefined>;

interface QryAddOrganisationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryAddOrganisationVariables): MutationRef<QryAddOrganisationData, QryAddOrganisationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryAddOrganisationVariables): MutationRef<QryAddOrganisationData, QryAddOrganisationVariables>;
  operationName: string;
}
export const qryAddOrganisationRef: QryAddOrganisationRef;

export function qryAddOrganisation(vars: QryAddOrganisationVariables): MutationPromise<QryAddOrganisationData, QryAddOrganisationVariables>;
export function qryAddOrganisation(dc: DataConnect, vars: QryAddOrganisationVariables): MutationPromise<QryAddOrganisationData, QryAddOrganisationVariables>;

interface AddOrganisationEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddOrganisationEventVariables): MutationRef<AddOrganisationEventData, AddOrganisationEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddOrganisationEventVariables): MutationRef<AddOrganisationEventData, AddOrganisationEventVariables>;
  operationName: string;
}
export const addOrganisationEventRef: AddOrganisationEventRef;

export function addOrganisationEvent(vars: AddOrganisationEventVariables): MutationPromise<AddOrganisationEventData, AddOrganisationEventVariables>;
export function addOrganisationEvent(dc: DataConnect, vars: AddOrganisationEventVariables): MutationPromise<AddOrganisationEventData, AddOrganisationEventVariables>;

interface MtrAddUserOrganisationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrAddUserOrganisationVariables): MutationRef<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MtrAddUserOrganisationVariables): MutationRef<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
  operationName: string;
}
export const mtrAddUserOrganisationRef: MtrAddUserOrganisationRef;

export function mtrAddUserOrganisation(vars: MtrAddUserOrganisationVariables): MutationPromise<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
export function mtrAddUserOrganisation(dc: DataConnect, vars: MtrAddUserOrganisationVariables): MutationPromise<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;

interface QryUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryUsersData, undefined>;
  operationName: string;
}
export const qryUsersRef: QryUsersRef;

export function qryUsers(): QueryPromise<QryUsersData, undefined>;
export function qryUsers(dc: DataConnect): QueryPromise<QryUsersData, undefined>;

interface QryUserDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserDetailsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryUserDetailsData, undefined>;
  operationName: string;
}
export const qryUserDetailsRef: QryUserDetailsRef;

export function qryUserDetails(): QueryPromise<QryUserDetailsData, undefined>;
export function qryUserDetails(dc: DataConnect): QueryPromise<QryUserDetailsData, undefined>;

interface QryOrganisationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryOrganisationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryOrganisationsData, undefined>;
  operationName: string;
}
export const qryOrganisationsRef: QryOrganisationsRef;

export function qryOrganisations(): QueryPromise<QryOrganisationsData, undefined>;
export function qryOrganisations(dc: DataConnect): QueryPromise<QryOrganisationsData, undefined>;

interface QryOrganisationDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationDetailsVariables): QueryRef<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryOrganisationDetailsVariables): QueryRef<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
  operationName: string;
}
export const qryOrganisationDetailsRef: QryOrganisationDetailsRef;

export function qryOrganisationDetails(vars: QryOrganisationDetailsVariables): QueryPromise<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
export function qryOrganisationDetails(dc: DataConnect, vars: QryOrganisationDetailsVariables): QueryPromise<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;

interface QryOrganisationEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: QryOrganisationEventsVariables): QueryRef<QryOrganisationEventsData, QryOrganisationEventsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: QryOrganisationEventsVariables): QueryRef<QryOrganisationEventsData, QryOrganisationEventsVariables>;
  operationName: string;
}
export const qryOrganisationEventsRef: QryOrganisationEventsRef;

export function qryOrganisationEvents(vars?: QryOrganisationEventsVariables): QueryPromise<QryOrganisationEventsData, QryOrganisationEventsVariables>;
export function qryOrganisationEvents(dc: DataConnect, vars?: QryOrganisationEventsVariables): QueryPromise<QryOrganisationEventsData, QryOrganisationEventsVariables>;

interface GetOrganisationsForUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganisationsForUserVariables): QueryRef<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrganisationsForUserVariables): QueryRef<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;
  operationName: string;
}
export const getOrganisationsForUserRef: GetOrganisationsForUserRef;

export function getOrganisationsForUser(vars: GetOrganisationsForUserVariables): QueryPromise<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;
export function getOrganisationsForUser(dc: DataConnect, vars: GetOrganisationsForUserVariables): QueryPromise<GetOrganisationsForUserData, GetOrganisationsForUserVariables>;

interface QryUserOrganisationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserOrganisationVariables): QueryRef<QryUserOrganisationData, QryUserOrganisationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryUserOrganisationVariables): QueryRef<QryUserOrganisationData, QryUserOrganisationVariables>;
  operationName: string;
}
export const qryUserOrganisationRef: QryUserOrganisationRef;

export function qryUserOrganisation(vars: QryUserOrganisationVariables): QueryPromise<QryUserOrganisationData, QryUserOrganisationVariables>;
export function qryUserOrganisation(dc: DataConnect, vars: QryUserOrganisationVariables): QueryPromise<QryUserOrganisationData, QryUserOrganisationVariables>;

interface QryUserOrganisationsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryUserOrganisationsData, undefined>;
  operationName: string;
}
export const qryUserOrganisationsRef: QryUserOrganisationsRef;

export function qryUserOrganisations(): QueryPromise<QryUserOrganisationsData, undefined>;
export function qryUserOrganisations(dc: DataConnect): QueryPromise<QryUserOrganisationsData, undefined>;

interface QryUserOrganisationMembershipRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserOrganisationMembershipVariables): QueryRef<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryUserOrganisationMembershipVariables): QueryRef<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;
  operationName: string;
}
export const qryUserOrganisationMembershipRef: QryUserOrganisationMembershipRef;

export function qryUserOrganisationMembership(vars: QryUserOrganisationMembershipVariables): QueryPromise<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;
export function qryUserOrganisationMembership(dc: DataConnect, vars: QryUserOrganisationMembershipVariables): QueryPromise<QryUserOrganisationMembershipData, QryUserOrganisationMembershipVariables>;

interface ListOrganisationsAndUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListOrganisationsAndUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListOrganisationsAndUsersData, undefined>;
  operationName: string;
}
export const listOrganisationsAndUsersRef: ListOrganisationsAndUsersRef;

export function listOrganisationsAndUsers(): QueryPromise<ListOrganisationsAndUsersData, undefined>;
export function listOrganisationsAndUsers(dc: DataConnect): QueryPromise<ListOrganisationsAndUsersData, undefined>;

