import "@rhds/elements/rh-switch/rh-switch.js";
import "@rhds/elements/rh-accordion/rh-accordion.js";
import "@rhds/elements/rh-avatar/rh-avatar.js";
import "@rhds/elements/rh-badge/rh-badge.js";
import "@rhds/elements/rh-tabs/rh-tabs.js";
import "@rhds/elements/rh-tag/rh-tag.js";

// Profile Manager using rdflib.js
// Note: We use $rdf.sym() for explicit URIs instead of namespace functions
// for better compatibility with rdflib.js parsing

// Field definitions organized by group
const fieldGroups = {
  'user-information': {
    title: 'User Information',
    isUserInformationPage: true
  },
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
  // Preferences pages
  'preferences/system': {
    title: 'System Preferences',
    isSystemPreferencesPage: true
  },
  'preferences/communication': {
    title: 'Communication',
    isCommunicationPreferencesPage: true
  },
  activity: {
    title: 'Activity',
    isActivityPage: true
  },
  'learning-plan': {
    title: 'Learning Plan',
    isLearningPlanPage: true
  },
  // Settings pages
  'settings/accessibility': {
    title: 'Accessibility',
    isSettingsPlaceholder: true,
    description: 'Configure accessibility options to customize your experience.'
  },
  'settings/notifications': {
    title: 'Notifications',
    isSettingsPlaceholder: true,
    description: 'Manage how and when you receive notifications.'
  },
  'settings/permissions': {
    title: 'Permissions',
    isSettingsPlaceholder: true,
    description: 'Control what data and features applications can access.'
  },
  'settings/privacy': {
    title: 'Privacy and Data',
    isSettingsPlaceholder: true,
    description: 'Manage your privacy settings and data preferences.'
  },
  'settings/profile': {
    title: 'Profile',
    isSettingsProfilePage: true
  },
  'settings/tracking': {
    title: 'Tracking and Consent',
    isSettingsPlaceholder: true,
    description: 'Manage cookie preferences and tracking consent settings.'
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
    this.learningPlanStore = $rdf.graph();
    this.profileData = {};
    this.learningPlans = {};
    this.visibilitySettings = {}; // Track user-adjusted visibility
    this.container = document.getElementById('field-container');
    this.currentGroup = this.container?.dataset.group || 'login';
    this.currentProfile = this.container?.dataset.profile || 'alice-chen';
  }

  async init() {
    await this.loadProfile();
    // Load learning plans if on the learning plan page
    if (this.currentGroup === 'learning-plan') {
      await this.loadLearningPlans();
    }
    this.render();
  }

  async loadLearningPlans() {
    try {
      const response = await fetch('/ontology/learningplan.ttl');
      const turtleData = await response.text();

      $rdf.parse(turtleData, this.learningPlanStore, 'http://redhat.com/learningplan#', 'text/turtle');

      // Extract learning plan data
      const rhlpPrefix = 'http://redhat.com/learningplan#';
      const rdfType = $rdf.sym('http://www.w3.org/1999/02/22-rdf-syntax-ns#type');
      const rhlpLearningPlan = $rdf.sym(`${rhlpPrefix}LearningPlan`);
      const rhlpTitle = $rdf.sym(`${rhlpPrefix}title`);
      const rhlpUrl = $rdf.sym(`${rhlpPrefix}url`);
      const rhlpDescription = $rdf.sym(`${rhlpPrefix}description`);
      const rhlpHasContentType = $rdf.sym(`${rhlpPrefix}hasContentType`);
      const rhlpHasProduct = $rdf.sym(`${rhlpPrefix}hasProduct`);
      const rhlpHasTopic = $rdf.sym(`${rhlpPrefix}hasTopic`);
      const rdfsLabel = $rdf.sym('http://www.w3.org/2000/01/rdf-schema#label');

      // Find all learning plans
      const lpStatements = this.learningPlanStore.statementsMatching(null, rdfType, rhlpLearningPlan);

      lpStatements.forEach(stmt => {
        const lpUri = stmt.subject.value;
        const lpId = lpUri.split('#')[1];

        const title = this.learningPlanStore.any(stmt.subject, rhlpTitle);
        const url = this.learningPlanStore.any(stmt.subject, rhlpUrl);
        const description = this.learningPlanStore.any(stmt.subject, rhlpDescription);

        // Get tags (content type, products, topics)
        const contentTypes = this.learningPlanStore.statementsMatching(stmt.subject, rhlpHasContentType, null)
          .map(s => {
            const label = this.learningPlanStore.any(s.object, rdfsLabel);
            return label ? label.value : s.object.value.split('#')[1];
          });

        const products = this.learningPlanStore.statementsMatching(stmt.subject, rhlpHasProduct, null)
          .map(s => {
            const label = this.learningPlanStore.any(s.object, rdfsLabel);
            return label ? label.value : s.object.value.split('#')[1];
          });

        const topics = this.learningPlanStore.statementsMatching(stmt.subject, rhlpHasTopic, null)
          .map(s => {
            const label = this.learningPlanStore.any(s.object, rdfsLabel);
            return label ? label.value : s.object.value.split('#')[1];
          });

        this.learningPlans[lpId] = {
          id: lpId,
          uri: lpUri,
          title: title ? title.value : lpId,
          url: url ? url.value : '#',
          description: description ? description.value : '',
          contentTypes,
          products,
          topics
        };
      });

    } catch (error) {
      console.error('Error loading learning plans:', error);
    }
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
                <rh-icon slot="icon" set="standard" icon="dark-mode"></rh-icon>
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

    // Special handling for user information page
    if (group.isUserInformationPage) {
      this.renderUserInformationPage();
      return;
    }

    // Special handling for activity page
    if (group.isActivityPage) {
      this.renderActivityPage();
      return;
    }

    // Special handling for learning plan page
    if (group.isLearningPlanPage) {
      this.renderLearningPlanPage();
      return;
    }

    // Special handling for settings profile page
    if (group.isSettingsProfilePage) {
      this.renderSettingsProfilePage();
      return;
    }

    // Special handling for settings placeholder pages
    if (group.isSettingsPlaceholder) {
      this.renderSettingsPlaceholder(group);
      return;
    }

    // Special handling for system preferences page
    if (group.isSystemPreferencesPage) {
      this.renderSystemPreferencesPage();
      return;
    }

    // Special handling for communication preferences page
    if (group.isCommunicationPreferencesPage) {
      this.renderCommunicationPreferencesPage();
      return;
    }

    const fieldsHtml = group.fields.map(field => this.renderField(field)).join('');

    this.container.innerHTML = fieldsHtml;

    // Attach event listeners for visibility toggles
    this.attachVisibilityListeners();
  }

  renderUserInformationPage() {
    const profileUrl = new URL(window.location.href);
    const profileParam = profileUrl.searchParams.get('profile') || 'alice-chen';

    // Get profile image and name
    const profileImage = this.getValue('profileImage') || this.getProfileImage(this.currentProfile);
    const fullName = `${this.getValue('firstName')} ${this.getValue('lastName')}`.trim() || this.getProfileDisplayName(this.currentProfile);

    this.container.innerHTML = `
      <div class="user-information-page">
        <!-- Profile Header -->
        <div class="user-info-header">
          <rh-avatar name="${this.escapeHtml(fullName)}" src="${this.escapeHtml(profileImage)}"></rh-avatar>
          <div class="user-info-header-details">
            <h3 class="user-info-name">${this.escapeHtml(fullName)}</h3>
            <p class="user-info-title">${this.escapeHtml(this.getValue('jobTitle'))} ${this.getValue('company') ? `at ${this.escapeHtml(this.getValue('company'))}` : ''}</p>
          </div>
        </div>

        <!-- Login Section -->
        <div class="user-info-section">
          <div class="user-info-section-header">
            <h4>Log-in</h4>
            <a href="/login?profile=${profileParam}" class="edit-link">
              <rh-icon set="standard" icon="pencil"></rh-icon>
              Edit
            </a>
          </div>
          <div class="user-info-fields">
            ${this.renderReadOnlyField('Username', this.getValue('username'))}
            ${this.renderReadOnlyField('Email', this.getValue('email'))}
          </div>
        </div>

        <!-- Personal Information Section -->
        <div class="user-info-section">
          <div class="user-info-section-header">
            <h4>Personal Information</h4>
            <a href="/personal?profile=${profileParam}" class="edit-link">
              <rh-icon set="standard" icon="pencil"></rh-icon>
              Edit
            </a>
          </div>
          <div class="user-info-fields">
            ${this.renderReadOnlyField('Name', `${this.getValue('greeting')} ${this.getValue('firstName')} ${this.getValue('lastName')}`.trim())}
            ${this.renderReadOnlyField('Bio', this.getValue('bio'))}
            ${this.renderReadOnlyField('Country/Region', this.getValue('country'))}
            ${this.renderReadOnlyField('Address', this.formatAddress())}
            ${this.renderReadOnlyField('Phone', this.getValue('phoneNumber'))}
            ${this.getValue('faxNumber') ? this.renderReadOnlyField('Fax', this.getValue('faxNumber')) : ''}
          </div>
        </div>

        <!-- Company Section -->
        <div class="user-info-section">
          <div class="user-info-section-header">
            <h4>Company</h4>
            <a href="/company?profile=${profileParam}" class="edit-link">
              <rh-icon set="standard" icon="pencil"></rh-icon>
              Edit
            </a>
          </div>
          <div class="user-info-fields">
            ${this.renderReadOnlyField('Company', this.getValue('company'))}
            ${this.renderReadOnlyField('Display Name', this.getValue('companyDisplay'))}
            ${this.renderReadOnlyField('Job Title', this.getValue('jobTitle'))}
            ${this.renderReadOnlyField('Department', this.getValue('department'))}
            ${this.renderReadOnlyField('Industry', this.getValue('industry'))}
            ${this.renderReadOnlyField('Company Address', this.getValue('companyAddress'))}
          </div>
        </div>
      </div>
    `;
  }

  renderReadOnlyField(label, value) {
    if (!value) {
      return `
        <div class="user-info-field">
          <span class="user-info-label">${this.escapeHtml(label)}</span>
          <span class="user-info-value empty">Not provided</span>
        </div>
      `;
    }
    return `
      <div class="user-info-field">
        <span class="user-info-label">${this.escapeHtml(label)}</span>
        <span class="user-info-value">${this.escapeHtml(value)}</span>
      </div>
    `;
  }

  formatAddress() {
    const parts = [
      this.getValue('addressLine1'),
      this.getValue('addressLine2'),
      this.getValue('city'),
      this.getValue('state'),
      this.getValue('postalCode')
    ].filter(p => p);

    return parts.join(', ');
  }

  renderSettingsProfilePage() {
    const profileImage = this.getValue('profileImage') || this.getProfileImage(this.currentProfile);
    const fullName = `${this.getValue('firstName')} ${this.getValue('lastName')}`.trim() || this.getProfileDisplayName(this.currentProfile);
    const values = (property) => this.getValues(property);

    this.container.innerHTML = `
      <div class="settings-profile-page">
        <!-- Personal Information Section -->
        <div class="settings-section">
          <div class="settings-section-header">
            <h3>Personal Information</h3>
          </div>
          <div class="settings-section-content">
            <div class="settings-fields-grid">
              ${this.renderSettingsField('greeting', 'Greeting/Title', 'select', ['', 'Mr.', 'Ms.', 'Mrs.', 'Dr.', 'Prof.'])}
              ${this.renderSettingsField('firstName', 'First Name', 'text')}
              ${this.renderSettingsField('lastName', 'Last Name', 'text')}
            </div>
            <div class="settings-field-full">
              ${this.renderSettingsField('bio', 'Bio', 'textarea')}
            </div>
            <div class="settings-fields-grid">
              ${this.renderSettingsField('country', 'Country/Region', 'text')}
              ${this.renderSettingsField('addressLine1', 'Address Line 1', 'text')}
              ${this.renderSettingsField('addressLine2', 'Address Line 2', 'text')}
              ${this.renderSettingsField('city', 'City', 'text')}
              ${this.renderSettingsField('state', 'State', 'text')}
              ${this.renderSettingsField('postalCode', 'Postal Code', 'text')}
              ${this.renderSettingsField('phoneNumber', 'Phone Number', 'tel')}
              ${this.renderSettingsField('faxNumber', 'Fax Number', 'tel')}
            </div>
          </div>
        </div>

        <!-- Company Section -->
        <div class="settings-section">
          <div class="settings-section-header">
            <h3>Company</h3>
          </div>
          <div class="settings-section-content">
            <div class="settings-fields-grid">
              ${this.renderSettingsField('company', 'Company', 'text')}
              ${this.renderSettingsField('companyDisplay', 'Company Display Name', 'text')}
              ${this.renderSettingsField('jobTitle', 'Job Title', 'text')}
              ${this.renderSettingsField('department', 'Department', 'text')}
              ${this.renderSettingsField('industry', 'Industry', 'text')}
            </div>
            <div class="settings-field-full">
              ${this.renderSettingsField('companyAddress', 'Company Address', 'textarea')}
            </div>
          </div>
        </div>

        <!-- Profile Details Section -->
        <div class="settings-section">
          <div class="settings-section-header">
            <h3>Profile Details</h3>
          </div>
          <div class="settings-section-content">
            <div class="settings-avatar-field">
              <label>Profile Image</label>
              <div class="settings-avatar-container">
                <rh-avatar name="${this.escapeHtml(fullName)}" src="${this.escapeHtml(profileImage)}"></rh-avatar>
                <input type="url" id="field-profileImage" value="${this.escapeHtml(profileImage)}" placeholder="Image URL" />
              </div>
            </div>
            <div class="settings-fields-grid">
              ${this.renderSettingsField('experienceLevel', 'Experience Level', 'select', ['', 'Beginner', 'Intermediate', 'Advanced', 'Expert'])}
            </div>
            <div class="settings-chips-field">
              <label>Certifications</label>
              <rh-chip-group>
                ${values('certifications').map(v => `<rh-chip>${this.escapeHtml(v)}</rh-chip>`).join('')}
              </rh-chip-group>
            </div>
            <div class="settings-chips-field">
              <label>Badges</label>
              <div class="badge-group">
                ${values('badges').map(v => `<rh-badge state="info">${this.escapeHtml(v)}</rh-badge>`).join('')}
              </div>
            </div>
            <div class="settings-chips-field">
              <label>Products Following</label>
              <rh-chip-group>
                ${values('productsFollowing').map(v => `<rh-chip>${this.escapeHtml(v)}</rh-chip>`).join('')}
              </rh-chip-group>
            </div>
            <div class="settings-chips-field">
              <label>Technology Interests</label>
              <rh-chip-group>
                ${values('technologyInterests').map(v => `<rh-chip>${this.escapeHtml(v)}</rh-chip>`).join('')}
              </rh-chip-group>
            </div>
            <div class="settings-chips-field">
              <label>Topic Interests</label>
              <rh-chip-group>
                ${values('topicInterests').map(v => `<rh-chip>${this.escapeHtml(v)}</rh-chip>`).join('')}
              </rh-chip-group>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderSettingsField(property, label, type, options = null) {
    const value = this.getValue(property);
    const fieldId = `field-${property}`;

    switch (type) {
      case 'select':
        return `
          <div class="settings-field">
            <label for="${fieldId}">${label}</label>
            <select id="${fieldId}">
              ${options.map(opt => `
                <option value="${opt}" ${value === opt ? 'selected' : ''}>${opt || 'Select...'}</option>
              `).join('')}
            </select>
          </div>
        `;
      case 'textarea':
        return `
          <div class="settings-field">
            <label for="${fieldId}">${label}</label>
            <textarea id="${fieldId}" rows="3">${this.escapeHtml(value)}</textarea>
          </div>
        `;
      default:
        return `
          <div class="settings-field">
            <label for="${fieldId}">${label}</label>
            <input type="${type}" id="${fieldId}" value="${this.escapeHtml(value)}" />
          </div>
        `;
    }
  }

  renderSettingsPlaceholder(group) {
    this.container.innerHTML = `
      <div class="settings-placeholder-page">
        <div class="settings-placeholder-content">
          <rh-icon set="standard" icon="gear" class="placeholder-icon"></rh-icon>
          <h3>${group.title}</h3>
          <p>${group.description}</p>
          <p class="placeholder-note">This settings page is coming soon.</p>
        </div>
      </div>
    `;
  }

  renderSystemPreferencesPage() {
    this.container.innerHTML = `
      <div class="preferences-page">
        <!-- Languages Section -->
        <div class="preferences-section">
          <div class="preferences-section-header">
            <h3>Languages</h3>
          </div>
          <div class="preferences-section-content">
            <div class="preferences-fields-grid">
              ${this.renderPreferencesField('primaryLanguage', 'Primary Language', 'language-select')}
              ${this.renderPreferencesField('secondaryLanguage', 'Secondary Language', 'language-select')}
            </div>
          </div>
        </div>

        <!-- Site Theme Section -->
        <div class="preferences-section">
          <div class="preferences-section-header">
            <h3>Site Theme</h3>
          </div>
          <div class="preferences-section-content">
            <div class="preferences-theme-field">
              <label>Default Color Scheme</label>
              <div class="theme-tiles">
                ${this.renderThemeTile('light', 'Light', 'sun')}
                ${this.renderThemeTile('dark', 'Dark', 'dark-mode')}
                ${this.renderThemeTile('system', 'System', 'desktop')}
              </div>
            </div>
            <div class="preferences-fields-grid">
              ${this.renderPreferencesField('siteThemeRedhat', 'redhat.com', 'theme-select')}
              ${this.renderPreferencesField('siteThemeDocs', 'docs.redhat.com', 'theme-select')}
              ${this.renderPreferencesField('siteThemeConsole', 'console.redhat.com', 'theme-select')}
              ${this.renderPreferencesField('siteThemeAccess', 'access.redhat.com', 'theme-select')}
              ${this.renderPreferencesField('siteThemeConnect', 'connect.redhat.com', 'theme-select')}
            </div>
          </div>
        </div>

        <!-- Workflow Section -->
        <div class="preferences-section">
          <div class="preferences-section-header">
            <h3>Workflow</h3>
          </div>
          <div class="preferences-section-content">
            <div class="preferences-field-full">
              ${this.renderPreferencesField('defaultLandingPage', 'Default Landing Page', 'url')}
            </div>
            <div class="preferences-fields-grid">
              ${this.renderPreferencesField('textFormat', 'Text Format', 'select', ['plain', 'markdown', 'html'])}
              ${this.renderPreferencesField('fileDownloadFormat', 'File Download Format', 'select', ['pdf', 'epub', 'html'])}
              ${this.renderPreferencesField('preferredEncoding', 'Preferred Encoding', 'select', ['utf-8', 'utf-16', 'iso-8859-1'])}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderCommunicationPreferencesPage() {
    const renderSwitch = (property, label) => {
      const value = this.getValue(property);
      const isChecked = value === 'true' || value === true;
      const fieldId = `field-${property}`;

      return `
        <div class="communication-preference-item">
          <div class="communication-preference-info">
            <label for="${fieldId}">${label}</label>
          </div>
          <rh-switch id="${fieldId}" ${isChecked ? 'checked' : ''}>
            <span slot="on">Subscribed</span>
            <span slot="off">Unsubscribed</span>
          </rh-switch>
        </div>
      `;
    };

    this.container.innerHTML = `
      <div class="preferences-page">
        <div class="preferences-section">
          <div class="preferences-section-header">
            <h3>Communication Preferences</h3>
          </div>
          <div class="preferences-section-content">
            <p class="preferences-description">Choose which types of communications you'd like to receive from Red Hat.</p>
            <div class="communication-preferences-list">
              ${renderSwitch('docsPreferences', 'Documentation Updates (docs.redhat.com)')}
              ${renderSwitch('consolePreferences', 'Console Notifications (console.redhat.com)')}
              ${renderSwitch('tvPreferences', 'Red Hat TV Updates (tv.redhat.com)')}
              ${renderSwitch('portalPreferences', 'Portal Notifications (access.redhat.com)')}
              ${renderSwitch('partnerPreferences', 'Partner Updates (connect.redhat.com)')}
              ${renderSwitch('eventsPreferences', 'Event Notifications (events.redhat.com)')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  renderPreferencesField(property, label, type, options = null) {
    const value = this.getValue(property);
    const fieldId = `field-${property}`;

    switch (type) {
      case 'language-select':
        return `
          <div class="preferences-field">
            <label for="${fieldId}">${label}</label>
            <select id="${fieldId}">
              ${languages.map(lang => `
                <option value="${lang.code}" ${value === lang.code ? 'selected' : ''}>${lang.label}</option>
              `).join('')}
            </select>
          </div>
        `;
      case 'theme-select':
        return `
          <div class="preferences-field">
            <label for="${fieldId}">${label}</label>
            <select id="${fieldId}">
              <option value="default" ${value === 'default' ? 'selected' : ''}>Default</option>
              <option value="light" ${value === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${value === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </div>
        `;
      case 'select':
        return `
          <div class="preferences-field">
            <label for="${fieldId}">${label}</label>
            <select id="${fieldId}">
              ${options.map(opt => `
                <option value="${opt}" ${value === opt ? 'selected' : ''}>${opt}</option>
              `).join('')}
            </select>
          </div>
        `;
      case 'url':
        return `
          <div class="preferences-field">
            <label for="${fieldId}">${label}</label>
            <input type="url" id="${fieldId}" value="${this.escapeHtml(value)}" />
          </div>
        `;
      default:
        return `
          <div class="preferences-field">
            <label for="${fieldId}">${label}</label>
            <input type="text" id="${fieldId}" value="${this.escapeHtml(value)}" />
          </div>
        `;
    }
  }

  renderThemeTile(value, label, icon) {
    const currentValue = this.getValue('defaultColorScheme');
    const isSelected = currentValue === value;

    return `
      <div class="theme-tile ${isSelected ? 'selected' : ''}" data-value="${value}">
        <rh-icon set="standard" icon="${icon}"></rh-icon>
        <span>${label}</span>
      </div>
    `;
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

  renderLearningPlanPage() {
    const queueItems = this.getLearningPlanQueue();

    // Separate items by status
    const inProgress = queueItems.filter(item => item.progress !== 'not-started' && item.progress !== 'complete');
    const notStarted = queueItems.filter(item => item.progress === 'not-started');
    const completed = queueItems.filter(item => item.progress === 'complete');

    this.container.innerHTML = `
      <div class="learning-plan-page">
        ${inProgress.length > 0 ? `
          <div class="learning-section">
            <h3>In Progress</h3>
            <div class="learning-plan-grid">
              ${inProgress.map(item => this.renderLearningPlanCard(item)).join('')}
            </div>
          </div>
        ` : ''}

        ${notStarted.length > 0 ? `
          <div class="learning-section">
            <h3>Up Next</h3>
            <div class="learning-plan-grid">
              ${notStarted.map(item => this.renderLearningPlanCard(item)).join('')}
            </div>
          </div>
        ` : ''}

        ${completed.length > 0 ? `
          <div class="learning-section">
            <h3>Completed</h3>
            <div class="learning-plan-grid">
              ${completed.map(item => this.renderLearningPlanCard(item)).join('')}
            </div>
          </div>
        ` : ''}

        ${queueItems.length === 0 ? `
          <div class="no-learning-plans">
            <p>No learning plans in your queue.</p>
            <p>Browse available learning resources to add them to your queue.</p>
          </div>
        ` : ''}
      </div>
    `;
  }

  getLearningPlanQueue() {
    const queueItems = [];
    const profileUri = $rdf.sym(`http://redhat.com/users/${this.currentProfile}`);
    const rhpLearningPlanQueue = $rdf.sym('http://redhat.com/profile#learningPlanQueue');
    const rhpQueuedLearningPlan = $rdf.sym('http://redhat.com/profile#queuedLearningPlan');
    const rhpQueueProgress = $rdf.sym('http://redhat.com/profile#queueProgress');

    // Get all queue item URIs
    const queueStatements = this.store.statementsMatching(profileUri, rhpLearningPlanQueue, null);

    queueStatements.forEach(stmt => {
      const queueItemUri = stmt.object;

      // Get the learning plan reference and progress
      const learningPlanRef = this.store.any(queueItemUri, rhpQueuedLearningPlan);
      const progressRef = this.store.any(queueItemUri, rhpQueueProgress);

      if (learningPlanRef) {
        const lpId = learningPlanRef.value.split('#')[1];
        const learningPlan = this.learningPlans[lpId];

        if (learningPlan) {
          queueItems.push({
            ...learningPlan,
            progress: progressRef ? progressRef.value : 'not-started'
          });
        }
      }
    });

    return queueItems;
  }

  renderLearningPlanCard(item) {
    const progressDisplay = this.getProgressDisplay(item.progress);
    const allTags = [...item.contentTypes, ...item.products, ...item.topics];

    return `
      <rh-card class="learning-plan-card ${item.progress === 'complete' ? 'completed' : ''}">
        <h3 slot="header">
          <a href="${this.escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            ${this.escapeHtml(item.title)}
          </a>
        </h3>
        <div class="learning-plan-content">
          <div class="learning-plan-tags">
            ${allTags.map(tag => `<rh-tag color="gray">${this.escapeHtml(tag)}</rh-tag>`).join('')}
          </div>
          <p class="learning-plan-description">${this.escapeHtml(item.description)}</p>
          <div class="learning-plan-progress">
            ${progressDisplay}
          </div>
        </div>
        <div slot="footer" class="learning-plan-footer">
          <a href="${this.escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="learn-more-link">
            Learn More
            <rh-icon set="ui" icon="arrow-right"></rh-icon>
          </a>
        </div>
      </rh-card>
    `;
  }

  getProgressDisplay(progress) {
    if (progress === 'complete') {
      return `<rh-badge state="success">Complete</rh-badge>`;
    } else if (progress === 'not-started') {
      return `<rh-badge state="neutral">Not Started</rh-badge>`;
    } else {
      // It's a percentage
      const percent = parseInt(progress, 10);
      return `
        <div class="progress-bar-container">
          <div class="progress-bar" style="width: ${percent}%"></div>
        </div>
        <span class="progress-text">${percent}% complete</span>
      `;
    }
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
