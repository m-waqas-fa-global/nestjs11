const SOCIALMEDIA = [
    'instagram.com',
    'api.instagram.com'
];

const SOCIALSITES = [
    'rovermd.com',
    'arena.ai',
    'angularspace.com',
]

const CRICKETSITES = [
    'rovermd.com',
    'arena.ai',
    'angularspace.com',
]

export const BLOCKED_DOMAINS = [
    ...SOCIALMEDIA,
    ...SOCIALSITES
];

export const PROXY_PORT = parseInt(process.env.PROXY_PORT || '3128', 10);   