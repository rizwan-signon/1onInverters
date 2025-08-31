# Settings Page - 4-Level Nested Routing

This project implements a comprehensive settings page with 4-level nested routing using React Router v6+ and Material-UI (MUI).

## Folder Structure

```
src/
├── pages/
│   └── settings/
│       ├── components/
│       │   └── SettingsHeader.jsx          # Header with section dropdown
│       ├── content/
│       │   ├── GeneralContent.jsx          # Content for general section
│       │   ├── DebugContent.jsx            # Content for debug section
│       │   └── SecurityContent.jsx         # Content for security section
│       ├── SettingsLayout.jsx              # Main layout wrapper
│       ├── SettingsSection.jsx             # 2nd level: section tabs
│       ├── SettingsTab.jsx                 # 3rd level: sub-tabs
│       ├── SettingsSubTab.jsx              # 4th level: content renderer
│       └── settingsConfig.js               # Centralized configuration
├── router.jsx                              # Centralized router configuration
└── App.jsx                                 # Main app component
```

## Routing Structure

The settings page implements a 4-level nested routing structure:

```
/settings                                    # Level 1: Settings Layout
├── /:section                               # Level 2: Section (general, debug, security)
│   ├── /:tab                               # Level 3: Tab (device-connectivity, logs, access, etc.)
│   │   └── /:subTab                        # Level 4: Sub-tab (client, system, users, etc.)
```

### Default Route
- **Default**: `/settings/general/device-connectivity/client`

## Configuration

### Sections
1. **General** - Basic system settings
2. **Debug** - Logging and monitoring
3. **Security** - Access control and encryption

### Tabs by Section

#### General Section
- **Device & Connectivity**: Client, Update, Hardware, Network
- **Protocols**: HTTP, HTTPS, TCP, UDP
- **System Settings**: Performance, Memory, Storage, Backup
- **User Config**: Profile, Preferences, Notifications, Language

#### Debug Section
- **Logs**: System, Application, Error, Access
- **Events**: Real-time, Historical, Alerts, Metrics
- **Health**: System, Services, Database, Network

#### Security Section
- **Access**: Users, Roles, Permissions, Authentication
- **Encryption**: SSL/TLS, Certificates, Keys, Algorithms
- **Firewall**: Rules, Policies, Monitoring, Logs

## Key Features

### 1. Dynamic Tab Navigation
- Section dropdown in header changes available tabs
- Tabs update automatically based on selected section
- Breadcrumb navigation shows current location

### 2. Centralized Configuration
- All routes, labels, and structure defined in `settingsConfig.js`
- Easy to add new sections, tabs, or sub-tabs
- Helper functions for consistent label retrieval

### 3. Responsive Design
- MUI components for consistent styling
- Responsive grid layouts
- Mobile-friendly tab navigation

### 4. Content Organization
- Each section has its own content component
- Content switches based on tab and sub-tab parameters
- Rich UI components (forms, tables, cards, etc.)

## Usage

### Adding a New Section

1. **Update `settingsConfig.js`**:
```javascript
export const settingsConfig = {
  // ... existing sections
  newSection: {
    label: "New Section",
    tabs: {
      newTab: {
        label: "New Tab",
        subTabs: {
          newSubTab: { label: "New Sub Tab" }
        }
      }
    }
  }
};
```

2. **Create content component**:
```javascript
// src/pages/settings/content/NewSectionContent.jsx
const NewSectionContent = ({ tab, subTab }) => {
  // Render content based on tab and subTab
};
```

3. **Update `SettingsSubTab.jsx`**:
```javascript
import NewSectionContent from "./content/NewSectionContent";

// In renderContent function:
case "newSection":
  return <NewSectionContent tab={tab} subTab={subTab} />;
```

### Adding a New Tab

1. **Update `settingsConfig.js`**:
```javascript
tabs: {
  // ... existing tabs
  newTab: {
    label: "New Tab",
    subTabs: {
      subTab1: { label: "Sub Tab 1" },
      subTab2: { label: "Sub Tab 2" }
    }
  }
}
```

2. **Add content rendering in the appropriate content component**

### Adding a New Sub-tab

1. **Update `settingsConfig.js`**:
```javascript
subTabs: {
  // ... existing sub-tabs
  newSubTab: { label: "New Sub Tab" }
}
```

2. **Add content rendering in the appropriate content component**

## Navigation Flow

1. **Section Selection**: User selects section from dropdown in header
2. **Tab Navigation**: Tabs appear based on selected section
3. **Sub-tab Navigation**: Sub-tabs appear based on selected tab
4. **Content Display**: Content renders based on current route parameters

## URL Examples

- `/settings/general/device-connectivity/client` - Client configuration
- `/settings/debug/logs/system` - System logs
- `/settings/security/access/users` - User management
- `/settings/general/protocols/https` - HTTPS settings
- `/settings/debug/health/system` - System health monitoring

## Technical Implementation

### Router Configuration
- Uses `createBrowserRouter` from React Router v6+
- Nested routes with `Outlet` components
- Automatic redirects to default routes

### State Management
- URL parameters drive the UI state
- No additional state management required
- All navigation handled by React Router

### Component Architecture
- Layout components handle navigation
- Content components handle rendering
- Configuration-driven approach for scalability

## Dependencies

- React Router DOM v6+
- Material-UI (MUI) v5+
- React v18+

## Getting Started

1. Ensure all dependencies are installed
2. The router is already configured in `src/router.jsx`
3. Navigate to `/settings` to see the settings page
4. The default route will redirect to `/settings/general/device-connectivity/client`

## Customization

The settings page is highly customizable through the configuration file. You can:

- Add new sections, tabs, and sub-tabs
- Modify existing content
- Change the default route
- Customize the UI components
- Add new content types

All changes are centralized in the configuration file, making maintenance and updates straightforward. 