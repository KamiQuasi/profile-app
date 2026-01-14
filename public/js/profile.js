import "@rhds/elements/rh-switch/rh-switch.js";
import "@rhds/elements/rh-accordion/rh-accordion.js";
import "@rhds/elements/rh-avatar/rh-avatar.js";
import "@rhds/elements/rh-badge/rh-badge.js";
import "@rhds/elements/rh-tabs/rh-tabs.js";

// Profile Manager using rdflib.js
// Note: We use $rdf.sym() for explicit URIs instead of namespace functions
// for better compatibility with rdflib.js parsing

// Field definitions organized by group
const fieldGroups = {
  login: {
    title: 'Log-in',
    fields: [
      { property: 'username', label: 'Username', type: 'text', readonly: true },
      { property: 'email', label: 'Email', type: 'email' }
    ]
  },
  personal: {
    title: 'Personal Information',
    fields: [
      { property: 'greeting', label: 'Greeting/Title', type: 'select', options: ['', 'Mr.', 'Ms.', 'Mrs.', 'Dr.', 'Prof.'] },
      { property: 'firstName', label: 'First Name', type: 'text' },
      { property: 'lastName', label: 'Last Name', type: 'text' },
      { property: 'bio', label: 'Bio', type: 'textarea' },
      { property: 'country', label: 'Country/Region', type: 'text' },
      { property: 'addressLine1', label: 'Address Line 1', type: 'text' },
      { property: 'addressLine2', label: 'Address Line 2', type: 'text' },
      { property: 'city', label: 'City', type: 'text' },
      { property: 'state', label: 'State', type: 'text' },
      { property: 'postalCode', label: 'Postal Code', type: 'text' },
      { property: 'phoneNumber', label: 'Phone Number', type: 'tel' },
      { property: 'faxNumber', label: 'Fax Number', type: 'tel' }
    ]
  },
  company: {
    title: 'Company',
    fields: [
      { property: 'company', label: 'Company', type: 'text' },
      { property: 'companyDisplay', label: 'Company Display Name', type: 'text' },
      { property: 'jobTitle', label: 'Job Title', type: 'text' },
      { property: 'department', label: 'Department', type: 'text' },
      { property: 'industry', label: 'Industry', type: 'text' },
      { property: 'companyAddress', label: 'Company Address', type: 'textarea' }
    ]
  },
  'profile-details': {
    title: 'Profile Details',
    fields: [
      { property: 'profileImage', label: 'Profile Image', type: 'avatar' },
      { property: 'experienceLevel', label: 'Experience Level', type: 'select', options: ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert'] },
      { property: 'certifications', label: 'Certifications', type: 'chips' },
      { property: 'badges', label: 'Badges', type: 'badges' },
      { property: 'productsFollowing', label: 'Products Following', type: 'chips' },
      { property: 'technologyInterests', label: 'Technology Interests', type: 'chips' },
      { property: 'topicInterests', label: 'Topic Interests', type: 'chips' }
    ]
  },
  internal: {
    title: 'Internal Data',
    fields: [
      { property: 'journeyStage', label: 'Journey Stage', type: 'text', readonly: true },
      { property: 'subscriptionLevel', label: 'Subscription Level', type: 'tag' },
      { property: 'technologiesUsed', label: 'Technologies Used', type: 'chips' }
    ]
  },
  languages: {
    title: 'Languages',
    fields: [
      { property: 'primaryLanguage', label: 'Primary Language', type: 'language-select' },
      { property: 'secondaryLanguage', label: 'Secondary Language', type: 'language-select' }
    ]
  },
  theme: {
    title: 'Site Theme',
    fields: [
      { property: 'defaultColorScheme', label: 'Default Color Scheme', type: 'theme-tiles' },
      { property: 'siteThemeRedhat', label: 'redhat.com', type: 'theme-select' },
      { property: 'siteThemeDocs', label: 'docs.redhat.com', type: 'theme-select' },
      { property: 'siteThemeConsole', label: 'console.redhat.com', type: 'theme-select' },
      { property: 'siteThemeAccess', label: 'access.redhat.com', type: 'theme-select' },
      { property: 'siteThemeConnect', label: 'connect.redhat.com', type: 'theme-select' }
    ]
  },
  workflow: {
    title: 'Workflow',
    fields: [
      { property: 'defaultLandingPage', label: 'Default Landing Page', type: 'url' },
      { property: 'textFormat', label: 'Text Format', type: 'select', options: ['plain', 'markdown', 'html'] },
      { property: 'fileDownloadFormat', label: 'File Download Format', type: 'select', options: ['pdf', 'epub', 'html'] },
      { property: 'preferredEncoding', label: 'Preferred Encoding', type: 'select', options: ['utf-8', 'utf-16', 'iso-8859-1'] }
    ]
  },
  communication: {
    title: 'Communication Preferences',
    fields: [
      { property: 'docsPreferences', label: 'Documentation Updates (docs.redhat.com)', type: 'switch' },
      { property: 'consolePreferences', label: 'Console Notifications (console.redhat.com)', type: 'switch' },
      { property: 'tvPreferences', label: 'Red Hat TV Updates (tv.redhat.com)', type: 'switch' },
      { property: 'portalPreferences', label: 'Portal Notifications (access.redhat.com)', type: 'switch' },
      { property: 'partnerPreferences', label: 'Partner Updates (connect.redhat.com)', type: 'switch' },
      { property: 'eventsPreferences', label: 'Event Notifications (events.redhat.com)', type: 'switch' }
    ]
  },
  activity: {
    title: 'Activity',
    isActivityPage: true
  }
};

// Visibility settings from ontology
const visibilityDefaults = {
  username: 'private',
  email: 'private',
  greeting: 'private',
  firstName: 'private',
  lastName: 'private',
  bio: 'public',
  country: 'private',
  addressLine1: 'private',
  addressLine2: 'private',
  postalCode: 'private',
  city: 'private',
  state: 'private',
  phoneNumber: 'private',
  faxNumber: 'private',
  company: 'private',
  companyDisplay: 'public',
  jobTitle: 'public',
  department: 'private',
  industry: 'private',
  companyAddress: 'private',
  profileImage: 'public',
  certifications: 'public',
  badges: 'public',
  experienceLevel: 'public',
  productsFollowing: 'private',
  technologyInterests: 'public',
  topicInterests: 'public',
  journeyStage: 'private',
  subscriptionLevel: 'private',
  technologiesUsed: 'private',
  primaryLanguage: 'private',
  secondaryLanguage: 'private',
  defaultColorScheme: 'private',
  siteThemeRedhat: 'private',
  siteThemeDocs: 'private',
  siteThemeConsole: 'private',
  siteThemeAccess: 'private',
  siteThemeConnect: 'private',
  defaultLandingPage: 'private',
  textFormat: 'private',
  fileDownloadFormat: 'private',
  preferredEncoding: 'private',
  docsPreferences: 'private',
  consolePreferences: 'private',
  tvPreferences: 'private',
  portalPreferences: 'private',
  partnerPreferences: 'private',
  eventsPreferences: 'private'
};

// Language options
const languages = [
  { code: '', label: 'Select...' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Spanish' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'ja', label: 'Japanese' },
  { code: 'zh', label: 'Chinese' },
  { code: 'ko', label: 'Korean' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'hi', label: 'Hindi' },
  { code: 'ga', label: 'Irish' }
];

class ProfileManager {
  constructor() {
    this.store = $rdf.graph();
    this.profileData = {};
    this.visibilitySettings = {}; // Track user-adjusted visibility
    this.container = document.getElementById('field-container');
    this.currentGroup = this.container?.dataset.group || 'login';
    this.currentProfile = this.container?.dataset.profile || 'alice-chen';
  }

  async init() {
    await this.loadProfile();
    this.render();
  }

  async loadProfile() {
    try {
      const response = await fetch(`/profiles/${this.currentProfile}.ttl`);
      const turtleData = await response.text();

      $rdf.parse(turtleData, this.store, `http://redhat.com/users/${this.currentProfile}`, 'text/turtle');

      // Extract profile data
      const profileUri = $rdf.sym(`http://redhat.com/users/${this.currentProfile}`);

      // Get all properties
      const statements = this.store.statementsMatching(profileUri, null, null);

      statements.forEach(stmt => {
        const predicate = stmt.predicate.value;
        const propertyName = predicate.split('#')[1];

        if (propertyName) {
          const value = stmt.object.value;

          // Handle multi-value properties
          if (this.profileData[propertyName]) {
            if (Array.isArray(this.profileData[propertyName])) {
              this.profileData[propertyName].push(value);
            } else {
              this.profileData[propertyName] = [this.profileData[propertyName], value];
            }
          } else {
            this.profileData[propertyName] = value;
          }
        }
      });

    } catch (error) {
      console.error('Error loading profile:', error);
    }
  }

  getValue(property) {
    return this.profileData[property] || '';
  }

  getValues(property) {
    const value = this.profileData[property];
    if (Array.isArray(value)) return value;
    if (value) return [value];
    return [];
  }

  getVisibility(property) {
    // Check user-adjusted settings first, then fall back to defaults
    if (this.visibilitySettings.hasOwnProperty(property)) {
      return this.visibilitySettings[property];
    }
    return visibilityDefaults[property] || 'private';
  }

  setVisibility(property, isPublic) {
    this.visibilitySettings[property] = isPublic ? 'public' : 'private';
  }

  renderVisibilityToggle(property) {
    const visibility = this.getVisibility(property);
    const isPublic = visibility === 'public';
    const toggleId = `visibility-${property}`;

    return `
      <div class="visibility-toggle">
        <rh-switch
          id="${toggleId}"
          data-property="${property}"
          ${isPublic ? 'checked' : ''}
          class="visibility-switch"
        >
          <span slot="on">Public</span>
          <span slot="off">Private</span>
        </rh-switch>
      </div>
    `;
  }

  renderField(field) {
    const value = this.getValue(field.property);
    const values = this.getValues(field.property);
    const fieldId = `field-${field.property}`;
    const visibilityToggle = this.renderVisibilityToggle(field.property);

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
      case 'url':
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <input type="${field.type}" id="${fieldId}" value="${this.escapeHtml(value)}" ${field.readonly ? 'readonly' : ''} />
          </div>
        `;

      case 'textarea':
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <textarea id="${fieldId}" rows="4">${this.escapeHtml(value)}</textarea>
          </div>
        `;

      case 'select':
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <select id="${fieldId}">
              ${field.options.map(opt => `
                <option value="${opt}" ${value === opt ? 'selected' : ''}>${opt || 'Select...'}</option>
              `).join('')}
            </select>
          </div>
        `;

      case 'language-select':
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <select id="${fieldId}">
              ${languages.map(lang => `
                <option value="${lang.code}" ${value === lang.code ? 'selected' : ''}>${lang.label}</option>
              `).join('')}
            </select>
          </div>
        `;

      case 'theme-select':
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <select id="${fieldId}">
              <option value="default" ${value === 'default' ? 'selected' : ''}>Default</option>
              <option value="light" ${value === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${value === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </div>
        `;

      case 'theme-tiles':
        return `
          <div class="field-container">
            <div class="field-header">
              <label>${field.label}</label>
              ${visibilityToggle}
            </div>
            <rh-tile-group radio>
              <rh-tile ${value === 'light' ? 'checked' : ''}>
                <rh-icon slot="icon" set="standard" icon="sun"></rh-icon>
                Light
              </rh-tile>
              <rh-tile ${value === 'dark' ? 'checked' : ''}>
                <rh-icon slot="icon" set="standard" icon="moon"></rh-icon>
                Dark
              </rh-tile>
              <rh-tile ${value === 'system' ? 'checked' : ''}>
                <rh-icon slot="icon" set="standard" icon="desktop"></rh-icon>
                System
              </rh-tile>
            </rh-tile-group>
          </div>
        `;

      case 'switch':
        const isChecked = value === 'true' || value === true;
        return `
          <div class="field-container switch-container">
            <div class="field-header">
              <div class="switch-label-group">
                <rh-switch id="${fieldId}" ${isChecked ? 'checked' : ''}>
                  <span slot="on">Subscribed</span>
                  <span slot="off">Unsubscribed</span>
                </rh-switch>
                <label for="${fieldId}">${field.label}</label>
              </div>
              ${visibilityToggle}
            </div>
          </div>
        `;

      case 'chips':
        return `
          <div class="field-container">
            <div class="field-header">
              <label>${field.label}</label>
              ${visibilityToggle}
            </div>
            <rh-chip-group>
              ${values.map(v => `<rh-chip>${this.escapeHtml(v)}</rh-chip>`).join('')}
            </rh-chip-group>
          </div>
        `;

      case 'badges':
        return `
          <div class="field-container">
            <div class="field-header">
              <label>${field.label}</label>
              ${visibilityToggle}
            </div>
            <div class="badge-group">
              ${values.map(v => `<rh-badge state="info">${this.escapeHtml(v)}</rh-badge>`).join('')}
            </div>
          </div>
        `;

      case 'tag':
        return `
          <div class="field-container">
            <div class="field-header">
              <label>${field.label}</label>
              ${visibilityToggle}
            </div>
            <rh-tag color="blue">${this.escapeHtml(value)}</rh-tag>
          </div>
        `;

      case 'avatar':
        const fullName = `${this.getValue('firstName')} ${this.getValue('lastName')}`.trim();
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <div class="avatar-container">
              <rh-avatar name="${this.escapeHtml(fullName)}" src="${this.escapeHtml(value)}"></rh-avatar>
              <input type="url" id="${fieldId}" value="${this.escapeHtml(value)}" placeholder="Image URL" />
            </div>
          </div>
        `;

      default:
        return `
          <div class="field-container">
            <div class="field-header">
              <label for="${fieldId}">${field.label}</label>
              ${visibilityToggle}
            </div>
            <input type="text" id="${fieldId}" value="${this.escapeHtml(value)}" />
          </div>
        `;
    }
  }

  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
  }

  render() {
    const group = fieldGroups[this.currentGroup];

    if (!group) {
      this.container.innerHTML = '<p>Unknown field group</p>';
      return;
    }

    // Special handling for activity page
    if (group.isActivityPage) {
      this.renderActivityPage();
      return;
    }

    const fieldsHtml = group.fields.map(field => this.renderField(field)).join('');

    this.container.innerHTML = fieldsHtml;

    // Attach event listeners for visibility toggles
    this.attachVisibilityListeners();
  }

  renderActivityPage() {
    const inboxActivities = this.getActivities('inbox');
    const outboxActivities = this.getActivities('outbox');
    const connections = this.getConnections();

    this.container.innerHTML = `
      <div class="activity-page">
        <!-- Connections Section -->
        <div class="activity-section">
          <h3>Connections</h3>
          <div class="connections-grid">
            ${connections.map(conn => this.renderConnection(conn)).join('')}
          </div>
        </div>

        <!-- Activity Tabs -->
        <div class="activity-section">
          <h3>Activity Stream</h3>
          <rh-tabs>
            <rh-tab slot="tab">Inbox</rh-tab>
            <rh-tab-panel>
              <div class="activity-list">
                ${inboxActivities.length > 0
                  ? inboxActivities.map(activity => this.renderActivity(activity, 'inbox')).join('')
                  : '<p class="no-activity">No inbox activities</p>'
                }
              </div>
            </rh-tab-panel>
            <rh-tab slot="tab">Outbox</rh-tab>
            <rh-tab-panel>
              <div class="activity-list">
                ${outboxActivities.length > 0
                  ? outboxActivities.map(activity => this.renderActivity(activity, 'outbox')).join('')
                  : '<p class="no-activity">No outbox activities</p>'
                }
              </div>
            </rh-tab-panel>
          </rh-tabs>
        </div>
      </div>
    `;
  }

  getActivities(type) {
    const activities = [];
    const collectionUri = $rdf.sym(`http://redhat.com/users/${this.currentProfile}/${type}`);

    // Get ordered items from the collection using store.any()
    const orderedItemsPred = $rdf.sym('https://www.w3.org/ns/activitystreams#orderedItems');
    const listNode = this.store.any(collectionUri, orderedItemsPred);

    if (listNode) {
      // Parse the RDF list - handle both Collection and BlankNode types
      const items = this.parseRdfList(listNode);

      items.forEach(itemUri => {
        const activity = this.parseActivity(itemUri);
        if (activity) {
          activities.push(activity);
        }
      });
    }

    // Sort by published date (newest first)
    activities.sort((a, b) => new Date(b.published) - new Date(a.published));

    return activities;
  }

  parseRdfList(listNode) {
    // rdflib.js parses RDF lists as Collection objects
    if (listNode.termType === 'Collection') {
      return listNode.elements || [];
    }

    // Fallback: handle as traditional RDF list with rdf:first/rdf:rest
    const items = [];
    let current = listNode;

    const rdfFirst = $rdf.sym('http://www.w3.org/1999/02/22-rdf-syntax-ns#first');
    const rdfRest = $rdf.sym('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest');
    const rdfNil = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#nil';

    while (current && current.value !== rdfNil) {
      const first = this.store.any(current, rdfFirst);
      const rest = this.store.any(current, rdfRest);

      if (first) {
        items.push(first);
      }

      current = rest;
    }

    return items;
  }

  parseActivity(activityUri) {
    // Use explicit URIs for predicates
    const rdfType = $rdf.sym('http://www.w3.org/1999/02/22-rdf-syntax-ns#type');
    const asActor = $rdf.sym('https://www.w3.org/ns/activitystreams#actor');
    const asSummary = $rdf.sym('https://www.w3.org/ns/activitystreams#summary');
    const asPublished = $rdf.sym('https://www.w3.org/ns/activitystreams#published');
    const asObject = $rdf.sym('https://www.w3.org/ns/activitystreams#object');
    const asContent = $rdf.sym('https://www.w3.org/ns/activitystreams#content');

    const typeStmt = this.store.any(activityUri, rdfType);
    const actorStmt = this.store.any(activityUri, asActor);
    const summaryStmt = this.store.any(activityUri, asSummary);
    const publishedStmt = this.store.any(activityUri, asPublished);
    const objectStmt = this.store.any(activityUri, asObject);

    if (!summaryStmt) return null;

    let activityType = 'Activity';
    if (typeStmt) {
      const typeValue = typeStmt.value;
      if (typeValue.includes('Follow')) activityType = 'Follow';
      else if (typeValue.includes('Like')) activityType = 'Like';
      else if (typeValue.includes('Create')) activityType = 'Create';
      else if (typeValue.includes('Announce')) activityType = 'Announce';
    }

    let actorName = '';
    if (actorStmt) {
      const actorId = actorStmt.value.split('/').pop();
      actorName = this.getProfileDisplayName(actorId);
    }

    // Try to get object content for messages
    let objectContent = '';
    if (objectStmt && objectStmt.termType === 'BlankNode') {
      const contentStmt = this.store.any(objectStmt, asContent);
      if (contentStmt) {
        objectContent = contentStmt.value;
      }
    }

    return {
      type: activityType,
      actor: actorName,
      actorUri: actorStmt ? actorStmt.value : '',
      summary: summaryStmt.value,
      published: publishedStmt ? publishedStmt.value : '',
      content: objectContent
    };
  }

  getProfileDisplayName(profileId) {
    const names = {
      'alice-chen': 'Alice Chen',
      'marcus-johnson': 'Marcus Johnson',
      'priya-sharma': 'Priya Sharma',
      'hans-mueller': 'Hans Mueller',
      'sarah-oconnor': "Sarah O'Connor",
      'medium-test': 'Medium Test',
      'large-test': 'Large Test'
    };
    return names[profileId] || profileId;
  }

  getProfileImage(profileId) {
    const images = {
      'alice-chen': 'https://randomuser.me/api/portraits/women/44.jpg',
      'marcus-johnson': 'https://randomuser.me/api/portraits/men/32.jpg',
      'priya-sharma': 'https://randomuser.me/api/portraits/women/68.jpg',
      'hans-mueller': 'https://randomuser.me/api/portraits/men/52.jpg',
      'sarah-oconnor': 'https://randomuser.me/api/portraits/women/76.jpg',
      'medium-test': 'https://randomuser.me/api/portraits/lego/1.jpg',
      'large-test': 'https://randomuser.me/api/portraits/lego/2.jpg'
    };
    return images[profileId] || '';
  }

  getConnections() {
    const connections = [];
    const profileUri = $rdf.sym(`http://redhat.com/users/${this.currentProfile}`);

    // Use explicit URIs for predicates
    const foafKnows = $rdf.sym('http://xmlns.com/foaf/0.1/knows');
    const rhpColleague = $rdf.sym('http://redhat.com/profile#colleague');
    const rhpMentor = $rdf.sym('http://redhat.com/profile#mentor');
    const rhpMentee = $rdf.sym('http://redhat.com/profile#mentee');
    const rhpCollaborator = $rdf.sym('http://redhat.com/profile#collaborator');

    // Get foaf:knows relationships
    const knowsStatements = this.store.statementsMatching(profileUri, foafKnows, null);
    knowsStatements.forEach(stmt => {
      const targetId = stmt.object.value.split('/').pop();
      const existing = connections.find(c => c.id === targetId);
      if (!existing) {
        connections.push({
          id: targetId,
          name: this.getProfileDisplayName(targetId),
          image: this.getProfileImage(targetId),
          relationships: ['knows']
        });
      }
    });

    // Get colleague relationships
    const colleagueStatements = this.store.statementsMatching(profileUri, rhpColleague, null);
    colleagueStatements.forEach(stmt => {
      const targetId = stmt.object.value.split('/').pop();
      const existing = connections.find(c => c.id === targetId);
      if (existing) {
        existing.relationships.push('colleague');
      } else {
        connections.push({
          id: targetId,
          name: this.getProfileDisplayName(targetId),
          image: this.getProfileImage(targetId),
          relationships: ['colleague']
        });
      }
    });

    // Get mentor relationships
    const mentorStatements = this.store.statementsMatching(profileUri, rhpMentor, null);
    mentorStatements.forEach(stmt => {
      const targetId = stmt.object.value.split('/').pop();
      const existing = connections.find(c => c.id === targetId);
      if (existing) {
        existing.relationships.push('mentor');
      } else {
        connections.push({
          id: targetId,
          name: this.getProfileDisplayName(targetId),
          image: this.getProfileImage(targetId),
          relationships: ['mentor']
        });
      }
    });

    // Get mentee relationships
    const menteeStatements = this.store.statementsMatching(profileUri, rhpMentee, null);
    menteeStatements.forEach(stmt => {
      const targetId = stmt.object.value.split('/').pop();
      const existing = connections.find(c => c.id === targetId);
      if (existing) {
        existing.relationships.push('mentee');
      } else {
        connections.push({
          id: targetId,
          name: this.getProfileDisplayName(targetId),
          image: this.getProfileImage(targetId),
          relationships: ['mentee']
        });
      }
    });

    // Get collaborator relationships
    const collaboratorStatements = this.store.statementsMatching(profileUri, rhpCollaborator, null);
    collaboratorStatements.forEach(stmt => {
      const targetId = stmt.object.value.split('/').pop();
      const existing = connections.find(c => c.id === targetId);
      if (existing) {
        existing.relationships.push('collaborator');
      } else {
        connections.push({
          id: targetId,
          name: this.getProfileDisplayName(targetId),
          image: this.getProfileImage(targetId),
          relationships: ['collaborator']
        });
      }
    });

    return connections;
  }

  renderConnection(connection) {
    const relationshipBadges = connection.relationships
      .filter(r => r !== 'knows')
      .map(r => `<rh-badge state="info">${r}</rh-badge>`)
      .join('');

    return `
      <div class="connection-card">
        <rh-avatar name="${this.escapeHtml(connection.name)}" src="${connection.image}"></rh-avatar>
        <div class="connection-info">
          <span class="connection-name">${this.escapeHtml(connection.name)}</span>
          <div class="connection-badges">
            ${relationshipBadges || '<rh-badge>connection</rh-badge>'}
          </div>
        </div>
      </div>
    `;
  }

  renderActivity(activity, type) {
    const icon = this.getActivityIcon(activity.type);
    const formattedDate = activity.published
      ? new Date(activity.published).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })
      : '';

    return `
      <div class="activity-item activity-${activity.type.toLowerCase()}">
        <div class="activity-icon">
          <rh-badge state="${this.getActivityBadgeState(activity.type)}">${icon}</rh-badge>
        </div>
        <div class="activity-content">
          <p class="activity-summary">${this.escapeHtml(activity.summary)}</p>
          ${activity.content ? `<p class="activity-message">"${this.escapeHtml(activity.content)}"</p>` : ''}
          <span class="activity-date">${formattedDate}</span>
        </div>
      </div>
    `;
  }

  getActivityIcon(type) {
    const icons = {
      'Follow': '+',
      'Like': '♥',
      'Create': '✎',
      'Announce': '📢',
      'Activity': '•'
    };
    return icons[type] || '•';
  }

  getActivityBadgeState(type) {
    const states = {
      'Follow': 'info',
      'Like': 'success',
      'Create': 'info',
      'Announce': 'warning',
      'Activity': 'neutral'
    };
    return states[type] || 'neutral';
  }

  attachVisibilityListeners() {
    const visibilitySwitches = this.container.querySelectorAll('.visibility-switch');

    visibilitySwitches.forEach(switchEl => {
      switchEl.addEventListener('change', (e) => {
        const property = e.target.dataset.property;
        const isPublic = e.target.checked;
        this.setVisibility(property, isPublic);
      });
    });
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const manager = new ProfileManager();
  manager.init();
});
