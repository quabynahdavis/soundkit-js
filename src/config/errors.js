// Base application error
class AppError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.isOperational = true;
    }
}

// Specific error types
class NotFoundError extends AppError {
    constructor(resource, id) {
        super(`${resource} with id ${id} not found`, 404);
        this.resource = resource;
        this.id = id;
    }
}

class ConflictError extends AppError {
    constructor(resource, conflictField) {
        super(`${resource} already exists`, 409);
        this.resource = resource;
        this.conflictField = conflictField;
    }
}

class ForbiddenError extends AppError {
    constructor(action) {
        super(`Not allowed to ${action}`, 403);
        this.action = action;
    }
}

// Usage
function deleteUser(userId, currentUser) {
    if (!currentUser.isAdmin) {
        throw new ForbiddenError("delete users");
    }

    const user = findUserById(userId);
    if (!user) {
        throw new NotFoundError("User", userId);
    }

    // Delete logic...
}

deleteUser(1, "Admin")