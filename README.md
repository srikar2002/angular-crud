# User CRUD Application

A complete Angular application for managing users with full CRUD (Create, Read, Update, Delete) operations. This application demonstrates modern Angular development practices with reactive forms, Material Design components, and proper error handling.

## Features

### ✅ User List View
- Display all users in a responsive table
- Shows user name, email, and age
- Action buttons for view, edit, and delete operations
- Loading states and empty state handling

### ✅ View User Details
- Detailed view of individual user information
- Navigation from user list
- Back to list functionality

### ✅ Add New User
- Reactive form with validation
- Required fields: name, email
- Optional field: age
- Error handling for duplicate emails (409)

### ✅ Edit User
- Pre-populated form with existing user data
- Full update via PUT request
- Error handling for not found (404) and duplicate emails (409)

### ✅ Delete User
- Confirmation dialog before deletion
- Error handling for not found (404)
- Automatic refresh of user list after deletion

### ✅ Additional Features
- Responsive design for mobile and desktop
- Modern Material Design UI
- Comprehensive error handling
- Loading states and user feedback
- Navigation between different views

## Technical Stack

- **Frontend**: Angular 19
- **UI Framework**: Angular Material
- **Forms**: Reactive Forms with validation
- **HTTP Client**: Angular HttpClient
- **Mock Backend**: JSON Server
- **Styling**: CSS with Material Design theme

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

## Installation

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install json-server globally** (optional):
   ```bash
   npm install -g json-server
   ```

## Running the Application

### Option 1: Start Both Servers Together (Recommended)

Start both the backend and frontend servers simultaneously:
```bash
npm run dev
```

This will start:
- Backend server at `http://localhost:3000`
- Frontend application at `http://localhost:4200`

### Option 2: Start Servers Separately

#### Start the Mock Backend Server

In one terminal, start the JSON server:
```bash
npm run server
```
This will start the mock backend at `http://localhost:3000`

#### Start the Angular Application

In another terminal, start the Angular development server:
```bash
npm start
```
This will start the application at `http://localhost:4200`

### Access the Application

Open your browser and navigate to `http://localhost:4200`

## API Endpoints

The application uses the following REST API endpoints:

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/:id` - Update user (full update)
- `PATCH /users/:id` - Partial update user
- `DELETE /users/:id` - Delete user

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── user-list/          # User list component
│   │   ├── user-detail/        # User detail component
│   │   ├── user-form/          # User form component (add/edit)
│   │   └── confirm-dialog/     # Confirmation dialog component
│   ├── models/
│   │   └── user.model.ts       # User interface
│   ├── services/
│   │   └── user.service.ts     # User API service
│   ├── app.component.*         # Main app component
│   ├── app.config.ts          # App configuration
│   └── app.routes.ts          # Application routes
├── styles.css                 # Global styles
└── main.ts                   # Application entry point
```

## Key Components

### UserService
- Handles all HTTP requests to the backend
- Comprehensive error handling
- Proper error messages for different scenarios

### UserListComponent
- Displays users in a Material table
- Action buttons for each user
- Loading and empty states

### UserDetailComponent
- Shows detailed user information
- Navigation controls

### UserFormComponent
- Reusable form for both add and edit operations
- Reactive forms with validation
- Error handling and user feedback

### ConfirmDialogComponent
- Reusable confirmation dialog
- Used for delete confirmations

## Error Handling

The application handles various error scenarios:

- **404 Not Found**: User not found when viewing, editing, or deleting
- **409 Conflict**: Email already exists when creating or updating
- **400 Bad Request**: Invalid data provided
- **Network Errors**: Connection issues

All errors are displayed to the user via snackbar notifications.

## Validation

### Form Validation Rules
- **Name**: Required, minimum 2 characters
- **Email**: Required, valid email format
- **Age**: Optional, between 1 and 120

### Backend Validation
- Email uniqueness is enforced by the backend
- Proper error responses for validation failures

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

Material Design components automatically adapt to different screen sizes.

## Development

### Adding New Features
1. Create new components in the `components/` directory
2. Add routes in `app.routes.ts`
3. Update services as needed
4. Follow the existing patterns for consistency

### Styling
- Use Material Design components when possible
- Custom CSS for specific styling needs
- Responsive design principles

## Testing

Run the test suite:
```bash
npm test
```

## Building for Production

Build the application for production:
```bash
npm run build
```

The built files will be in the `dist/` directory.

## Troubleshooting

### Common Issues

1. **Port 3000 already in use**:
   - Change the port in the server script: `json-server --watch db.json --port 3001`
   - Update the API URL in `user.service.ts`

2. **CORS issues**:
   - The mock server should handle CORS automatically
   - If issues persist, check the json-server configuration

3. **Material Design not loading**:
   - Ensure the Material theme is imported in `styles.css`
   - Check that all Material modules are properly imported

## Contributing

1. Follow the existing code structure
2. Use TypeScript strict mode
3. Implement proper error handling
4. Add appropriate comments
5. Test thoroughly before submitting

## License

This project is for educational purposes and demonstrates Angular best practices.
