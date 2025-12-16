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
  volunteersNeeded: number;
  organisationID: UUIDString;
}

export interface MtrAddUserOrganisationData {
  UserOrganisation_insert: tblUserOrganisation_Key;
}

export interface MtrAddUserOrganisationVariables {
  organisationID: UUIDString;
  preferredWeeklyHours: number;
  preferredWeeklyDays: string;
}

export interface MtrAddUserToEventData {
  EventUser_insert: tblEventUser_Key;
}

export interface MtrAddUserToEventVariables {
  eventID: UUIDString;
  volunteerType: string;
  hoursWorked?: number | null;
}

export interface MtrDeleteEventUserData {
  EventUser_delete?: tblEventUser_Key | null;
}

export interface MtrDeleteEventUserVariables {
  eventID: UUIDString;
}

export interface MtrDeleteUserOrganisationData {
  Organisation_delete?: tblOrganisation_Key | null;
}

export interface MtrDeleteUserOrganisationVariables {
  organisationID: UUIDString;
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

export interface QryEventDetailsData {
  Event?: {
    eventID: UUIDString;
    title: string;
    type: string;
    startTime: TimestampString;
    endTime: TimestampString;
    description: string;
    locationAddress: string;
    volunteersNeeded?: number | null;
    organisationID: {
      organisationID: UUIDString;
      name: string;
    } & tblOrganisation_Key;
  } & tblEvent_Key;
}

export interface QryEventDetailsVariables {
  eventID: UUIDString;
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

export interface QryOrganisationEventsFutureData {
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

export interface QryOrganisationEventsFutureVariables {
  organisationID: UUIDString;
}

export interface QryOrganisationEventsPastData {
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

export interface QryOrganisationEventsPastVariables {
  organisationID: UUIDString;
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
    UserOrganisations_on_userID: ({
      preferredWeeklyHours_sum?: number | null;
    })[];
  } & tblUser_Key;
}

export interface QryUserEventsCountData {
  EventUsers: ({
    _count: number;
  })[];
}

export interface QryUserEventsCountVariables {
  userID: string;
}

export interface QryUserOrganisationAndEventsData {
  tblUsers: ({
    userID: string;
    EventUsers_on_userID: ({
      hoursWorked?: number | null;
      eventID: {
        eventID: UUIDString;
        title: string;
        startTime: TimestampString;
      } & tblEvent_Key;
    })[];
      UserOrganisations_on_userID: ({
        preferredWeeklyHours: number;
        preferredWeeklyDays: string;
        organisationID: {
          name: string;
        };
      })[];
  } & tblUser_Key)[];
}

export interface QryUserOrganisationData {
  tblUsers: ({
    email: string;
    dateCreated: TimestampString;
    UserOrganisations_on_userID: ({
      preferredWeeklyHours: number;
      preferredWeeklyDays: string;
      organisationID: {
        name: string;
        type: string;
        dateCreated: TimestampString;
      };
    })[];
  })[];
}

export interface QryUserOrganisationDetailsData {
  EventUsers: ({
    hoursWorked_sum?: number | null;
  })[];
    UserOrganisation?: {
      preferredWeeklyHours: number;
      preferredWeeklyDays: string;
      organisationID: {
        organisationID: UUIDString;
        name: string;
      } & tblOrganisation_Key;
        userID: {
          userID: string;
          email: string;
        } & tblUser_Key;
    };
}

export interface QryUserOrganisationDetailsVariables {
  organisationID: UUIDString;
}

export interface QryUserOrganisationEventsData {
  tblUsers: ({
    userID: string;
    EventUsers_on_userID: ({
      eventID: {
        eventID: UUIDString;
      } & tblEvent_Key;
    })[];
      UserOrganisations_on_userID: ({
        preferredWeeklyHours: number;
        preferredWeeklyDays: string;
        organisationID: {
          name: string;
          Events_on_organisationID: ({
            eventID: UUIDString;
            title: string;
            type: string;
            startTime: TimestampString;
            endTime: TimestampString;
            description: string;
            locationAddress: string;
          } & tblEvent_Key)[];
        };
      })[];
  } & tblUser_Key)[];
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

export interface QryUsersOnEventData {
  EventUsers: ({
    volunteerType: string;
    hoursWorked?: number | null;
    userID: {
      userID: string;
      firstname?: string | null;
      surname?: string | null;
      email: string;
      EventUsers_on_userID: ({
        _count: number;
      })[];
    } & tblUser_Key;
  })[];
}

export interface QryUsersOnEventVariables {
  eventID: UUIDString;
}

export interface RetiredqryUserOrganisationMembershipData {
  UserOrganisation?: {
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
  };
}

export interface RetiredqryUserOrganisationMembershipVariables {
  organisationID: UUIDString;
}

export interface tblEventUser_Key {
  userIDUserId: string;
  eventIDEventId: UUIDString;
  __typename?: 'tblEventUser_Key';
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

interface QryOrganisationEventsFutureRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationEventsFutureVariables): QueryRef<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryOrganisationEventsFutureVariables): QueryRef<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;
  operationName: string;
}
export const qryOrganisationEventsFutureRef: QryOrganisationEventsFutureRef;

export function qryOrganisationEventsFuture(vars: QryOrganisationEventsFutureVariables): QueryPromise<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;
export function qryOrganisationEventsFuture(dc: DataConnect, vars: QryOrganisationEventsFutureVariables): QueryPromise<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;

interface QryOrganisationEventsPastRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationEventsPastVariables): QueryRef<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryOrganisationEventsPastVariables): QueryRef<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;
  operationName: string;
}
export const qryOrganisationEventsPastRef: QryOrganisationEventsPastRef;

export function qryOrganisationEventsPast(vars: QryOrganisationEventsPastVariables): QueryPromise<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;
export function qryOrganisationEventsPast(dc: DataConnect, vars: QryOrganisationEventsPastVariables): QueryPromise<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;

interface QryUserOrganisationRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryUserOrganisationData, undefined>;
  operationName: string;
}
export const qryUserOrganisationRef: QryUserOrganisationRef;

export function qryUserOrganisation(): QueryPromise<QryUserOrganisationData, undefined>;
export function qryUserOrganisation(dc: DataConnect): QueryPromise<QryUserOrganisationData, undefined>;

interface RetiredqryUserOrganisationMembershipRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RetiredqryUserOrganisationMembershipVariables): QueryRef<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RetiredqryUserOrganisationMembershipVariables): QueryRef<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;
  operationName: string;
}
export const retiredqryUserOrganisationMembershipRef: RetiredqryUserOrganisationMembershipRef;

export function retiredqryUserOrganisationMembership(vars: RetiredqryUserOrganisationMembershipVariables): QueryPromise<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;
export function retiredqryUserOrganisationMembership(dc: DataConnect, vars: RetiredqryUserOrganisationMembershipVariables): QueryPromise<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;

interface QryUserOrganisationEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationEventsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryUserOrganisationEventsData, undefined>;
  operationName: string;
}
export const qryUserOrganisationEventsRef: QryUserOrganisationEventsRef;

export function qryUserOrganisationEvents(): QueryPromise<QryUserOrganisationEventsData, undefined>;
export function qryUserOrganisationEvents(dc: DataConnect): QueryPromise<QryUserOrganisationEventsData, undefined>;

interface QryUserOrganisationAndEventsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationAndEventsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<QryUserOrganisationAndEventsData, undefined>;
  operationName: string;
}
export const qryUserOrganisationAndEventsRef: QryUserOrganisationAndEventsRef;

export function qryUserOrganisationAndEvents(): QueryPromise<QryUserOrganisationAndEventsData, undefined>;
export function qryUserOrganisationAndEvents(dc: DataConnect): QueryPromise<QryUserOrganisationAndEventsData, undefined>;

interface QryEventDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryEventDetailsVariables): QueryRef<QryEventDetailsData, QryEventDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryEventDetailsVariables): QueryRef<QryEventDetailsData, QryEventDetailsVariables>;
  operationName: string;
}
export const qryEventDetailsRef: QryEventDetailsRef;

export function qryEventDetails(vars: QryEventDetailsVariables): QueryPromise<QryEventDetailsData, QryEventDetailsVariables>;
export function qryEventDetails(dc: DataConnect, vars: QryEventDetailsVariables): QueryPromise<QryEventDetailsData, QryEventDetailsVariables>;

interface QryUsersOnEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUsersOnEventVariables): QueryRef<QryUsersOnEventData, QryUsersOnEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryUsersOnEventVariables): QueryRef<QryUsersOnEventData, QryUsersOnEventVariables>;
  operationName: string;
}
export const qryUsersOnEventRef: QryUsersOnEventRef;

export function qryUsersOnEvent(vars: QryUsersOnEventVariables): QueryPromise<QryUsersOnEventData, QryUsersOnEventVariables>;
export function qryUsersOnEvent(dc: DataConnect, vars: QryUsersOnEventVariables): QueryPromise<QryUsersOnEventData, QryUsersOnEventVariables>;

interface QryUserEventsCountRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserEventsCountVariables): QueryRef<QryUserEventsCountData, QryUserEventsCountVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryUserEventsCountVariables): QueryRef<QryUserEventsCountData, QryUserEventsCountVariables>;
  operationName: string;
}
export const qryUserEventsCountRef: QryUserEventsCountRef;

export function qryUserEventsCount(vars: QryUserEventsCountVariables): QueryPromise<QryUserEventsCountData, QryUserEventsCountVariables>;
export function qryUserEventsCount(dc: DataConnect, vars: QryUserEventsCountVariables): QueryPromise<QryUserEventsCountData, QryUserEventsCountVariables>;

interface QryUserOrganisationDetailsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserOrganisationDetailsVariables): QueryRef<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: QryUserOrganisationDetailsVariables): QueryRef<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;
  operationName: string;
}
export const qryUserOrganisationDetailsRef: QryUserOrganisationDetailsRef;

export function qryUserOrganisationDetails(vars: QryUserOrganisationDetailsVariables): QueryPromise<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;
export function qryUserOrganisationDetails(dc: DataConnect, vars: QryUserOrganisationDetailsVariables): QueryPromise<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;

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

interface MtrDeleteEventUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrDeleteEventUserVariables): MutationRef<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MtrDeleteEventUserVariables): MutationRef<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;
  operationName: string;
}
export const mtrDeleteEventUserRef: MtrDeleteEventUserRef;

export function mtrDeleteEventUser(vars: MtrDeleteEventUserVariables): MutationPromise<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;
export function mtrDeleteEventUser(dc: DataConnect, vars: MtrDeleteEventUserVariables): MutationPromise<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;

interface MtrDeleteUserOrganisationRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrDeleteUserOrganisationVariables): MutationRef<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MtrDeleteUserOrganisationVariables): MutationRef<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;
  operationName: string;
}
export const mtrDeleteUserOrganisationRef: MtrDeleteUserOrganisationRef;

export function mtrDeleteUserOrganisation(vars: MtrDeleteUserOrganisationVariables): MutationPromise<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;
export function mtrDeleteUserOrganisation(dc: DataConnect, vars: MtrDeleteUserOrganisationVariables): MutationPromise<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;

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

interface MtrAddUserToEventRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrAddUserToEventVariables): MutationRef<MtrAddUserToEventData, MtrAddUserToEventVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: MtrAddUserToEventVariables): MutationRef<MtrAddUserToEventData, MtrAddUserToEventVariables>;
  operationName: string;
}
export const mtrAddUserToEventRef: MtrAddUserToEventRef;

export function mtrAddUserToEvent(vars: MtrAddUserToEventVariables): MutationPromise<MtrAddUserToEventData, MtrAddUserToEventVariables>;
export function mtrAddUserToEvent(dc: DataConnect, vars: MtrAddUserToEventVariables): MutationPromise<MtrAddUserToEventData, MtrAddUserToEventVariables>;

