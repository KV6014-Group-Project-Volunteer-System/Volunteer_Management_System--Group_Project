import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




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

export interface tblOrganisation_Key {
  organisationID: UUIDString;
  __typename?: 'tblOrganisation_Key';
}

export interface tblUser_Key {
  userID: string;
  __typename?: 'tblUser_Key';
}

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

