'use strict';
/**
 * Extracts a human-friendly message for duplicate key errors
 */
const getUniqueErrorMessage = (err) => {
  if (err.keyValue) {
    const fieldName = Object.keys(err.keyValue)[0];

    return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} already exists`;
  }

  return 'Unique field already exists';
};

/**
 * Converts Mongo/Mongoose error objects into readable messages
 */
const getErrorMessage = (err) => {
  let message = '';

  if (err.code) {
    // Handle Mongo duplicate key errors
    switch (err.code) {
      case 11000:
      case 11001:
        message = getUniqueErrorMessage(err);
        break;
      default:
        message = 'Something went wrong';
    }
  } else if (err.errors) {
    // Handle Mongoose validation errors
    for (let errName in err.errors) {
      if (err.errors[errName].message) {
        message = err.errors[errName].message;
        break; // return the first validation error only
      }
    }
  } else if (err.message) {
    // Fallback: generic JS Error object
    message = err.message;
  }

  return message;
};

export default { getErrorMessage };
