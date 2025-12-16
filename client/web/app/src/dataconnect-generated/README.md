# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `user-connector`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*qryUsers*](#qryusers)
  - [*qryUserDetails*](#qryuserdetails)
  - [*qryOrganisations*](#qryorganisations)
  - [*qryOrganisationDetails*](#qryorganisationdetails)
  - [*qryOrganisationEventsFuture*](#qryorganisationeventsfuture)
  - [*qryOrganisationEventsPast*](#qryorganisationeventspast)
  - [*qryUserOrganisation*](#qryuserorganisation)
  - [*RetiredqryUserOrganisationMembership*](#retiredqryuserorganisationmembership)
  - [*qryUserOrganisationEvents*](#qryuserorganisationevents)
  - [*qryUserOrganisationAndEvents*](#qryuserorganisationandevents)
  - [*qryEventDetails*](#qryeventdetails)
  - [*qryUsersOnEvent*](#qryusersonevent)
  - [*qryUserEventsCount*](#qryusereventscount)
  - [*qryUserOrganisationDetails*](#qryuserorganisationdetails)
- [**Mutations**](#mutations)
  - [*qryAddUser*](#qryadduser)
  - [*qryEditUserDetails*](#qryedituserdetails)
  - [*qryDeleteAllUsers*](#qrydeleteallusers)
  - [*qryDeleteEvents*](#qrydeleteevents)
  - [*qryDeleteUserOrganisations*](#qrydeleteuserorganisations)
  - [*mtrDeleteEventUser*](#mtrdeleteeventuser)
  - [*mtrDeleteUserOrganisation*](#mtrdeleteuserorganisation)
  - [*qryAddOrganisation*](#qryaddorganisation)
  - [*AddOrganisationEvent*](#addorganisationevent)
  - [*mtrAddUserOrganisation*](#mtradduserorganisation)
  - [*mtrAddUserToEvent*](#mtraddusertoevent)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `user-connector`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `user-connector` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## qryUsers
You can execute the `qryUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUsers(): QueryPromise<QryUsersData, undefined>;

interface QryUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUsersData, undefined>;
}
export const qryUsersRef: QryUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUsers(dc: DataConnect): QueryPromise<QryUsersData, undefined>;

interface QryUsersRef {
  ...
  (dc: DataConnect): QueryRef<QryUsersData, undefined>;
}
export const qryUsersRef: QryUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUsersRef:
```typescript
const name = qryUsersRef.operationName;
console.log(name);
```

### Variables
The `qryUsers` query has no variables.
### Return Type
Recall that executing the `qryUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUsers } from '@dataconnect/generated';


// Call the `qryUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUsers(dataConnect);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
qryUsers().then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `qryUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUsersRef } from '@dataconnect/generated';


// Call the `qryUsersRef()` function to get a reference to the query.
const ref = qryUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

## qryUserDetails
You can execute the `qryUserDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserDetails(): QueryPromise<QryUserDetailsData, undefined>;

interface QryUserDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserDetailsData, undefined>;
}
export const qryUserDetailsRef: QryUserDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserDetails(dc: DataConnect): QueryPromise<QryUserDetailsData, undefined>;

interface QryUserDetailsRef {
  ...
  (dc: DataConnect): QueryRef<QryUserDetailsData, undefined>;
}
export const qryUserDetailsRef: QryUserDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserDetailsRef:
```typescript
const name = qryUserDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryUserDetails` query has no variables.
### Return Type
Recall that executing the `qryUserDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUserDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserDetails } from '@dataconnect/generated';


// Call the `qryUserDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserDetails();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserDetails(dataConnect);

console.log(data.tblUser);

// Or, you can use the `Promise` API.
qryUserDetails().then((response) => {
  const data = response.data;
  console.log(data.tblUser);
});
```

### Using `qryUserDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserDetailsRef } from '@dataconnect/generated';


// Call the `qryUserDetailsRef()` function to get a reference to the query.
const ref = qryUserDetailsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserDetailsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUser);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser);
});
```

## qryOrganisations
You can execute the `qryOrganisations` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisations(): QueryPromise<QryOrganisationsData, undefined>;

interface QryOrganisationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryOrganisationsData, undefined>;
}
export const qryOrganisationsRef: QryOrganisationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisations(dc: DataConnect): QueryPromise<QryOrganisationsData, undefined>;

interface QryOrganisationsRef {
  ...
  (dc: DataConnect): QueryRef<QryOrganisationsData, undefined>;
}
export const qryOrganisationsRef: QryOrganisationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationsRef:
```typescript
const name = qryOrganisationsRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisations` query has no variables.
### Return Type
Recall that executing the `qryOrganisations` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryOrganisationsData {
  Organisations: ({
    organisationID: UUIDString;
    name: string;
    type: string;
    description: string;
    dateCreated: TimestampString;
  } & tblOrganisation_Key)[];
}
```
### Using `qryOrganisations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisations } from '@dataconnect/generated';


// Call the `qryOrganisations()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisations(dataConnect);

console.log(data.Organisations);

// Or, you can use the `Promise` API.
qryOrganisations().then((response) => {
  const data = response.data;
  console.log(data.Organisations);
});
```

### Using `qryOrganisations`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationsRef } from '@dataconnect/generated';


// Call the `qryOrganisationsRef()` function to get a reference to the query.
const ref = qryOrganisationsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Organisations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisations);
});
```

## qryOrganisationDetails
You can execute the `qryOrganisationDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisationDetails(vars: QryOrganisationDetailsVariables): QueryPromise<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;

interface QryOrganisationDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationDetailsVariables): QueryRef<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
}
export const qryOrganisationDetailsRef: QryOrganisationDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisationDetails(dc: DataConnect, vars: QryOrganisationDetailsVariables): QueryPromise<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;

interface QryOrganisationDetailsRef {
  ...
  (dc: DataConnect, vars: QryOrganisationDetailsVariables): QueryRef<QryOrganisationDetailsData, QryOrganisationDetailsVariables>;
}
export const qryOrganisationDetailsRef: QryOrganisationDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationDetailsRef:
```typescript
const name = qryOrganisationDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisationDetails` query requires an argument of type `QryOrganisationDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryOrganisationDetailsVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `qryOrganisationDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryOrganisationDetailsData {
  Organisation?: {
    organisationID: UUIDString;
    dateCreated: TimestampString;
    description: string;
    name: string;
    type: string;
  } & tblOrganisation_Key;
}
```
### Using `qryOrganisationDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationDetails, QryOrganisationDetailsVariables } from '@dataconnect/generated';

// The `qryOrganisationDetails` query requires an argument of type `QryOrganisationDetailsVariables`:
const qryOrganisationDetailsVars: QryOrganisationDetailsVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisationDetails(qryOrganisationDetailsVars);
// Variables can be defined inline as well.
const { data } = await qryOrganisationDetails({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisationDetails(dataConnect, qryOrganisationDetailsVars);

console.log(data.Organisation);

// Or, you can use the `Promise` API.
qryOrganisationDetails(qryOrganisationDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.Organisation);
});
```

### Using `qryOrganisationDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationDetailsRef, QryOrganisationDetailsVariables } from '@dataconnect/generated';

// The `qryOrganisationDetails` query requires an argument of type `QryOrganisationDetailsVariables`:
const qryOrganisationDetailsVars: QryOrganisationDetailsVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationDetailsRef()` function to get a reference to the query.
const ref = qryOrganisationDetailsRef(qryOrganisationDetailsVars);
// Variables can be defined inline as well.
const ref = qryOrganisationDetailsRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationDetailsRef(dataConnect, qryOrganisationDetailsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Organisation);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisation);
});
```

## qryOrganisationEventsFuture
You can execute the `qryOrganisationEventsFuture` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisationEventsFuture(vars: QryOrganisationEventsFutureVariables): QueryPromise<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;

interface QryOrganisationEventsFutureRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationEventsFutureVariables): QueryRef<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;
}
export const qryOrganisationEventsFutureRef: QryOrganisationEventsFutureRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisationEventsFuture(dc: DataConnect, vars: QryOrganisationEventsFutureVariables): QueryPromise<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;

interface QryOrganisationEventsFutureRef {
  ...
  (dc: DataConnect, vars: QryOrganisationEventsFutureVariables): QueryRef<QryOrganisationEventsFutureData, QryOrganisationEventsFutureVariables>;
}
export const qryOrganisationEventsFutureRef: QryOrganisationEventsFutureRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationEventsFutureRef:
```typescript
const name = qryOrganisationEventsFutureRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisationEventsFuture` query requires an argument of type `QryOrganisationEventsFutureVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryOrganisationEventsFutureVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `qryOrganisationEventsFuture` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationEventsFutureData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryOrganisationEventsFuture`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationEventsFuture, QryOrganisationEventsFutureVariables } from '@dataconnect/generated';

// The `qryOrganisationEventsFuture` query requires an argument of type `QryOrganisationEventsFutureVariables`:
const qryOrganisationEventsFutureVars: QryOrganisationEventsFutureVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationEventsFuture()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisationEventsFuture(qryOrganisationEventsFutureVars);
// Variables can be defined inline as well.
const { data } = await qryOrganisationEventsFuture({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisationEventsFuture(dataConnect, qryOrganisationEventsFutureVars);

console.log(data.Events);

// Or, you can use the `Promise` API.
qryOrganisationEventsFuture(qryOrganisationEventsFutureVars).then((response) => {
  const data = response.data;
  console.log(data.Events);
});
```

### Using `qryOrganisationEventsFuture`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationEventsFutureRef, QryOrganisationEventsFutureVariables } from '@dataconnect/generated';

// The `qryOrganisationEventsFuture` query requires an argument of type `QryOrganisationEventsFutureVariables`:
const qryOrganisationEventsFutureVars: QryOrganisationEventsFutureVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationEventsFutureRef()` function to get a reference to the query.
const ref = qryOrganisationEventsFutureRef(qryOrganisationEventsFutureVars);
// Variables can be defined inline as well.
const ref = qryOrganisationEventsFutureRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationEventsFutureRef(dataConnect, qryOrganisationEventsFutureVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Events);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Events);
});
```

## qryOrganisationEventsPast
You can execute the `qryOrganisationEventsPast` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryOrganisationEventsPast(vars: QryOrganisationEventsPastVariables): QueryPromise<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;

interface QryOrganisationEventsPastRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryOrganisationEventsPastVariables): QueryRef<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;
}
export const qryOrganisationEventsPastRef: QryOrganisationEventsPastRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryOrganisationEventsPast(dc: DataConnect, vars: QryOrganisationEventsPastVariables): QueryPromise<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;

interface QryOrganisationEventsPastRef {
  ...
  (dc: DataConnect, vars: QryOrganisationEventsPastVariables): QueryRef<QryOrganisationEventsPastData, QryOrganisationEventsPastVariables>;
}
export const qryOrganisationEventsPastRef: QryOrganisationEventsPastRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryOrganisationEventsPastRef:
```typescript
const name = qryOrganisationEventsPastRef.operationName;
console.log(name);
```

### Variables
The `qryOrganisationEventsPast` query requires an argument of type `QryOrganisationEventsPastVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryOrganisationEventsPastVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `qryOrganisationEventsPast` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryOrganisationEventsPastData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryOrganisationEventsPast`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationEventsPast, QryOrganisationEventsPastVariables } from '@dataconnect/generated';

// The `qryOrganisationEventsPast` query requires an argument of type `QryOrganisationEventsPastVariables`:
const qryOrganisationEventsPastVars: QryOrganisationEventsPastVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationEventsPast()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryOrganisationEventsPast(qryOrganisationEventsPastVars);
// Variables can be defined inline as well.
const { data } = await qryOrganisationEventsPast({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryOrganisationEventsPast(dataConnect, qryOrganisationEventsPastVars);

console.log(data.Events);

// Or, you can use the `Promise` API.
qryOrganisationEventsPast(qryOrganisationEventsPastVars).then((response) => {
  const data = response.data;
  console.log(data.Events);
});
```

### Using `qryOrganisationEventsPast`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryOrganisationEventsPastRef, QryOrganisationEventsPastVariables } from '@dataconnect/generated';

// The `qryOrganisationEventsPast` query requires an argument of type `QryOrganisationEventsPastVariables`:
const qryOrganisationEventsPastVars: QryOrganisationEventsPastVariables = {
  organisationID: ..., 
};

// Call the `qryOrganisationEventsPastRef()` function to get a reference to the query.
const ref = qryOrganisationEventsPastRef(qryOrganisationEventsPastVars);
// Variables can be defined inline as well.
const ref = qryOrganisationEventsPastRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryOrganisationEventsPastRef(dataConnect, qryOrganisationEventsPastVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Events);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Events);
});
```

## qryUserOrganisation
You can execute the `qryUserOrganisation` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisation(): QueryPromise<QryUserOrganisationData, undefined>;

interface QryUserOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationData, undefined>;
}
export const qryUserOrganisationRef: QryUserOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisation(dc: DataConnect): QueryPromise<QryUserOrganisationData, undefined>;

interface QryUserOrganisationRef {
  ...
  (dc: DataConnect): QueryRef<QryUserOrganisationData, undefined>;
}
export const qryUserOrganisationRef: QryUserOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationRef:
```typescript
const name = qryUserOrganisationRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisation` query has no variables.
### Return Type
Recall that executing the `qryUserOrganisation` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUserOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisation } from '@dataconnect/generated';


// Call the `qryUserOrganisation()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisation();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisation(dataConnect);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
qryUserOrganisation().then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `qryUserOrganisation`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationRef } from '@dataconnect/generated';


// Call the `qryUserOrganisationRef()` function to get a reference to the query.
const ref = qryUserOrganisationRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

## RetiredqryUserOrganisationMembership
You can execute the `RetiredqryUserOrganisationMembership` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
retiredqryUserOrganisationMembership(vars: RetiredqryUserOrganisationMembershipVariables): QueryPromise<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;

interface RetiredqryUserOrganisationMembershipRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RetiredqryUserOrganisationMembershipVariables): QueryRef<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;
}
export const retiredqryUserOrganisationMembershipRef: RetiredqryUserOrganisationMembershipRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
retiredqryUserOrganisationMembership(dc: DataConnect, vars: RetiredqryUserOrganisationMembershipVariables): QueryPromise<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;

interface RetiredqryUserOrganisationMembershipRef {
  ...
  (dc: DataConnect, vars: RetiredqryUserOrganisationMembershipVariables): QueryRef<RetiredqryUserOrganisationMembershipData, RetiredqryUserOrganisationMembershipVariables>;
}
export const retiredqryUserOrganisationMembershipRef: RetiredqryUserOrganisationMembershipRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the retiredqryUserOrganisationMembershipRef:
```typescript
const name = retiredqryUserOrganisationMembershipRef.operationName;
console.log(name);
```

### Variables
The `RetiredqryUserOrganisationMembership` query requires an argument of type `RetiredqryUserOrganisationMembershipVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RetiredqryUserOrganisationMembershipVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `RetiredqryUserOrganisationMembership` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RetiredqryUserOrganisationMembershipData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `RetiredqryUserOrganisationMembership`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, retiredqryUserOrganisationMembership, RetiredqryUserOrganisationMembershipVariables } from '@dataconnect/generated';

// The `RetiredqryUserOrganisationMembership` query requires an argument of type `RetiredqryUserOrganisationMembershipVariables`:
const retiredqryUserOrganisationMembershipVars: RetiredqryUserOrganisationMembershipVariables = {
  organisationID: ..., 
};

// Call the `retiredqryUserOrganisationMembership()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await retiredqryUserOrganisationMembership(retiredqryUserOrganisationMembershipVars);
// Variables can be defined inline as well.
const { data } = await retiredqryUserOrganisationMembership({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await retiredqryUserOrganisationMembership(dataConnect, retiredqryUserOrganisationMembershipVars);

console.log(data.UserOrganisation);

// Or, you can use the `Promise` API.
retiredqryUserOrganisationMembership(retiredqryUserOrganisationMembershipVars).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation);
});
```

### Using `RetiredqryUserOrganisationMembership`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, retiredqryUserOrganisationMembershipRef, RetiredqryUserOrganisationMembershipVariables } from '@dataconnect/generated';

// The `RetiredqryUserOrganisationMembership` query requires an argument of type `RetiredqryUserOrganisationMembershipVariables`:
const retiredqryUserOrganisationMembershipVars: RetiredqryUserOrganisationMembershipVariables = {
  organisationID: ..., 
};

// Call the `retiredqryUserOrganisationMembershipRef()` function to get a reference to the query.
const ref = retiredqryUserOrganisationMembershipRef(retiredqryUserOrganisationMembershipVars);
// Variables can be defined inline as well.
const ref = retiredqryUserOrganisationMembershipRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = retiredqryUserOrganisationMembershipRef(dataConnect, retiredqryUserOrganisationMembershipVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.UserOrganisation);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation);
});
```

## qryUserOrganisationEvents
You can execute the `qryUserOrganisationEvents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisationEvents(): QueryPromise<QryUserOrganisationEventsData, undefined>;

interface QryUserOrganisationEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationEventsData, undefined>;
}
export const qryUserOrganisationEventsRef: QryUserOrganisationEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisationEvents(dc: DataConnect): QueryPromise<QryUserOrganisationEventsData, undefined>;

interface QryUserOrganisationEventsRef {
  ...
  (dc: DataConnect): QueryRef<QryUserOrganisationEventsData, undefined>;
}
export const qryUserOrganisationEventsRef: QryUserOrganisationEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationEventsRef:
```typescript
const name = qryUserOrganisationEventsRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisationEvents` query has no variables.
### Return Type
Recall that executing the `qryUserOrganisationEvents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationEventsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUserOrganisationEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationEvents } from '@dataconnect/generated';


// Call the `qryUserOrganisationEvents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisationEvents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisationEvents(dataConnect);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
qryUserOrganisationEvents().then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `qryUserOrganisationEvents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationEventsRef } from '@dataconnect/generated';


// Call the `qryUserOrganisationEventsRef()` function to get a reference to the query.
const ref = qryUserOrganisationEventsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationEventsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

## qryUserOrganisationAndEvents
You can execute the `qryUserOrganisationAndEvents` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisationAndEvents(): QueryPromise<QryUserOrganisationAndEventsData, undefined>;

interface QryUserOrganisationAndEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<QryUserOrganisationAndEventsData, undefined>;
}
export const qryUserOrganisationAndEventsRef: QryUserOrganisationAndEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisationAndEvents(dc: DataConnect): QueryPromise<QryUserOrganisationAndEventsData, undefined>;

interface QryUserOrganisationAndEventsRef {
  ...
  (dc: DataConnect): QueryRef<QryUserOrganisationAndEventsData, undefined>;
}
export const qryUserOrganisationAndEventsRef: QryUserOrganisationAndEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationAndEventsRef:
```typescript
const name = qryUserOrganisationAndEventsRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisationAndEvents` query has no variables.
### Return Type
Recall that executing the `qryUserOrganisationAndEvents` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationAndEventsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUserOrganisationAndEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationAndEvents } from '@dataconnect/generated';


// Call the `qryUserOrganisationAndEvents()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisationAndEvents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisationAndEvents(dataConnect);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
qryUserOrganisationAndEvents().then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

### Using `qryUserOrganisationAndEvents`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationAndEventsRef } from '@dataconnect/generated';


// Call the `qryUserOrganisationAndEventsRef()` function to get a reference to the query.
const ref = qryUserOrganisationAndEventsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationAndEventsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tblUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUsers);
});
```

## qryEventDetails
You can execute the `qryEventDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryEventDetails(vars: QryEventDetailsVariables): QueryPromise<QryEventDetailsData, QryEventDetailsVariables>;

interface QryEventDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryEventDetailsVariables): QueryRef<QryEventDetailsData, QryEventDetailsVariables>;
}
export const qryEventDetailsRef: QryEventDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryEventDetails(dc: DataConnect, vars: QryEventDetailsVariables): QueryPromise<QryEventDetailsData, QryEventDetailsVariables>;

interface QryEventDetailsRef {
  ...
  (dc: DataConnect, vars: QryEventDetailsVariables): QueryRef<QryEventDetailsData, QryEventDetailsVariables>;
}
export const qryEventDetailsRef: QryEventDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryEventDetailsRef:
```typescript
const name = qryEventDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryEventDetails` query requires an argument of type `QryEventDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryEventDetailsVariables {
  eventID: UUIDString;
}
```
### Return Type
Recall that executing the `qryEventDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryEventDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryEventDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryEventDetails, QryEventDetailsVariables } from '@dataconnect/generated';

// The `qryEventDetails` query requires an argument of type `QryEventDetailsVariables`:
const qryEventDetailsVars: QryEventDetailsVariables = {
  eventID: ..., 
};

// Call the `qryEventDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryEventDetails(qryEventDetailsVars);
// Variables can be defined inline as well.
const { data } = await qryEventDetails({ eventID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryEventDetails(dataConnect, qryEventDetailsVars);

console.log(data.Event);

// Or, you can use the `Promise` API.
qryEventDetails(qryEventDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.Event);
});
```

### Using `qryEventDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryEventDetailsRef, QryEventDetailsVariables } from '@dataconnect/generated';

// The `qryEventDetails` query requires an argument of type `QryEventDetailsVariables`:
const qryEventDetailsVars: QryEventDetailsVariables = {
  eventID: ..., 
};

// Call the `qryEventDetailsRef()` function to get a reference to the query.
const ref = qryEventDetailsRef(qryEventDetailsVars);
// Variables can be defined inline as well.
const ref = qryEventDetailsRef({ eventID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryEventDetailsRef(dataConnect, qryEventDetailsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.Event);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.Event);
});
```

## qryUsersOnEvent
You can execute the `qryUsersOnEvent` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUsersOnEvent(vars: QryUsersOnEventVariables): QueryPromise<QryUsersOnEventData, QryUsersOnEventVariables>;

interface QryUsersOnEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUsersOnEventVariables): QueryRef<QryUsersOnEventData, QryUsersOnEventVariables>;
}
export const qryUsersOnEventRef: QryUsersOnEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUsersOnEvent(dc: DataConnect, vars: QryUsersOnEventVariables): QueryPromise<QryUsersOnEventData, QryUsersOnEventVariables>;

interface QryUsersOnEventRef {
  ...
  (dc: DataConnect, vars: QryUsersOnEventVariables): QueryRef<QryUsersOnEventData, QryUsersOnEventVariables>;
}
export const qryUsersOnEventRef: QryUsersOnEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUsersOnEventRef:
```typescript
const name = qryUsersOnEventRef.operationName;
console.log(name);
```

### Variables
The `qryUsersOnEvent` query requires an argument of type `QryUsersOnEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryUsersOnEventVariables {
  eventID: UUIDString;
}
```
### Return Type
Recall that executing the `qryUsersOnEvent` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUsersOnEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUsersOnEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUsersOnEvent, QryUsersOnEventVariables } from '@dataconnect/generated';

// The `qryUsersOnEvent` query requires an argument of type `QryUsersOnEventVariables`:
const qryUsersOnEventVars: QryUsersOnEventVariables = {
  eventID: ..., 
};

// Call the `qryUsersOnEvent()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUsersOnEvent(qryUsersOnEventVars);
// Variables can be defined inline as well.
const { data } = await qryUsersOnEvent({ eventID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUsersOnEvent(dataConnect, qryUsersOnEventVars);

console.log(data.EventUsers);

// Or, you can use the `Promise` API.
qryUsersOnEvent(qryUsersOnEventVars).then((response) => {
  const data = response.data;
  console.log(data.EventUsers);
});
```

### Using `qryUsersOnEvent`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUsersOnEventRef, QryUsersOnEventVariables } from '@dataconnect/generated';

// The `qryUsersOnEvent` query requires an argument of type `QryUsersOnEventVariables`:
const qryUsersOnEventVars: QryUsersOnEventVariables = {
  eventID: ..., 
};

// Call the `qryUsersOnEventRef()` function to get a reference to the query.
const ref = qryUsersOnEventRef(qryUsersOnEventVars);
// Variables can be defined inline as well.
const ref = qryUsersOnEventRef({ eventID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUsersOnEventRef(dataConnect, qryUsersOnEventVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.EventUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.EventUsers);
});
```

## qryUserEventsCount
You can execute the `qryUserEventsCount` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserEventsCount(vars: QryUserEventsCountVariables): QueryPromise<QryUserEventsCountData, QryUserEventsCountVariables>;

interface QryUserEventsCountRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserEventsCountVariables): QueryRef<QryUserEventsCountData, QryUserEventsCountVariables>;
}
export const qryUserEventsCountRef: QryUserEventsCountRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserEventsCount(dc: DataConnect, vars: QryUserEventsCountVariables): QueryPromise<QryUserEventsCountData, QryUserEventsCountVariables>;

interface QryUserEventsCountRef {
  ...
  (dc: DataConnect, vars: QryUserEventsCountVariables): QueryRef<QryUserEventsCountData, QryUserEventsCountVariables>;
}
export const qryUserEventsCountRef: QryUserEventsCountRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserEventsCountRef:
```typescript
const name = qryUserEventsCountRef.operationName;
console.log(name);
```

### Variables
The `qryUserEventsCount` query requires an argument of type `QryUserEventsCountVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryUserEventsCountVariables {
  userID: string;
}
```
### Return Type
Recall that executing the `qryUserEventsCount` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserEventsCountData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryUserEventsCountData {
  EventUsers: ({
    _count: number;
  })[];
}
```
### Using `qryUserEventsCount`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserEventsCount, QryUserEventsCountVariables } from '@dataconnect/generated';

// The `qryUserEventsCount` query requires an argument of type `QryUserEventsCountVariables`:
const qryUserEventsCountVars: QryUserEventsCountVariables = {
  userID: ..., 
};

// Call the `qryUserEventsCount()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserEventsCount(qryUserEventsCountVars);
// Variables can be defined inline as well.
const { data } = await qryUserEventsCount({ userID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserEventsCount(dataConnect, qryUserEventsCountVars);

console.log(data.EventUsers);

// Or, you can use the `Promise` API.
qryUserEventsCount(qryUserEventsCountVars).then((response) => {
  const data = response.data;
  console.log(data.EventUsers);
});
```

### Using `qryUserEventsCount`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserEventsCountRef, QryUserEventsCountVariables } from '@dataconnect/generated';

// The `qryUserEventsCount` query requires an argument of type `QryUserEventsCountVariables`:
const qryUserEventsCountVars: QryUserEventsCountVariables = {
  userID: ..., 
};

// Call the `qryUserEventsCountRef()` function to get a reference to the query.
const ref = qryUserEventsCountRef(qryUserEventsCountVars);
// Variables can be defined inline as well.
const ref = qryUserEventsCountRef({ userID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserEventsCountRef(dataConnect, qryUserEventsCountVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.EventUsers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.EventUsers);
});
```

## qryUserOrganisationDetails
You can execute the `qryUserOrganisationDetails` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryUserOrganisationDetails(vars: QryUserOrganisationDetailsVariables): QueryPromise<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;

interface QryUserOrganisationDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryUserOrganisationDetailsVariables): QueryRef<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;
}
export const qryUserOrganisationDetailsRef: QryUserOrganisationDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
qryUserOrganisationDetails(dc: DataConnect, vars: QryUserOrganisationDetailsVariables): QueryPromise<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;

interface QryUserOrganisationDetailsRef {
  ...
  (dc: DataConnect, vars: QryUserOrganisationDetailsVariables): QueryRef<QryUserOrganisationDetailsData, QryUserOrganisationDetailsVariables>;
}
export const qryUserOrganisationDetailsRef: QryUserOrganisationDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryUserOrganisationDetailsRef:
```typescript
const name = qryUserOrganisationDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryUserOrganisationDetails` query requires an argument of type `QryUserOrganisationDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryUserOrganisationDetailsVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `qryUserOrganisationDetails` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryUserOrganisationDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `qryUserOrganisationDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationDetails, QryUserOrganisationDetailsVariables } from '@dataconnect/generated';

// The `qryUserOrganisationDetails` query requires an argument of type `QryUserOrganisationDetailsVariables`:
const qryUserOrganisationDetailsVars: QryUserOrganisationDetailsVariables = {
  organisationID: ..., 
};

// Call the `qryUserOrganisationDetails()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryUserOrganisationDetails(qryUserOrganisationDetailsVars);
// Variables can be defined inline as well.
const { data } = await qryUserOrganisationDetails({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryUserOrganisationDetails(dataConnect, qryUserOrganisationDetailsVars);

console.log(data.EventUsers);
console.log(data.UserOrganisation);

// Or, you can use the `Promise` API.
qryUserOrganisationDetails(qryUserOrganisationDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.EventUsers);
  console.log(data.UserOrganisation);
});
```

### Using `qryUserOrganisationDetails`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, qryUserOrganisationDetailsRef, QryUserOrganisationDetailsVariables } from '@dataconnect/generated';

// The `qryUserOrganisationDetails` query requires an argument of type `QryUserOrganisationDetailsVariables`:
const qryUserOrganisationDetailsVars: QryUserOrganisationDetailsVariables = {
  organisationID: ..., 
};

// Call the `qryUserOrganisationDetailsRef()` function to get a reference to the query.
const ref = qryUserOrganisationDetailsRef(qryUserOrganisationDetailsVars);
// Variables can be defined inline as well.
const ref = qryUserOrganisationDetailsRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryUserOrganisationDetailsRef(dataConnect, qryUserOrganisationDetailsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.EventUsers);
console.log(data.UserOrganisation);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.EventUsers);
  console.log(data.UserOrganisation);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `user-connector` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## qryAddUser
You can execute the `qryAddUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryAddUser(vars: QryAddUserVariables): MutationPromise<QryAddUserData, QryAddUserVariables>;

interface QryAddUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryAddUserVariables): MutationRef<QryAddUserData, QryAddUserVariables>;
}
export const qryAddUserRef: QryAddUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryAddUser(dc: DataConnect, vars: QryAddUserVariables): MutationPromise<QryAddUserData, QryAddUserVariables>;

interface QryAddUserRef {
  ...
  (dc: DataConnect, vars: QryAddUserVariables): MutationRef<QryAddUserData, QryAddUserVariables>;
}
export const qryAddUserRef: QryAddUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryAddUserRef:
```typescript
const name = qryAddUserRef.operationName;
console.log(name);
```

### Variables
The `qryAddUser` mutation requires an argument of type `QryAddUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryAddUserVariables {
  userID: string;
  email: string;
}
```
### Return Type
Recall that executing the `qryAddUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryAddUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryAddUserData {
  tblUser_insert: tblUser_Key;
}
```
### Using `qryAddUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryAddUser, QryAddUserVariables } from '@dataconnect/generated';

// The `qryAddUser` mutation requires an argument of type `QryAddUserVariables`:
const qryAddUserVars: QryAddUserVariables = {
  userID: ..., 
  email: ..., 
};

// Call the `qryAddUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryAddUser(qryAddUserVars);
// Variables can be defined inline as well.
const { data } = await qryAddUser({ userID: ..., email: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryAddUser(dataConnect, qryAddUserVars);

console.log(data.tblUser_insert);

// Or, you can use the `Promise` API.
qryAddUser(qryAddUserVars).then((response) => {
  const data = response.data;
  console.log(data.tblUser_insert);
});
```

### Using `qryAddUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryAddUserRef, QryAddUserVariables } from '@dataconnect/generated';

// The `qryAddUser` mutation requires an argument of type `QryAddUserVariables`:
const qryAddUserVars: QryAddUserVariables = {
  userID: ..., 
  email: ..., 
};

// Call the `qryAddUserRef()` function to get a reference to the mutation.
const ref = qryAddUserRef(qryAddUserVars);
// Variables can be defined inline as well.
const ref = qryAddUserRef({ userID: ..., email: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryAddUserRef(dataConnect, qryAddUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tblUser_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser_insert);
});
```

## qryEditUserDetails
You can execute the `qryEditUserDetails` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryEditUserDetails(vars: QryEditUserDetailsVariables): MutationPromise<QryEditUserDetailsData, QryEditUserDetailsVariables>;

interface QryEditUserDetailsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryEditUserDetailsVariables): MutationRef<QryEditUserDetailsData, QryEditUserDetailsVariables>;
}
export const qryEditUserDetailsRef: QryEditUserDetailsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryEditUserDetails(dc: DataConnect, vars: QryEditUserDetailsVariables): MutationPromise<QryEditUserDetailsData, QryEditUserDetailsVariables>;

interface QryEditUserDetailsRef {
  ...
  (dc: DataConnect, vars: QryEditUserDetailsVariables): MutationRef<QryEditUserDetailsData, QryEditUserDetailsVariables>;
}
export const qryEditUserDetailsRef: QryEditUserDetailsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryEditUserDetailsRef:
```typescript
const name = qryEditUserDetailsRef.operationName;
console.log(name);
```

### Variables
The `qryEditUserDetails` mutation requires an argument of type `QryEditUserDetailsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `qryEditUserDetails` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryEditUserDetailsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryEditUserDetailsData {
  tblUser_update?: tblUser_Key | null;
}
```
### Using `qryEditUserDetails`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryEditUserDetails, QryEditUserDetailsVariables } from '@dataconnect/generated';

// The `qryEditUserDetails` mutation requires an argument of type `QryEditUserDetailsVariables`:
const qryEditUserDetailsVars: QryEditUserDetailsVariables = {
  firstname: ..., 
  surname: ..., 
  dateOfBirth: ..., 
  postcode: ..., 
  cityResidence: ..., 
  phoneNumber: ..., 
  qualifications: ..., 
  weeklyHourPreference: ..., 
};

// Call the `qryEditUserDetails()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryEditUserDetails(qryEditUserDetailsVars);
// Variables can be defined inline as well.
const { data } = await qryEditUserDetails({ firstname: ..., surname: ..., dateOfBirth: ..., postcode: ..., cityResidence: ..., phoneNumber: ..., qualifications: ..., weeklyHourPreference: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryEditUserDetails(dataConnect, qryEditUserDetailsVars);

console.log(data.tblUser_update);

// Or, you can use the `Promise` API.
qryEditUserDetails(qryEditUserDetailsVars).then((response) => {
  const data = response.data;
  console.log(data.tblUser_update);
});
```

### Using `qryEditUserDetails`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryEditUserDetailsRef, QryEditUserDetailsVariables } from '@dataconnect/generated';

// The `qryEditUserDetails` mutation requires an argument of type `QryEditUserDetailsVariables`:
const qryEditUserDetailsVars: QryEditUserDetailsVariables = {
  firstname: ..., 
  surname: ..., 
  dateOfBirth: ..., 
  postcode: ..., 
  cityResidence: ..., 
  phoneNumber: ..., 
  qualifications: ..., 
  weeklyHourPreference: ..., 
};

// Call the `qryEditUserDetailsRef()` function to get a reference to the mutation.
const ref = qryEditUserDetailsRef(qryEditUserDetailsVars);
// Variables can be defined inline as well.
const ref = qryEditUserDetailsRef({ firstname: ..., surname: ..., dateOfBirth: ..., postcode: ..., cityResidence: ..., phoneNumber: ..., qualifications: ..., weeklyHourPreference: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryEditUserDetailsRef(dataConnect, qryEditUserDetailsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tblUser_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser_update);
});
```

## qryDeleteAllUsers
You can execute the `qryDeleteAllUsers` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryDeleteAllUsers(): MutationPromise<QryDeleteAllUsersData, undefined>;

interface QryDeleteAllUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteAllUsersData, undefined>;
}
export const qryDeleteAllUsersRef: QryDeleteAllUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryDeleteAllUsers(dc: DataConnect): MutationPromise<QryDeleteAllUsersData, undefined>;

interface QryDeleteAllUsersRef {
  ...
  (dc: DataConnect): MutationRef<QryDeleteAllUsersData, undefined>;
}
export const qryDeleteAllUsersRef: QryDeleteAllUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryDeleteAllUsersRef:
```typescript
const name = qryDeleteAllUsersRef.operationName;
console.log(name);
```

### Variables
The `qryDeleteAllUsers` mutation has no variables.
### Return Type
Recall that executing the `qryDeleteAllUsers` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryDeleteAllUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryDeleteAllUsersData {
  tblUser_deleteMany: number;
}
```
### Using `qryDeleteAllUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryDeleteAllUsers } from '@dataconnect/generated';


// Call the `qryDeleteAllUsers()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryDeleteAllUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryDeleteAllUsers(dataConnect);

console.log(data.tblUser_deleteMany);

// Or, you can use the `Promise` API.
qryDeleteAllUsers().then((response) => {
  const data = response.data;
  console.log(data.tblUser_deleteMany);
});
```

### Using `qryDeleteAllUsers`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryDeleteAllUsersRef } from '@dataconnect/generated';


// Call the `qryDeleteAllUsersRef()` function to get a reference to the mutation.
const ref = qryDeleteAllUsersRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryDeleteAllUsersRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tblUser_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tblUser_deleteMany);
});
```

## qryDeleteEvents
You can execute the `qryDeleteEvents` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryDeleteEvents(): MutationPromise<QryDeleteEventsData, undefined>;

interface QryDeleteEventsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteEventsData, undefined>;
}
export const qryDeleteEventsRef: QryDeleteEventsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryDeleteEvents(dc: DataConnect): MutationPromise<QryDeleteEventsData, undefined>;

interface QryDeleteEventsRef {
  ...
  (dc: DataConnect): MutationRef<QryDeleteEventsData, undefined>;
}
export const qryDeleteEventsRef: QryDeleteEventsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryDeleteEventsRef:
```typescript
const name = qryDeleteEventsRef.operationName;
console.log(name);
```

### Variables
The `qryDeleteEvents` mutation has no variables.
### Return Type
Recall that executing the `qryDeleteEvents` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryDeleteEventsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryDeleteEventsData {
  Event_deleteMany: number;
}
```
### Using `qryDeleteEvents`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryDeleteEvents } from '@dataconnect/generated';


// Call the `qryDeleteEvents()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryDeleteEvents();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryDeleteEvents(dataConnect);

console.log(data.Event_deleteMany);

// Or, you can use the `Promise` API.
qryDeleteEvents().then((response) => {
  const data = response.data;
  console.log(data.Event_deleteMany);
});
```

### Using `qryDeleteEvents`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryDeleteEventsRef } from '@dataconnect/generated';


// Call the `qryDeleteEventsRef()` function to get a reference to the mutation.
const ref = qryDeleteEventsRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryDeleteEventsRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Event_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Event_deleteMany);
});
```

## qryDeleteUserOrganisations
You can execute the `qryDeleteUserOrganisations` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryDeleteUserOrganisations(): MutationPromise<QryDeleteUserOrganisationsData, undefined>;

interface QryDeleteUserOrganisationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<QryDeleteUserOrganisationsData, undefined>;
}
export const qryDeleteUserOrganisationsRef: QryDeleteUserOrganisationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryDeleteUserOrganisations(dc: DataConnect): MutationPromise<QryDeleteUserOrganisationsData, undefined>;

interface QryDeleteUserOrganisationsRef {
  ...
  (dc: DataConnect): MutationRef<QryDeleteUserOrganisationsData, undefined>;
}
export const qryDeleteUserOrganisationsRef: QryDeleteUserOrganisationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryDeleteUserOrganisationsRef:
```typescript
const name = qryDeleteUserOrganisationsRef.operationName;
console.log(name);
```

### Variables
The `qryDeleteUserOrganisations` mutation has no variables.
### Return Type
Recall that executing the `qryDeleteUserOrganisations` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryDeleteUserOrganisationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryDeleteUserOrganisationsData {
  UserOrganisation_deleteMany: number;
}
```
### Using `qryDeleteUserOrganisations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryDeleteUserOrganisations } from '@dataconnect/generated';


// Call the `qryDeleteUserOrganisations()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryDeleteUserOrganisations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryDeleteUserOrganisations(dataConnect);

console.log(data.UserOrganisation_deleteMany);

// Or, you can use the `Promise` API.
qryDeleteUserOrganisations().then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_deleteMany);
});
```

### Using `qryDeleteUserOrganisations`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryDeleteUserOrganisationsRef } from '@dataconnect/generated';


// Call the `qryDeleteUserOrganisationsRef()` function to get a reference to the mutation.
const ref = qryDeleteUserOrganisationsRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryDeleteUserOrganisationsRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.UserOrganisation_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_deleteMany);
});
```

## mtrDeleteEventUser
You can execute the `mtrDeleteEventUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
mtrDeleteEventUser(vars: MtrDeleteEventUserVariables): MutationPromise<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;

interface MtrDeleteEventUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrDeleteEventUserVariables): MutationRef<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;
}
export const mtrDeleteEventUserRef: MtrDeleteEventUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
mtrDeleteEventUser(dc: DataConnect, vars: MtrDeleteEventUserVariables): MutationPromise<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;

interface MtrDeleteEventUserRef {
  ...
  (dc: DataConnect, vars: MtrDeleteEventUserVariables): MutationRef<MtrDeleteEventUserData, MtrDeleteEventUserVariables>;
}
export const mtrDeleteEventUserRef: MtrDeleteEventUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the mtrDeleteEventUserRef:
```typescript
const name = mtrDeleteEventUserRef.operationName;
console.log(name);
```

### Variables
The `mtrDeleteEventUser` mutation requires an argument of type `MtrDeleteEventUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MtrDeleteEventUserVariables {
  eventID: UUIDString;
}
```
### Return Type
Recall that executing the `mtrDeleteEventUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MtrDeleteEventUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MtrDeleteEventUserData {
  EventUser_delete?: tblEventUser_Key | null;
}
```
### Using `mtrDeleteEventUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, mtrDeleteEventUser, MtrDeleteEventUserVariables } from '@dataconnect/generated';

// The `mtrDeleteEventUser` mutation requires an argument of type `MtrDeleteEventUserVariables`:
const mtrDeleteEventUserVars: MtrDeleteEventUserVariables = {
  eventID: ..., 
};

// Call the `mtrDeleteEventUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await mtrDeleteEventUser(mtrDeleteEventUserVars);
// Variables can be defined inline as well.
const { data } = await mtrDeleteEventUser({ eventID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await mtrDeleteEventUser(dataConnect, mtrDeleteEventUserVars);

console.log(data.EventUser_delete);

// Or, you can use the `Promise` API.
mtrDeleteEventUser(mtrDeleteEventUserVars).then((response) => {
  const data = response.data;
  console.log(data.EventUser_delete);
});
```

### Using `mtrDeleteEventUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, mtrDeleteEventUserRef, MtrDeleteEventUserVariables } from '@dataconnect/generated';

// The `mtrDeleteEventUser` mutation requires an argument of type `MtrDeleteEventUserVariables`:
const mtrDeleteEventUserVars: MtrDeleteEventUserVariables = {
  eventID: ..., 
};

// Call the `mtrDeleteEventUserRef()` function to get a reference to the mutation.
const ref = mtrDeleteEventUserRef(mtrDeleteEventUserVars);
// Variables can be defined inline as well.
const ref = mtrDeleteEventUserRef({ eventID: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = mtrDeleteEventUserRef(dataConnect, mtrDeleteEventUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.EventUser_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.EventUser_delete);
});
```

## mtrDeleteUserOrganisation
You can execute the `mtrDeleteUserOrganisation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
mtrDeleteUserOrganisation(vars: MtrDeleteUserOrganisationVariables): MutationPromise<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;

interface MtrDeleteUserOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrDeleteUserOrganisationVariables): MutationRef<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;
}
export const mtrDeleteUserOrganisationRef: MtrDeleteUserOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
mtrDeleteUserOrganisation(dc: DataConnect, vars: MtrDeleteUserOrganisationVariables): MutationPromise<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;

interface MtrDeleteUserOrganisationRef {
  ...
  (dc: DataConnect, vars: MtrDeleteUserOrganisationVariables): MutationRef<MtrDeleteUserOrganisationData, MtrDeleteUserOrganisationVariables>;
}
export const mtrDeleteUserOrganisationRef: MtrDeleteUserOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the mtrDeleteUserOrganisationRef:
```typescript
const name = mtrDeleteUserOrganisationRef.operationName;
console.log(name);
```

### Variables
The `mtrDeleteUserOrganisation` mutation requires an argument of type `MtrDeleteUserOrganisationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MtrDeleteUserOrganisationVariables {
  organisationID: UUIDString;
}
```
### Return Type
Recall that executing the `mtrDeleteUserOrganisation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MtrDeleteUserOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MtrDeleteUserOrganisationData {
  Organisation_delete?: tblOrganisation_Key | null;
}
```
### Using `mtrDeleteUserOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, mtrDeleteUserOrganisation, MtrDeleteUserOrganisationVariables } from '@dataconnect/generated';

// The `mtrDeleteUserOrganisation` mutation requires an argument of type `MtrDeleteUserOrganisationVariables`:
const mtrDeleteUserOrganisationVars: MtrDeleteUserOrganisationVariables = {
  organisationID: ..., 
};

// Call the `mtrDeleteUserOrganisation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await mtrDeleteUserOrganisation(mtrDeleteUserOrganisationVars);
// Variables can be defined inline as well.
const { data } = await mtrDeleteUserOrganisation({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await mtrDeleteUserOrganisation(dataConnect, mtrDeleteUserOrganisationVars);

console.log(data.Organisation_delete);

// Or, you can use the `Promise` API.
mtrDeleteUserOrganisation(mtrDeleteUserOrganisationVars).then((response) => {
  const data = response.data;
  console.log(data.Organisation_delete);
});
```

### Using `mtrDeleteUserOrganisation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, mtrDeleteUserOrganisationRef, MtrDeleteUserOrganisationVariables } from '@dataconnect/generated';

// The `mtrDeleteUserOrganisation` mutation requires an argument of type `MtrDeleteUserOrganisationVariables`:
const mtrDeleteUserOrganisationVars: MtrDeleteUserOrganisationVariables = {
  organisationID: ..., 
};

// Call the `mtrDeleteUserOrganisationRef()` function to get a reference to the mutation.
const ref = mtrDeleteUserOrganisationRef(mtrDeleteUserOrganisationVars);
// Variables can be defined inline as well.
const ref = mtrDeleteUserOrganisationRef({ organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = mtrDeleteUserOrganisationRef(dataConnect, mtrDeleteUserOrganisationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Organisation_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisation_delete);
});
```

## qryAddOrganisation
You can execute the `qryAddOrganisation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
qryAddOrganisation(vars: QryAddOrganisationVariables): MutationPromise<QryAddOrganisationData, QryAddOrganisationVariables>;

interface QryAddOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: QryAddOrganisationVariables): MutationRef<QryAddOrganisationData, QryAddOrganisationVariables>;
}
export const qryAddOrganisationRef: QryAddOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
qryAddOrganisation(dc: DataConnect, vars: QryAddOrganisationVariables): MutationPromise<QryAddOrganisationData, QryAddOrganisationVariables>;

interface QryAddOrganisationRef {
  ...
  (dc: DataConnect, vars: QryAddOrganisationVariables): MutationRef<QryAddOrganisationData, QryAddOrganisationVariables>;
}
export const qryAddOrganisationRef: QryAddOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the qryAddOrganisationRef:
```typescript
const name = qryAddOrganisationRef.operationName;
console.log(name);
```

### Variables
The `qryAddOrganisation` mutation requires an argument of type `QryAddOrganisationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface QryAddOrganisationVariables {
  name: string;
  type: string;
  description: string;
}
```
### Return Type
Recall that executing the `qryAddOrganisation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `QryAddOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface QryAddOrganisationData {
  Organisation_insert: tblOrganisation_Key;
}
```
### Using `qryAddOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, qryAddOrganisation, QryAddOrganisationVariables } from '@dataconnect/generated';

// The `qryAddOrganisation` mutation requires an argument of type `QryAddOrganisationVariables`:
const qryAddOrganisationVars: QryAddOrganisationVariables = {
  name: ..., 
  type: ..., 
  description: ..., 
};

// Call the `qryAddOrganisation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await qryAddOrganisation(qryAddOrganisationVars);
// Variables can be defined inline as well.
const { data } = await qryAddOrganisation({ name: ..., type: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await qryAddOrganisation(dataConnect, qryAddOrganisationVars);

console.log(data.Organisation_insert);

// Or, you can use the `Promise` API.
qryAddOrganisation(qryAddOrganisationVars).then((response) => {
  const data = response.data;
  console.log(data.Organisation_insert);
});
```

### Using `qryAddOrganisation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, qryAddOrganisationRef, QryAddOrganisationVariables } from '@dataconnect/generated';

// The `qryAddOrganisation` mutation requires an argument of type `QryAddOrganisationVariables`:
const qryAddOrganisationVars: QryAddOrganisationVariables = {
  name: ..., 
  type: ..., 
  description: ..., 
};

// Call the `qryAddOrganisationRef()` function to get a reference to the mutation.
const ref = qryAddOrganisationRef(qryAddOrganisationVars);
// Variables can be defined inline as well.
const ref = qryAddOrganisationRef({ name: ..., type: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = qryAddOrganisationRef(dataConnect, qryAddOrganisationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Organisation_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Organisation_insert);
});
```

## AddOrganisationEvent
You can execute the `AddOrganisationEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addOrganisationEvent(vars: AddOrganisationEventVariables): MutationPromise<AddOrganisationEventData, AddOrganisationEventVariables>;

interface AddOrganisationEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddOrganisationEventVariables): MutationRef<AddOrganisationEventData, AddOrganisationEventVariables>;
}
export const addOrganisationEventRef: AddOrganisationEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addOrganisationEvent(dc: DataConnect, vars: AddOrganisationEventVariables): MutationPromise<AddOrganisationEventData, AddOrganisationEventVariables>;

interface AddOrganisationEventRef {
  ...
  (dc: DataConnect, vars: AddOrganisationEventVariables): MutationRef<AddOrganisationEventData, AddOrganisationEventVariables>;
}
export const addOrganisationEventRef: AddOrganisationEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addOrganisationEventRef:
```typescript
const name = addOrganisationEventRef.operationName;
console.log(name);
```

### Variables
The `AddOrganisationEvent` mutation requires an argument of type `AddOrganisationEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `AddOrganisationEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddOrganisationEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddOrganisationEventData {
  Event_insert: tblEvent_Key;
}
```
### Using `AddOrganisationEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addOrganisationEvent, AddOrganisationEventVariables } from '@dataconnect/generated';

// The `AddOrganisationEvent` mutation requires an argument of type `AddOrganisationEventVariables`:
const addOrganisationEventVars: AddOrganisationEventVariables = {
  title: ..., 
  type: ..., 
  startTime: ..., 
  endTime: ..., 
  description: ..., 
  locationAddress: ..., 
  volunteersNeeded: ..., 
  organisationID: ..., 
};

// Call the `addOrganisationEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addOrganisationEvent(addOrganisationEventVars);
// Variables can be defined inline as well.
const { data } = await addOrganisationEvent({ title: ..., type: ..., startTime: ..., endTime: ..., description: ..., locationAddress: ..., volunteersNeeded: ..., organisationID: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addOrganisationEvent(dataConnect, addOrganisationEventVars);

console.log(data.Event_insert);

// Or, you can use the `Promise` API.
addOrganisationEvent(addOrganisationEventVars).then((response) => {
  const data = response.data;
  console.log(data.Event_insert);
});
```

### Using `AddOrganisationEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addOrganisationEventRef, AddOrganisationEventVariables } from '@dataconnect/generated';

// The `AddOrganisationEvent` mutation requires an argument of type `AddOrganisationEventVariables`:
const addOrganisationEventVars: AddOrganisationEventVariables = {
  title: ..., 
  type: ..., 
  startTime: ..., 
  endTime: ..., 
  description: ..., 
  locationAddress: ..., 
  volunteersNeeded: ..., 
  organisationID: ..., 
};

// Call the `addOrganisationEventRef()` function to get a reference to the mutation.
const ref = addOrganisationEventRef(addOrganisationEventVars);
// Variables can be defined inline as well.
const ref = addOrganisationEventRef({ title: ..., type: ..., startTime: ..., endTime: ..., description: ..., locationAddress: ..., volunteersNeeded: ..., organisationID: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addOrganisationEventRef(dataConnect, addOrganisationEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.Event_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.Event_insert);
});
```

## mtrAddUserOrganisation
You can execute the `mtrAddUserOrganisation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
mtrAddUserOrganisation(vars: MtrAddUserOrganisationVariables): MutationPromise<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;

interface MtrAddUserOrganisationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrAddUserOrganisationVariables): MutationRef<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
}
export const mtrAddUserOrganisationRef: MtrAddUserOrganisationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
mtrAddUserOrganisation(dc: DataConnect, vars: MtrAddUserOrganisationVariables): MutationPromise<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;

interface MtrAddUserOrganisationRef {
  ...
  (dc: DataConnect, vars: MtrAddUserOrganisationVariables): MutationRef<MtrAddUserOrganisationData, MtrAddUserOrganisationVariables>;
}
export const mtrAddUserOrganisationRef: MtrAddUserOrganisationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the mtrAddUserOrganisationRef:
```typescript
const name = mtrAddUserOrganisationRef.operationName;
console.log(name);
```

### Variables
The `mtrAddUserOrganisation` mutation requires an argument of type `MtrAddUserOrganisationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MtrAddUserOrganisationVariables {
  organisationID: UUIDString;
  preferredWeeklyHours: number;
  preferredWeeklyDays: string;
}
```
### Return Type
Recall that executing the `mtrAddUserOrganisation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MtrAddUserOrganisationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MtrAddUserOrganisationData {
  UserOrganisation_insert: tblUserOrganisation_Key;
}
```
### Using `mtrAddUserOrganisation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, mtrAddUserOrganisation, MtrAddUserOrganisationVariables } from '@dataconnect/generated';

// The `mtrAddUserOrganisation` mutation requires an argument of type `MtrAddUserOrganisationVariables`:
const mtrAddUserOrganisationVars: MtrAddUserOrganisationVariables = {
  organisationID: ..., 
  preferredWeeklyHours: ..., 
  preferredWeeklyDays: ..., 
};

// Call the `mtrAddUserOrganisation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await mtrAddUserOrganisation(mtrAddUserOrganisationVars);
// Variables can be defined inline as well.
const { data } = await mtrAddUserOrganisation({ organisationID: ..., preferredWeeklyHours: ..., preferredWeeklyDays: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await mtrAddUserOrganisation(dataConnect, mtrAddUserOrganisationVars);

console.log(data.UserOrganisation_insert);

// Or, you can use the `Promise` API.
mtrAddUserOrganisation(mtrAddUserOrganisationVars).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_insert);
});
```

### Using `mtrAddUserOrganisation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, mtrAddUserOrganisationRef, MtrAddUserOrganisationVariables } from '@dataconnect/generated';

// The `mtrAddUserOrganisation` mutation requires an argument of type `MtrAddUserOrganisationVariables`:
const mtrAddUserOrganisationVars: MtrAddUserOrganisationVariables = {
  organisationID: ..., 
  preferredWeeklyHours: ..., 
  preferredWeeklyDays: ..., 
};

// Call the `mtrAddUserOrganisationRef()` function to get a reference to the mutation.
const ref = mtrAddUserOrganisationRef(mtrAddUserOrganisationVars);
// Variables can be defined inline as well.
const ref = mtrAddUserOrganisationRef({ organisationID: ..., preferredWeeklyHours: ..., preferredWeeklyDays: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = mtrAddUserOrganisationRef(dataConnect, mtrAddUserOrganisationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.UserOrganisation_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.UserOrganisation_insert);
});
```

## mtrAddUserToEvent
You can execute the `mtrAddUserToEvent` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
mtrAddUserToEvent(vars: MtrAddUserToEventVariables): MutationPromise<MtrAddUserToEventData, MtrAddUserToEventVariables>;

interface MtrAddUserToEventRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MtrAddUserToEventVariables): MutationRef<MtrAddUserToEventData, MtrAddUserToEventVariables>;
}
export const mtrAddUserToEventRef: MtrAddUserToEventRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
mtrAddUserToEvent(dc: DataConnect, vars: MtrAddUserToEventVariables): MutationPromise<MtrAddUserToEventData, MtrAddUserToEventVariables>;

interface MtrAddUserToEventRef {
  ...
  (dc: DataConnect, vars: MtrAddUserToEventVariables): MutationRef<MtrAddUserToEventData, MtrAddUserToEventVariables>;
}
export const mtrAddUserToEventRef: MtrAddUserToEventRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the mtrAddUserToEventRef:
```typescript
const name = mtrAddUserToEventRef.operationName;
console.log(name);
```

### Variables
The `mtrAddUserToEvent` mutation requires an argument of type `MtrAddUserToEventVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MtrAddUserToEventVariables {
  eventID: UUIDString;
  volunteerType: string;
  hoursWorked?: number | null;
}
```
### Return Type
Recall that executing the `mtrAddUserToEvent` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MtrAddUserToEventData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MtrAddUserToEventData {
  EventUser_insert: tblEventUser_Key;
}
```
### Using `mtrAddUserToEvent`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, mtrAddUserToEvent, MtrAddUserToEventVariables } from '@dataconnect/generated';

// The `mtrAddUserToEvent` mutation requires an argument of type `MtrAddUserToEventVariables`:
const mtrAddUserToEventVars: MtrAddUserToEventVariables = {
  eventID: ..., 
  volunteerType: ..., 
  hoursWorked: ..., // optional
};

// Call the `mtrAddUserToEvent()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await mtrAddUserToEvent(mtrAddUserToEventVars);
// Variables can be defined inline as well.
const { data } = await mtrAddUserToEvent({ eventID: ..., volunteerType: ..., hoursWorked: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await mtrAddUserToEvent(dataConnect, mtrAddUserToEventVars);

console.log(data.EventUser_insert);

// Or, you can use the `Promise` API.
mtrAddUserToEvent(mtrAddUserToEventVars).then((response) => {
  const data = response.data;
  console.log(data.EventUser_insert);
});
```

### Using `mtrAddUserToEvent`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, mtrAddUserToEventRef, MtrAddUserToEventVariables } from '@dataconnect/generated';

// The `mtrAddUserToEvent` mutation requires an argument of type `MtrAddUserToEventVariables`:
const mtrAddUserToEventVars: MtrAddUserToEventVariables = {
  eventID: ..., 
  volunteerType: ..., 
  hoursWorked: ..., // optional
};

// Call the `mtrAddUserToEventRef()` function to get a reference to the mutation.
const ref = mtrAddUserToEventRef(mtrAddUserToEventVars);
// Variables can be defined inline as well.
const ref = mtrAddUserToEventRef({ eventID: ..., volunteerType: ..., hoursWorked: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = mtrAddUserToEventRef(dataConnect, mtrAddUserToEventVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.EventUser_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.EventUser_insert);
});
```

