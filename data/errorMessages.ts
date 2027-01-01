export const loginErrorMessages = {
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
    inventoryAccessDenied: "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    cartAccessDenied: "Epic sadface: You can only access '/cart.html' when you are logged in.",
    checkoutAccessDenied: "Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.",
} as const;

export const checkoutErrorMessages = {
    firstNameRequired: 'Error: First Name is required',
    lastNameRequired: 'Error: Last Name is required',
    postalCodeRequired: 'Error: Postal Code is required',
} as const;
