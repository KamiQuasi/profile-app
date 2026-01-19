import { serveDir } from "jsr:@std/http/file-server";

// Navigation item type
interface NavItem {
  id: string;
  label: string;
  path: string;
  children?: NavItem[];
}

// Field groups for navigation
const fieldGroups: NavItem[] = [
  { id: "user-information", label: "User Information", path: "/user-information" },
  {
    id: "settings",
    label: "Settings",
    path: "/settings",
    children: [
      { id: "settings-accessibility", label: "Accessibility", path: "/settings/accessibility" },
      { id: "settings-notifications", label: "Notifications", path: "/settings/notifications" },
      { id: "settings-permissions", label: "Permissions", path: "/settings/permissions" },
      { id: "settings-privacy", label: "Privacy and Data", path: "/settings/privacy" },
      { id: "settings-profile", label: "Profile", path: "/settings/profile" },
      { id: "settings-tracking", label: "Tracking and Consent", path: "/settings/tracking" },
    ],
  },
  {
    id: "preferences",
    label: "Preferences",
    path: "/preferences",
    children: [
      { id: "preferences-system", label: "System Preferences", path: "/preferences/system" },
      { id: "preferences-communication", label: "Communication", path: "/preferences/communication" },
    ],
  },
  { id: "login", label: "Log-in", path: "/login" },
  { id: "internal", label: "Internal Data", path: "/internal" },
  { id: "activity", label: "Activity", path: "/activity" },
  { id: "learning-plan", label: "Learning Plan", path: "/learning-plan" },
];

// Available profiles
const profiles = [
  { id: "alice-chen", name: "Alice Chen" },
  { id: "marcus-johnson", name: "Marcus Johnson" },
  { id: "priya-sharma", name: "Priya Sharma" },
  { id: "hans-mueller", name: "Hans Mueller" },
  { id: "sarah-oconnor", name: "Sarah O'Connor" },
  { id: "medium-test", name: "Medium Test" },
  { id: "large-test", name: "Large Test" },
];

function generateNavigation(currentPath: string): string {
  const isSettingsActive = currentPath.startsWith("/settings");

  const renderNavItem = (item: NavItem): string => {
    if (item.children) {
      // Render group with sub-navigation
      const isGroupActive = currentPath.startsWith(item.path);
      return `
        <rh-navigation-vertical-list summary="${item.label}" ${isGroupActive ? '"open"' : ''}>
            ${item.children.map(child => `
              <rh-navigation-link href="${child.path}" ${currentPath === child.path ? 'active aria-current="page"' : ''} class="nav-child">
                ${child.label}
              </rh-navigation-link>
            `).join('')}
        </rh-navigation-vertical-list>
      `;
    }
    // Render regular nav item
    return `
      <rh-navigation-link href="${item.path}" ${currentPath === item.path ? 'active aria-current="page"' : ""}>
        ${item.label}
      </rh-navigation-link>
    `;
  };

  return `
    <rh-navigation-vertical>
      ${fieldGroups.map(group => renderNavItem(group)).join("")}
    </rh-navigation-vertical>
  `;
}

function generateProfileSelector(currentProfile: string): string {
  return `
    <div class="profile-selector">
      <label for="profile-select">Select Profile:</label>
      <select id="profile-select" onchange="window.location.href = window.location.pathname + '?profile=' + this.value">
        ${profiles
          .map(
            (p) => `
          <option value="${p.id}" ${currentProfile === p.id ? "selected" : ""}>${p.name}</option>
        `
          )
          .join("")}
      </select>
    </div>
  `;
}

function generatePageLayout(
  title: string,
  content: string,
  currentPath: string,
  currentProfile: string
): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - Red Hat Profile</title>
  <link rel="stylesheet" href="https://static.redhat.com/libs/redhat/redhat-font/4/webfonts/red-hat-font.min.css">
  <link rel="stylesheet" href="/css/styles.css">
  <script type="importmap">
{
  "imports": {
    "@rhds/elements/": "https://www.redhatstatic.com/dssf-001/v2/@rhds/elements@4.0.2/elements/",
    "@patternfly/elements/": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/elements@4.3.0/",
    "@patternfly/icons/": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/icons@1.0.3/",
    "@patternfly/pfe-core/": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/pfe-core@5.0.5/"
  },
  "scopes": {
    "https://www.redhatstatic.com/dssf-001/v2/": {
      "@lit/context": "https://www.redhatstatic.com/dssf-001/v2/@lit/context@1.1.6/development/index.js",
      "@lit/reactive-element": "https://www.redhatstatic.com/dssf-001/v2/@lit/reactive-element@2.1.2/reactive-element.js",
      "@lit/reactive-element/decorators/": "https://www.redhatstatic.com/dssf-001/v2/@lit/reactive-element@2.1.2/decorators/",
      "@patternfly/pfe-core": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/pfe-core@5.0.5/core.js",
      "@patternfly/pfe-core/": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/pfe-core@5.0.5/",
      "@patternfly/icons": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/icons@1.0.3",
      "@patternfly/icons/": "https://www.redhatstatic.com/dssf-001/v2/@patternfly/icons@1.0.3/",
      "@rhds/elements/lib/": "https://www.redhatstatic.com/dssf-001/v2/@rhds/elements@4.0.1/lib/",
      "@rhds/icons": "https://www.redhatstatic.com/dssf-001/v2/@rhds/icons@2.0.0/icons.js",
      "@rhds/icons/": "https://www.redhatstatic.com/dssf-001/v2/@rhds/icons@2.0.0/",
      "@rhds/tokens/media.js": "https://www.redhatstatic.com/dssf-001/v2/@rhds/tokens@3.0.2/js/media.js",
      "@rhds/tokens/": "https://www.redhatstatic.com/dssf-001/v2/@rhds/tokens@3.0.2/",
      "lit": "https://www.redhatstatic.com/dssf-001/v2/lit@3.3.2/index.js",
      "lit/": "https://www.redhatstatic.com/dssf-001/v2/lit@3.3.2/",
      "lit-element/lit-element.js": "https://www.redhatstatic.com/dssf-001/v2/lit-element@4.2.2/lit-element.js",
      "lit-html": "https://www.redhatstatic.com/dssf-001/v2/lit-html@3.3.2/lit-html.js",
      "lit-html/": "https://www.redhatstatic.com/dssf-001/v2/lit-html@3.3.2/",
      "tslib": "https://www.redhatstatic.com/dssf-001/v2/tslib@2.8.1/tslib.es6.mjs"
    }
  }
}
  </script>
  <script type="module">
import "@rhds/elements/rh-icon/rh-icon.js";
import "@rhds/elements/rh-card/rh-card.js";
import "@rhds/elements/rh-footer/rh-footer.js";
import "@rhds/elements/rh-navigation-vertical/rh-navigation-vertical.js";
  </script>
  <script src="https://linkeddata.github.io/rdflib.js/dist/rdflib.min.js"></script>
  <script type="module" src="/js/profile.js"></script>
</head>
<body>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
        <div class="logo">
          <rh-icon set="standard" icon="community-people" style="--rh-icon-size: 48px;"></rh-icon>
          <h1>Red Hat Profile</h1>
        </div>
        ${generateProfileSelector(currentProfile)}
      </div>
    </header>

    <div class="main-layout">
      <aside class="sidebar">
        ${generateNavigation(currentPath)}
      </aside>

      <main class="content">
        <rh-card>
          <h2 slot="header">${title}</h2>
          <div id="field-container" data-group="${currentPath.slice(1)}" data-profile="${currentProfile}">
            ${content}
          </div>
        </rh-card>
      </main>
    </div>

    <rh-footer class="app-footer">
      <a slot="logo" href="https://redhat.com/en" data-analytics-category="Footer" data-analytics-text="Logo">
        <img alt="Red Hat logo" src="https://www.redhatstatic.com/dssf-001/v2/@redhat/brand-assets@2.29.0/corp/logo--on-dark.svg" loading="lazy" />
      </a>
      <rh-footer-copyright>
        <span>Red Hat Profile Demo</span>
      </rh-footer-copyright>
    </rh-footer>
  </div>
</body>
</html>`;
}

function getProfileParam(url: URL): string {
  return url.searchParams.get("profile") || "alice-chen";
}

async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const path = url.pathname;
  const profile = getProfileParam(url);

  // Serve static files from public directory
  if (path.startsWith("/css/") || path.startsWith("/js/")) {
    return serveDir(req, {
      fsRoot: "./public",
      urlRoot: "",
    });
  }

  // Serve ontology files
  if (path.startsWith("/ontology/")) {
    const filePath = `.${path}`;
    try {
      const content = await Deno.readTextFile(filePath);
      return new Response(content, {
        headers: { "Content-Type": "text/turtle" },
      });
    } catch {
      return new Response("Not found", { status: 404 });
    }
  }

  // Serve profile files
  if (path.startsWith("/profiles/")) {
    const filePath = `.${path}`;
    try {
      const content = await Deno.readTextFile(filePath);
      return new Response(content, {
        headers: { "Content-Type": "text/turtle" },
      });
    } catch {
      return new Response("Not found", { status: 404 });
    }
  }

  // Page routes
  const pageContent = `<div class="loading"><rh-spinner>Loading profile data...</rh-spinner></div>`;

  switch (path) {
    case "/":
      return Response.redirect(new URL("/user-information?profile=" + profile, req.url), 302);

    case "/user-information":
      return new Response(
        generatePageLayout("User Information", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/login":
      return new Response(
        generatePageLayout("Log-in", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/internal":
      return new Response(
        generatePageLayout("Internal Data", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/activity":
      return new Response(
        generatePageLayout("Activity", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/learning-plan":
      return new Response(
        generatePageLayout("Learning Plan", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    // Settings routes
    case "/settings":
      return Response.redirect(new URL("/settings/profile?profile=" + profile, req.url), 302);

    case "/settings/accessibility":
      return new Response(
        generatePageLayout("Accessibility", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/settings/notifications":
      return new Response(
        generatePageLayout("Notifications", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/settings/permissions":
      return new Response(
        generatePageLayout("Permissions", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/settings/privacy":
      return new Response(
        generatePageLayout("Privacy and Data", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/settings/profile":
      return new Response(
        generatePageLayout("Profile", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/settings/tracking":
      return new Response(
        generatePageLayout("Tracking and Consent", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    // Preferences routes
    case "/preferences":
      return Response.redirect(new URL("/preferences/system?profile=" + profile, req.url), 302);

    case "/preferences/system":
      return new Response(
        generatePageLayout("System Preferences", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    case "/preferences/communication":
      return new Response(
        generatePageLayout("Communication", pageContent, path, profile),
        { headers: { "Content-Type": "text/html" } }
      );

    default:
      return new Response("Not Found", { status: 404 });
  }
}

// Export default fetch handler for `deno serve`
export default {
  fetch: handler,
};
