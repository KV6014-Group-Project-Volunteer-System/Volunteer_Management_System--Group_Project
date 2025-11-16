import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface QryAddUserData {
  users_insert: Users_Key;
}

export interface QryAddUserVariables {
  userid: string;
  email: string;
}

export interface QryUsersData {
  userss: ({
    userid: string;
    email: string;
    name?: string | null;
  } & Users_Key)[];
}

export interface Users_Key {
  userid: string;
  __typename?: 'Users_Key';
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

