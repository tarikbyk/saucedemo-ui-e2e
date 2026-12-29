export type LoginUser = {
    name: string;
    username: string | undefined;
    isSlow: boolean;
};

export const otherValidUsers = [
    {
        name: 'Problem User',
        username: process.env.PROBLEM_USER,
        isSlow: false,
    },
    {
        name: 'Performance Glitch User',
        username: process.env.PERFORMANCE_GLITCH_USER,
        isSlow: true,
    },
    {
        name: 'Error User',
        username: process.env.ERROR_USER,
        isSlow: false,
    },
    {
        name: 'Visual User',
        username: process.env.VISUAL_USER,
        isSlow: false,
    },
] as const satisfies readonly LoginUser[];
