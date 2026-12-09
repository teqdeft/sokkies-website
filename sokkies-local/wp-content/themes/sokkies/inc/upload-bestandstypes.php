<?php
/**
 * Bestandstypes voor de uploadvelden van de formulieren (2026-12-09, vraag
 * Rick: klanten moeten ook een SVG, WebP of Word-bestand kunnen uploaden).
 *
 * TWEE POORTEN. Gravity Forms laat een bestand pas toe als (1) de extensie in
 * de instelling van het uploadveld staat, en (2) WordPress het type kent en de
 * inhoud bij de extensie past (GFCommon::check_type_and_ext roept
 * wp_check_filetype_and_ext aan). Poort 1 is database en gaat via migratiestap
 * 4 in inc/migraties.php. Dit bestand regelt poort 2.
 *
 * WAT WORDPRESS ZELF AL GOED DOET: webp en docx. AI, EPS en SVG kent het voor
 * een bezoeker helemaal niet, en een .doc valt vaak af omdat fileinfo er
 * "application/x-ole-storage" van maakt in plaats van "application/msword".
 * Gevolg, en dat was een BESTAANDE FOUT: het offerteformulier noemde "AI, EPS"
 * als toegestaan, maar elk AI- en EPS-bestand werd geweigerd. Gemeten op live
 * op 2026-12-09 met een AI-bestand: foutcode 104, bestand niet opgeslagen.
 *
 * ALLEEN VOOR UPLOADS VIA DE FORMULIEREN. De regels gelden voor wie de
 * mediabibliotheek niet mag gebruiken (een bezoeker, of een achtergrondtaak)
 * en voor de verzoeken van Gravity Forms zelf. Een redacteur die in het beheer
 * een bestand uploadt, merkt er niets van; SVG blijft daar alleen voor
 * beheerders (zie functions.php).
 *
 * SVG IS SCRIPT-GEVOELIG. Een SVG kan JavaScript bevatten, en de uploads staan
 * op hetzelfde domein als het beheer. Opent iemand van het team zo'n bestand
 * in de browser terwijl hij ingelogd is, dan draait dat script met zijn
 * rechten. Daarom drie lagen: bestanden met script erin worden geweigerd, een
 * download van een SVG gaat altijd als bestand (niet in de browser) en met een
 * Content-Security-Policy die scripts blokkeert, en dezelfde headers staan op
 * de map met uploads voor wie het bestand rechtstreeks opent.
 *
 * @package Sokkies
 */

/**
 * De extra types: het mime-type voor WordPress, en welke uitkomsten van
 * fileinfo bij die extensie horen. Een AI-bestand is sinds Illustrator 9 een
 * PDF; oudere zijn PostScript.
 *
 * @return array<string, array{mime: string, echt: string[]}>
 */
function sokkies_upload_extra_types() {
	return array(
		'ai'  => array(
			'mime' => 'application/postscript',
			'echt' => array( 'application/pdf', 'application/postscript', 'application/illustrator', 'application/octet-stream' ),
		),
		'eps' => array(
			'mime' => 'application/postscript',
			'echt' => array( 'application/postscript', 'application/eps', 'application/x-eps', 'image/eps', 'image/x-eps', 'application/octet-stream' ),
		),
		'svg' => array(
			'mime' => 'image/svg+xml',
			'echt' => array( 'image/svg+xml', 'text/xml', 'application/xml', 'text/plain' ),
		),
		'doc' => array(
			'mime' => 'application/msword',
			'echt' => array( 'application/msword', 'application/x-ole-storage', 'application/CDFV2', 'application/vnd.ms-office', 'application/vnd.ms-word' ),
		),
	);
}

/**
 * Is dit een verzoek van Gravity Forms: een upload, een verzending of een
 * download van een geüpload bestand?
 *
 * @return bool
 */
function sokkies_is_gf_bestandsverzoek() {
	// phpcs:disable WordPress.Security.NonceVerification
	if ( isset( $_GET['gf-download'] ) || isset( $_POST['gform_submit'] ) ) {
		return true;
	}
	if ( isset( $_REQUEST['action'] ) && 'gform_submit_form' === $_REQUEST['action'] ) {
		return true;
	}
	return isset( $_GET['gf_page'] ) && class_exists( 'GFCommon' )
		&& (string) $_GET['gf_page'] === GFCommon::get_upload_page_slug();
	// phpcs:enable
}

/**
 * Gelden de extra types hier? Ja voor wie geen mediabibliotheek heeft (de
 * enige uploadroute is dan het formulier), en voor elk GF-verzoek.
 *
 * Bewust NIET alleen op het verzoek: Gravity Forms verplaatst het tijdelijke
 * bestand pas bij het opslaan van de inzending en controleert het daar
 * opnieuw. Zou dat ooit in een achtergrondtaak gebeuren, dan valt het buiten
 * elke verzoekcontrole, en dan verdwijnt het bestand stil uit de inzending.
 *
 * @return bool
 */
function sokkies_upload_extra_types_actief() {
	return ! current_user_can( 'upload_files' ) || sokkies_is_gf_bestandsverzoek();
}

add_filter( 'upload_mimes', function ( $mimes ) {
	if ( ! sokkies_upload_extra_types_actief() ) {
		return $mimes;
	}
	foreach ( sokkies_upload_extra_types() as $ext => $type ) {
		if ( ! isset( $mimes[ $ext ] ) ) {
			$mimes[ $ext ] = $type['mime'];
		}
	}
	return $mimes;
}, 20 );

/**
 * De inhoudscontrole van WordPress. Na die van functions.php (prioriteit 10).
 *
 * Twee dingen. Een SVG met script wordt hier ALTIJD afgekeurd, ook als
 * WordPress hem al goed vond: door de upload_mimes-filter hierboven kent
 * WordPress svg nu, en dan keurt het een SVG met script gewoon goed (gemeten
 * met een testbestand). Daarna grijpen we alleen in als WordPress een van
 * de extra types heeft afgekeurd.
 */
add_filter( 'wp_check_filetype_and_ext', function ( $data, $file, $filename, $mimes, $real_mime = null ) {
	if ( ! sokkies_upload_extra_types_actief() ) {
		return $data;
	}

	$ext   = strtolower( pathinfo( (string) $filename, PATHINFO_EXTENSION ) );
	$types = sokkies_upload_extra_types();
	if ( ! isset( $types[ $ext ] ) || ! is_string( $file ) || ! is_file( $file ) ) {
		return $data;
	}

	if ( 'svg' === $ext && sokkies_svg_heeft_script( $file ) ) {
		$data['ext']  = false;
		$data['type'] = false;
		return $data;
	}

	if ( ! empty( $data['ext'] ) && ! empty( $data['type'] ) ) {
		return $data;
	}

	if ( ! $real_mime && function_exists( 'finfo_open' ) ) {
		$finfo     = finfo_open( FILEINFO_MIME_TYPE );
		$real_mime = $finfo ? finfo_file( $finfo, $file ) : false;
	}
	if ( ! $real_mime || ! in_array( $real_mime, $types[ $ext ]['echt'], true ) ) {
		return $data;
	}

	$data['ext']            = $ext;
	$data['type']            = $types[ $ext ]['mime'];
	$data['proper_filename'] = false;
	return $data;
}, 20, 5 );

/**
 * Bevat een SVG iets dat in een browser kan worden uitgevoerd?
 *
 * Bewust een smalle lijst: script-tags, event-attributen (onload= en
 * dergelijke) en javascript:-links. Een SVG uit Illustrator bevat die nooit.
 * Ruimer zoeken, bijvoorbeeld op foreignObject, zou juist Illustrator-bestanden
 * afwijzen: die zetten hun bewerkingsgegevens daarin.
 *
 * @param string $file Pad naar het bestand.
 * @return bool
 */
function sokkies_svg_heeft_script( $file ) {
	$inhoud = (string) file_get_contents( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
	return (bool) preg_match( '/<\s*script|\son[a-z]+\s*=|javascript\s*:/i', $inhoud );
}

/**
 * Een SVG uit een inzending nooit in de browser tonen.
 *
 * Gravity Forms serveert een geüpload bestand via ?gf-download= en toont het
 * standaard in de browser ("inline"). Met dl=1 wordt het een download; die
 * parameter leest GF uit $_GET. GF verwerkt de download op init (prioriteit
 * 10), dus dit moet ervoor. De Content-Security-Policy blokkeert scripts ook
 * als het bestand toch ergens in de browser opengaat.
 */
add_action( 'init', function () {
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$bestand = isset( $_GET['gf-download'] ) ? (string) wp_unslash( $_GET['gf-download'] ) : '';
	if ( '' === $bestand || ! preg_match( '/\.svgz?$/i', $bestand ) ) {
		return;
	}
	$_GET['dl'] = '1';
	if ( ! headers_sent() ) {
		header( "Content-Security-Policy: sandbox; default-src 'none'; style-src 'unsafe-inline'; img-src data:" );
		header( 'X-Content-Type-Options: nosniff' );
	}
}, 1 );

/**
 * Dezelfde bescherming voor wie een SVG rechtstreeks uit de uploadmap opent.
 *
 * Gravity Forms schrijft een .htaccess in wp-content/uploads/gravity_forms/
 * en laat ons daar regels aan toevoegen. GF schrijft dat bestand alleen bij
 * een installatie of update opnieuw; migratiestap 5 doet het daarom een keer
 * zelf, zodat de regels er op elke omgeving meteen staan.
 */
add_filter( 'gform_upload_root_htaccess_rules', function ( $rules ) {
	if ( empty( $rules ) || ! is_array( $rules ) ) {
		return $rules;
	}
	return array_merge( $rules, array(
		'# Sokkies: een SVG nooit in de browser uitvoeren (inc/upload-bestandstypes.php).',
		'<FilesMatch "\.(?i:svgz?)$">',
		'  <IfModule headers_module>',
		'    Header set Content-Security-Policy "sandbox; default-src \'none\'; style-src \'unsafe-inline\'; img-src data:"',
		'    Header set Content-Disposition "attachment"',
		'    Header set X-Content-Type-Options "nosniff"',
		'  </IfModule>',
		'</FilesMatch>',
	) );
} );
