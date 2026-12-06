const regexUsername = /^[a-z\d-]{1,39}$/i;

export function isValidUsername(username){
    return regexUsername.test(username);
}