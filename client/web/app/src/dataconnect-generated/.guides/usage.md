# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { qryAddUser, qryEditUserDetails, qryDeleteAllUsers, qryAddOrganisation, addOrganisationEvent, qryUsers, qryUserDetails, qryOrganisations, qryOrganisationDetails, qryOrganisationEvents } from '@dataconnect/generated';


// Operation qryAddUser:  For variables, look at type QryAddUserVars in ../index.d.ts
const { data } = await QryAddUser(dataConnect, qryAddUserVars);

// Operation qryEditUserDetails:  For variables, look at type QryEditUserDetailsVars in ../index.d.ts
const { data } = await QryEditUserDetails(dataConnect, qryEditUserDetailsVars);

// Operation qryDeleteAllUsers: 
const { data } = await QryDeleteAllUsers(dataConnect);

// Operation qryAddOrganisation:  For variables, look at type QryAddOrganisationVars in ../index.d.ts
const { data } = await QryAddOrganisation(dataConnect, qryAddOrganisationVars);

// Operation AddOrganisationEvent:  For variables, look at type AddOrganisationEventVars in ../index.d.ts
const { data } = await AddOrganisationEvent(dataConnect, addOrganisationEventVars);

// Operation qryUsers: 
const { data } = await QryUsers(dataConnect);

// Operation qryUserDetails: 
const { data } = await QryUserDetails(dataConnect);

// Operation qryOrganisations: 
const { data } = await QryOrganisations(dataConnect);

// Operation qryOrganisationDetails:  For variables, look at type QryOrganisationDetailsVars in ../index.d.ts
const { data } = await QryOrganisationDetails(dataConnect, qryOrganisationDetailsVars);

// Operation qryOrganisationEvents:  For variables, look at type QryOrganisationEventsVars in ../index.d.ts
const { data } = await QryOrganisationEvents(dataConnect, qryOrganisationEventsVars);


```