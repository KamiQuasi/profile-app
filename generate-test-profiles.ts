// Script to generate test profiles with large activity streams

const activityTypes = ['Follow', 'Like', 'Create', 'Announce'];
const actors = ['alice-chen', 'marcus-johnson', 'priya-sharma', 'hans-mueller', 'sarah-oconnor'];

function generateActivity(index: number, type: 'inbox' | 'outbox', profileId: string): string {
  const activityType = activityTypes[index % activityTypes.length];
  const actor = type === 'inbox'
    ? actors[index % actors.length]
    : profileId;
  const target = type === 'outbox'
    ? actors[index % actors.length]
    : profileId;

  // Generate a date going back from 2024-01-15
  const baseDate = new Date('2024-01-15T12:00:00Z');
  baseDate.setMinutes(baseDate.getMinutes() - index);
  const dateStr = baseDate.toISOString();

  const activityId = `http://redhat.com/activities/${type}-${profileId}-${index + 1}`;

  let objectContent = '';
  let summary = '';

  switch (activityType) {
    case 'Follow':
      summary = type === 'inbox'
        ? `User ${index + 1} started following you`
        : `Started following user ${index + 1}`;
      objectContent = `    as:object <http://redhat.com/users/${target}> ;`;
      break;
    case 'Like':
      summary = type === 'inbox'
        ? `User ${index + 1} liked your content`
        : `Liked content item ${index + 1}`;
      objectContent = `    as:object <http://redhat.com/content/item-${index + 1}> ;`;
      break;
    case 'Create':
      summary = type === 'inbox'
        ? `User ${index + 1} created new content`
        : `Created content item ${index + 1}`;
      objectContent = `    as:object [
        a as:Article ;
        as:name "Content Item ${index + 1}"
    ] ;`;
      break;
    case 'Announce':
      summary = type === 'inbox'
        ? `User ${index + 1} shared an announcement`
        : `Shared announcement ${index + 1}`;
      objectContent = `    as:object [
        a as:Event ;
        as:name "Event ${index + 1}"
    ] ;`;
      break;
  }

  return `<${activityId}> a as:${activityType} ;
    as:actor <http://redhat.com/users/${actor}> ;
${objectContent}
    as:published "${dateStr}"^^xsd:dateTime ;
    as:summary "${summary}" .

`;
}

function generateProfile(profileId: string, displayName: string, activityCount: number): string {
  const header = `@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix rhp: <http://redhat.com/profile#> .
@prefix foaf: <http://xmlns.com/foaf/0.1/> .
@prefix as: <https://www.w3.org/ns/activitystreams#> .

<http://redhat.com/users/${profileId}> a rhp:RedHatProfile, foaf:Person ;
    # Login
    rhp:username "${profileId.replace('-', '')}" ;
    rhp:email "${profileId}@test.example.com" ;

    # Personal Information
    rhp:greeting "Mr." ;
    rhp:firstName "${displayName.split(' ')[0]}" ;
    rhp:lastName "${displayName.split(' ')[1]}" ;
    foaf:name "${displayName}" ;
    rhp:bio "Test profile for performance testing with ${activityCount * 2} total activities." ;
    rhp:country "Test Country" ;
    rhp:addressLine1 "123 Test Street" ;
    rhp:addressLine2 "Suite ${activityCount}" ;
    rhp:postalCode "12345" ;
    rhp:city "Test City" ;
    rhp:state "Test State" ;
    rhp:phoneNumber "+1-555-TEST-${activityCount}" ;

    # Company
    rhp:company "Test Company" ;
    rhp:companyDisplay "Test Co" ;
    rhp:jobTitle "Test Engineer" ;
    rhp:department "Quality Assurance" ;
    rhp:industry "Testing" ;
    rhp:companyAddress "123 Test Street, Test City" ;

    # Profile Details
    rhp:profileImage "https://randomuser.me/api/portraits/lego/${activityCount === 1000 ? 1 : 2}.jpg" ;
    foaf:img "https://randomuser.me/api/portraits/lego/${activityCount === 1000 ? 1 : 2}.jpg" ;
    rhp:certifications "Test Cert 1", "Test Cert 2" ;
    rhp:badges "Performance Tester", "Load Tester" ;
    rhp:experienceLevel "Expert" ;
    rhp:productsFollowing "RHEL", "OpenShift" ;
    rhp:technologyInterests "Testing", "Performance" ;
    rhp:topicInterests "Load Testing", "Stress Testing" ;

    # Internal Data
    rhp:journeyStage "Tester" ;
    rhp:subscriptionLevel "Test" ;
    rhp:technologiesUsed "Test Framework", "Load Tools" ;

    # Languages
    rhp:primaryLanguage "en" ;
    rhp:secondaryLanguage "test" ;

    # Site Theme
    rhp:defaultColorScheme "system" ;
    rhp:siteThemeRedhat "default" ;
    rhp:siteThemeDocs "default" ;
    rhp:siteThemeConsole "default" ;
    rhp:siteThemeAccess "default" ;
    rhp:siteThemeConnect "default" ;

    # Workflow
    rhp:defaultLandingPage "https://test.redhat.com" ;
    rhp:textFormat "plain" ;
    rhp:fileDownloadFormat "pdf" ;
    rhp:preferredEncoding "utf-8" ;

    # Communication Preferences
    rhp:docsPreferences true ;
    rhp:consolePreferences true ;
    rhp:tvPreferences false ;
    rhp:portalPreferences true ;
    rhp:partnerPreferences false ;
    rhp:eventsPreferences true ;

    # FOAF Social Connections
    foaf:knows <http://redhat.com/users/alice-chen> ;
    foaf:knows <http://redhat.com/users/marcus-johnson> ;
    foaf:knows <http://redhat.com/users/priya-sharma> ;
    rhp:colleague <http://redhat.com/users/alice-chen> ;
    rhp:collaborator <http://redhat.com/users/marcus-johnson> ;

    # ActivityPub Inbox
    rhp:inbox <http://redhat.com/users/${profileId}/inbox> ;
    # ActivityPub Outbox
    rhp:outbox <http://redhat.com/users/${profileId}/outbox> .

`;

  // Generate inbox collection
  let inboxUris = '';
  for (let i = 0; i < activityCount; i++) {
    inboxUris += `        <http://redhat.com/activities/inbox-${profileId}-${i + 1}>`;
    if (i < activityCount - 1) inboxUris += '\n';
  }

  const inboxCollection = `# ${displayName}'s Inbox (received activities)
<http://redhat.com/users/${profileId}/inbox> a as:OrderedCollection ;
    as:totalItems ${activityCount} ;
    as:orderedItems (
${inboxUris}
    ) .

`;

  // Generate inbox activities
  let inboxActivities = '';
  for (let i = 0; i < activityCount; i++) {
    inboxActivities += generateActivity(i, 'inbox', profileId);
  }

  // Generate outbox collection
  let outboxUris = '';
  for (let i = 0; i < activityCount; i++) {
    outboxUris += `        <http://redhat.com/activities/outbox-${profileId}-${i + 1}>`;
    if (i < activityCount - 1) outboxUris += '\n';
  }

  const outboxCollection = `# ${displayName}'s Outbox (sent activities)
<http://redhat.com/users/${profileId}/outbox> a as:OrderedCollection ;
    as:totalItems ${activityCount} ;
    as:orderedItems (
${outboxUris}
    ) .

`;

  // Generate outbox activities
  let outboxActivities = '';
  for (let i = 0; i < activityCount; i++) {
    outboxActivities += generateActivity(i, 'outbox', profileId);
  }

  return header + inboxCollection + inboxActivities + outboxCollection + outboxActivities;
}

// Generate Medium Test profile (1000 inbox + 1000 outbox)
console.log('Generating medium-test.ttl with 2000 activities...');
const mediumProfile = generateProfile('medium-test', 'Medium Test', 1000);
await Deno.writeTextFile('./profiles/medium-test.ttl', mediumProfile);
console.log('Created profiles/medium-test.ttl');

// Generate Large Test profile (10000 inbox + 10000 outbox)
console.log('Generating large-test.ttl with 20000 activities...');
const largeProfile = generateProfile('large-test', 'Large Test', 10000);
await Deno.writeTextFile('./profiles/large-test.ttl', largeProfile);
console.log('Created profiles/large-test.ttl');

console.log('Done!');
