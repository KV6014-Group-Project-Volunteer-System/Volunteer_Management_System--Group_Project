# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { qryUsers, qryUserDetails, qryOrganisations, qryOrganisationDetails, qryOrganisationEventsFuture, qryOrganisationEventsPast, qryUserOrganisation, retiredqryUserOrganisationMembership, qryUserOrganisationEvents, qryEventDetails } from '@dataconnect/generated';


// Operation qryUsers: 
const { data } = await QryUsers(dataConnect);

// Operation qryUserDetails: 
const { data } = await QryUserDetails(dataConnect);

// Operation qryOrganisations: 
const { data } = await QryOrganisations(dataConnect);

// Operation qryOrganisationDetails:  For variables, look at type QryOrganisationDetailsVars in ../index.d.ts
const { data } = await QryOrganisationDetails(dataConnect, qryOrganisationDetailsVars);

// Operation qryOrganisationEventsFuture:  For variables, look at type QryOrganisationEventsFutureVars in ../index.d.ts
const { data } = await QryOrganisationEventsFuture(dataConnect, qryOrganisationEventsFutureVars);

// Operation qryOrganisationEventsPast:  For variables, look at type QryOrganisationEventsPastVars in ../index.d.ts
const { data } = await QryOrganisationEventsPast(dataConnect, qryOrganisationEventsPastVars);

// Operation qryUserOrganisation: 
const { data } = await QryUserOrganisation(dataConnect);

// Operation RetiredqryUserOrganisationMembership:  For variables, look at type RetiredqryUserOrganisationMembershipVars in ../index.d.ts
const { data } = await RetiredqryUserOrganisationMembership(dataConnect, retiredqryUserOrganisationMembershipVars);

// Operation qryUserOrganisationEvents: 
const { data } = await QryUserOrganisationEvents(dataConnect);

// Operation qryEventDetails:  For variables, look at type QryEventDetailsVars in ../index.d.ts
const { data } = await QryEventDetails(dataConnect, qryEventDetailsVars);


```