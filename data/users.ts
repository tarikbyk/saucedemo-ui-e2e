export type LoginUser = {
    name: string;
    usernameKey: string;
    isSlow: boolean;
};

export const otherValidUsers = [
    {
        name: 'Problem User',
        usernameKey: 'PROBLEM_USER',
        isSlow: false,
    },
    {
        name: 'Performance Glitch User',
        usernameKey: 'PERFORMANCE_GLITCH_USER',
        isSlow: true,
    },
    {
        name: 'Error User',
        usernameKey: 'ERROR_USER',
        isSlow: false,
    },
    {
        name: 'Visual User',
        usernameKey: 'VISUAL_USER',
        isSlow: false,
    },
] as const satisfies readonly LoginUser[];
