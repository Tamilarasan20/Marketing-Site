import config from '../../../home.config.json';

/**
 * The desktop app and hosting pages (/download, /hosting), their menu and their footer links.
 * Off: both addresses lead to the home page. Turn on with "desktopAndHosting" in home.config.json.
 */
export const DESKTOP_AND_HOSTING: boolean = config.desktopAndHosting;
