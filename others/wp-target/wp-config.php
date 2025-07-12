<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'target' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', 'root' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'lp;>fGC23]S@<u?zAk2 |&@%0B.f,kyy]PXyq=z e>~7~~lf;Knh`m#8XG>2Vkyd' );
define( 'SECURE_AUTH_KEY',  'vy.8{^n9OF[d;Z)t!MV>lDCDzXKfR@(.05,38M1z&@0?M#<R-$Q,W}&SH9H[$c^2' );
define( 'LOGGED_IN_KEY',    '6Ae:%o;l@$^_#XA/NtzOT#{V3TlX4OPBVXx/C>7up$luIZ^Nwwb~VLeP;}m5m@rs' );
define( 'NONCE_KEY',        'g4LV{Aa{%cJuK}Gba|^KL6[409,;14*~&bH[=3yW.(k!tLHRO|ebMrZu)E_&;[@=' );
define( 'AUTH_SALT',        '[NloRl =-c*i1Hf%a+([Z1UMv-:;B@WI=;I;yW68Ta-@#eN0$&pLw-mfVKMJ~1Mt' );
define( 'SECURE_AUTH_SALT', 'sy];q&&(?k#_-sC#_SPW}b|tnbzQ7/*wY%]P/6>qSd*#P{!QG1y&@GKr^IF(-7)=' );
define( 'LOGGED_IN_SALT',   'V)w|hOtO.KOq=;$^r@~h8NqDk>f[EHi7!7_{`|ggg!q&vxX/gt1h19DY8Fi_OrLt' );
define( 'NONCE_SALT',       '(m!h|,;qsRf}1x3(E&Qyki4sM()fvhsU>$:ZOlek32K|*x%r3=3ry@g7IbO[!^5x' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
