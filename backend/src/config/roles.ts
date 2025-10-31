import { Role } from '../generated/prisma/index.js';

const allRoles = {
    [Role.USER]: ['getTestCases', 'manageTestCases', 'exportTestCases'],
    [Role.ADMIN]: ['getUsers', 'manageUsers', 'getTestCases', 'manageTestCases', 'exportTestCases']
};

export const roles = Object.keys(allRoles);
export const roleRights = new Map(Object.entries(allRoles));
