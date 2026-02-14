# CMIS Engagement Platform - Team Gig 'Em Frontend

## Phase 1: External Core

This frontend implementation covers Team Gig 'Em's External Core requirements for Phase 1.

### Features Implemented

#### 1. External Authentication
- **Login Page** (`/`) - Email/password authentication via Cognito User Pool
- **Registration Page** (`/register`) - New user signup with role assignment

#### 2. Role Logic Engine
The system automatically assigns roles based on:
- **PARTNER**: Email domain matches a company in Team Howdy's Company List
- **FORMER_STUDENT**: User checks "Former Student" box during registration (requires Class Year)
- **FRIEND**: Default role for users who don't match above criteria

#### 3. Graduation Handover Flow
- **Handover Page** (`/handover`) - Multi-step process:
  1. Enter UIN (9-digit student ID)
  2. Receive verification code via TAMU email
  3. Verify code and link accounts
  4. Transfer student history to external account

### Routes

- `/` - External Login
- `/register` - External Registration
- `/handover` - Graduation Handover

### Technical Implementation

#### Theming (CSS Variables)
All styling uses CSS variables for whitelabel compatibility:
```css
--primary-color
--secondary-color
--background-color
--text-color
--error-color
--success-color
```

#### API Integration Points
The frontend expects these backend endpoints (to be implemented by Team Gig 'Em backend):

1. `POST /api/external/register`
   - Body: `{ email, password, firstName, lastName, isFormerStudent, classYear }`
   - Returns: `{ role, userId, token }`

2. `POST /api/external/login`
   - Body: `{ email, password }`
   - Returns: `{ token, userId, role }`

3. `POST /api/external/handover/request`
   - Headers: `Authorization: Bearer <token>`
   - Body: `{ uin }`
   - Returns: `{ studentPreview: { name, major, classYear } }`

4. `POST /api/external/handover/verify`
   - Headers: `Authorization: Bearer <token>`
   - Body: `{ uin, verificationCode }`
   - Returns: `{ success: true }`

5. `GET /api/admin/companies` (from Team Howdy)
   - Returns: `[{ name, domain, tier }]`

### Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Acceptance Criteria Status

✅ **External Auth**: Email/password login via Cognito User Pool  
✅ **Role Logic Engine**:
  - Checks email domain against Company List
  - Assigns PARTNER if match found
  - Assigns FORMER_STUDENT if box checked (requires Class Year)
  - Assigns FRIEND as default
✅ **Graduation Handover**: Flow to link external account to old Student UIN with verification

### Next Steps for Backend Integration

1. Implement Cognito User Pool configuration
2. Create Lambda functions for registration/login
3. Implement UIN verification logic (send code to TAMU email)
4. Create DynamoDB tables for external users
5. Implement account linking logic to transfer student history
6. Integrate with Team Howdy's Company List API

### Dependencies

- Svelte 5.0
- svelte-spa-router 4.0
- Vite 6.0

### File Structure

```
src/
├── App.svelte              # Main app component
├── main.js                 # Entry point
├── routes.js               # Route configuration
├── lib/
│   └── roleEngine.js       # Role determination logic
├── routes/
│   ├── ExternalLogin.svelte
│   ├── ExternalRegistration.svelte
│   └── GraduationHandover.svelte
└── styles/
    └── global.css          # Global styles with CSS variables
```
